/*
 * Runs after react-snap (see "postbuild" in package.json).
 * 1. Flattens prerendered pages: build/cennik/index.html -> build/cennik.html, so every page
 *    is served at its address without a trailing slash, the same one its canonical tag names.
 * 2. Writes sitemap.xml from the pages that were actually prerendered.
 * 3. Fails the build when a page has no title or more than one.
 */
const fs = require('fs');
const path = require('path');

const BUILD = path.join(__dirname, '..', 'build');
const SITE = 'https://visilogo.com';
// Search Console ownership files (google<token>.html) are not pages: no title check, not in the sitemap.
const VERIFICATION = /^\/google[0-9a-f]+$/;
const SKIP_IN_SITEMAP = [VERIFICATION, /^\/zamowienie\//, /^\/raport-audytu$/, /^\/404$/, /^\/200$/, /^\/pogotowie-stron$/, /^\/strona-za-999$/];

const pages = [];

const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory() || entry.name === 'static') continue;
    walk(full);
    const index = path.join(full, 'index.html');
    if (fs.existsSync(index)) {
      fs.renameSync(index, `${full}.html`);
      if (fs.readdirSync(full).length === 0) fs.rmdirSync(full);
    }
  }
};

const collect = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'static') collect(full);
    } else if (entry.name.endsWith('.html')) {
      const route = `/${path.relative(BUILD, full).replace(/\\/g, '/').replace(/\.html$/, '')}`.replace(/\/index$/, '/');
      pages.push({ route: route === '/index' ? '/' : route, file: full });
    }
  }
};

walk(BUILD);
collect(BUILD);

let failed = false;
for (const { route, file } of pages) {
  if (route === '/200' || VERIFICATION.test(route)) continue;
  const html = fs.readFileSync(file, 'utf8');
  const titles = (html.match(/<title[\s>]/g) || []).length;
  const canonicals = (html.match(/rel="canonical"/g) || []).length;
  if (titles !== 1 || canonicals !== 1) {
    console.error(`postbuild: ${route} has ${titles} <title> and ${canonicals} canonical tags (expected 1 and 1)`);
    failed = true;
  }
}
if (failed) process.exit(1);

// Only <loc>: Google ignores <priority>, and a <lastmod> that is always the build date teaches it to ignore lastmod for this site.
const order = (route) => (route === '/' ? 0 : /^\/(strony-internetowe|strony-internetowe-kielce|strony-dla-detailingu-i-warsztatow|naprawa-stron-internetowych|cennik)$/.test(route) ? 1 : route.startsWith('/blog/') ? 3 : 2);
const urls = pages
  .map((p) => p.route)
  .filter((route) => !SKIP_IN_SITEMAP.some((rule) => rule.test(route)))
  .sort((a, b) => order(a) - order(b) || a.localeCompare(b));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((route) => `  <url><loc>${SITE}${route}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(BUILD, 'sitemap.xml'), sitemap);
console.log(`postbuild: ${pages.length} pages flattened and checked, ${urls.length} in sitemap.xml`);
