// The site is served from a sub-path on GitHub Pages, so internal links go through this.
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const url = (path = '') => base + path.replace(/^\//, '');
