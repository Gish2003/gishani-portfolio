import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { site } from './site';
import { url } from './url';

// Fail the build rather than publish a broken CV link.
if (site.cvFile && !existsSync(resolve('public', site.cvFile))) {
  throw new Error(`site.cvFile is set to "${site.cvFile}" but public/${site.cvFile} does not exist.`);
}

export const cvHref = site.cvFile ? url(encodeURI(site.cvFile)) : null;
