import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const projects = ['chamora', 'helplk-ai', 'swiftdrop', 'pharmalens'];
const pages = ['', ...projects.map((p) => `projects/${p}/`), '404.html'];
const widths = [360, 390, 768, 1280, 1440];

for (const path of pages) {
  test(`no horizontal overflow: /${path}`, async ({ page }) => {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `at ${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test(`accessibility: /${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`), `at ${width}px`).toEqual([]);
    }
  });
}

test('internal links, anchors and images resolve', async ({ page, request }) => {
  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((links) =>
      links.map((a) => (a as HTMLAnchorElement).href),
    );
    for (const href of new Set(hrefs)) {
      const url = new URL(href);
      const response = await request.get(url.pathname);
      expect(response.status(), `${path} -> ${href}`).toBe(200);
      if (url.hash) {
        expect(await response.text(), `${path} -> ${href}`).toContain(`id="${url.hash.slice(1)}"`);
      }
    }
    for (const img of await page.locator('img').all()) {
      await img.scrollIntoViewIfNeeded().catch(() => {});
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
  }
});

test('each project card opens its case study', async ({ page }) => {
  for (const slug of projects) {
    await page.goto('');
    await page.locator(`article a[href$="/projects/${slug}/"]`).click();
    await expect(page).toHaveURL(`projects/${slug}/`);
    await expect(page.getByRole('heading', { name: 'My contribution' })).toBeVisible();
  }
});

test('keyboard: skip link comes first and focus is visible', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Tab');
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
  expect(outline).toBe('solid');
});

test('content and navigation work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Contact' }).click();
  await expect(page.getByRole('heading', { name: 'Get in touch' })).toBeInViewport();
  await context.close();
});

test('the site ships no scripts and no phone number', async ({ request }) => {
  for (const path of pages) {
    const html = await (await request.get(path)).text();
    expect(html).not.toContain('<script');
    expect(html).not.toMatch(/\+94|74\s?164\s?1972/);
  }
});
