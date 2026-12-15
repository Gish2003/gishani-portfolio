import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import sharp from 'sharp';

// axe cannot judge text that sits on gradients or blurred glass, so these tests do.

type RGB = [number, number, number];
type RGBA = [number, number, number, number];

const tokens = readFileSync('src/styles/tokens.css', 'utf8');

// Handles #rgb, #rgba, #rrggbb, #rrggbbaa and rgb()/rgba(): the minifier rewrites colours.
function parse(value: string): RGBA {
  if (value.startsWith('#')) {
    let hex = value.slice(1);
    if (hex.length <= 4) hex = hex.replace(/./g, '$&$&');
    const [r, g, b, a = 255] = hex.match(/../g)!.map((pair) => parseInt(pair, 16));
    return [r, g, b, a / 255];
  }
  const [r, g, b, a = 1] = value.match(/[\d.]+/g)!.map(Number);
  return [r, g, b, a];
}

function token(name: string): RGBA {
  const match = tokens.match(new RegExp(`--${name}:\\s*([^;]+);`));
  if (!match) throw new Error(`--${name} is not in tokens.css`);
  return parse(match[1].trim());
}

const over = ([r, g, b, a]: RGBA, base: RGB): RGB =>
  [r, g, b].map((v, i) => v * a + base[i] * (1 - a)) as RGB;

const luminance = (color: RGB) => {
  const [r, g, b] = color.map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const ratio = (a: RGB, b: RGB) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('palette: every text colour is readable on every surface it is used on', () => {
  const solid = (name: string) => token(name).slice(0, 3) as RGB;
  const bg = solid('bg');
  const blush = solid('blush');
  const glassOnBlush = over(token('glass-bottom'), blush); // worst case for glass
  const mineNode = over(token('mine-soft'), [255, 255, 255]);

  const surfaces = { bg, surface: solid('surface'), 'surface-2': solid('surface-2'), glassOnBlush };
  const glow = { blush, peach: solid('peach') };

  const pairs: [string, RGB, Record<string, RGB>][] = [
    ['text', solid('text'), { ...surfaces, ...glow, mineNode }],
    ['muted', solid('muted'), { ...surfaces, mineNode }],
    ['accent', solid('accent'), { ...surfaces, ...glow }],
    ['mine', solid('mine'), { ...surfaces, mineNode }],
    ['on-ink', solid('on-ink'), { ink: solid('text') }],
  ];
  for (const [name, color, backgrounds] of pairs) {
    for (const [on, background] of Object.entries(backgrounds)) {
      expect.soft(ratio(color, background), `--${name} on ${on}`).toBeGreaterThanOrEqual(4.5);
    }
  }
  // Non-text marks: availability dot and focus ring.
  expect(ratio(solid('ok'), glassOnBlush), 'availability dot').toBeGreaterThanOrEqual(3);
  expect(ratio(solid('accent'), blush), 'focus ring').toBeGreaterThanOrEqual(3);
});

test('header links stay readable when dark content scrolls under the glass', async ({ page }) => {
  await page.goto('');
  const tint = await page.locator('header nav').evaluate((el) => getComputedStyle(el).getPropertyValue('--glass-bottom'));
  const ink = token('text').slice(0, 3) as RGB;
  expect(ratio(ink, over(parse(tint.trim()), ink))).toBeGreaterThanOrEqual(4.5);
});

for (const path of ['', 'projects/chamora/', 'projects/pharmalens/', '404.html']) {
  test(`painted contrast: /${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);

      // Where each run of text is painted, and in which colour.
      const runs = await page.evaluate(() => {
        const found: { text: string; color: string; x: number; y: number; w: number; h: number }[] = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const text = node.textContent!.trim();
          const parent = node.parentElement!;
          if (!text || parent.closest('.sr, .skip')) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const r of range.getClientRects()) {
            found.push({ text, color: getComputedStyle(parent).color, x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height });
          }
        }
        return found;
      });

      // Hide the text and photograph what is left behind it.
      await page.addStyleTag({ content: '* { color: transparent !important; text-decoration-color: transparent !important; }' });
      const shot = await page.screenshot({ fullPage: true });
      const { data, info } = await sharp(shot).removeAlpha().raw().toBuffer({ resolveWithObject: true });

      expect(runs.length).toBeGreaterThan(0);
      for (const run of runs) {
        const color = parse(run.color).slice(0, 3) as RGB;
        let worst = 21;
        for (let y = Math.ceil(run.y) + 1; y < Math.min(run.y + run.h - 1, info.height); y += 2) {
          for (let x = Math.ceil(run.x) + 1; x < Math.min(run.x + run.w - 1, info.width); x += 2) {
            const i = (y * info.width + x) * info.channels;
            worst = Math.min(worst, ratio(color, [data[i], data[i + 1], data[i + 2]]));
          }
        }
        expect.soft(worst, `"${run.text.slice(0, 50)}" at ${width}px`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
}

test('reduced transparency swaps glass for solid surfaces', async ({ page }) => {
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
  });
  await page.goto('');
  const style = await page.locator('header nav').evaluate((el) => {
    const s = getComputedStyle(el);
    return { blur: s.backdropFilter, color: s.backgroundColor, image: s.backgroundImage };
  });
  expect(style).toEqual({ blur: 'none', color: 'rgb(251, 248, 245)', image: 'none' });
});
