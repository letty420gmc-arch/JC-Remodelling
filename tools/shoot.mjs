// Renders every mockup at phone, tablet and desktop size, reports errors and overflow.
// Usage: node tools/shoot.mjs <outdir> [ids] [scroll fraction]
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve('site'), out = process.argv[2] || 'cook/stills/r01';
const ids = (process.argv[3] || 'all,m1,m2,m3,m4,m5,m6,m7,m8,m9,m10').split(',');
const frac = +(process.argv[4] || 0);
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.webp':'image/webp', '.png':'image/png', '.mp4':'video/mp4' };
const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
const url = `http://localhost:${server.address().port}/`;
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'], proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost' } : undefined });
const sizes = { desk: { width: 1440, height: 900 }, tab: { width: 820, height: 1180 }, phone: { width: 390, height: 844, touch: true } };
for (const [name, v] of Object.entries(sizes)) {
  const page = await browser.newPage({ viewport: { width: v.width, height: v.height }, hasTouch: !!v.touch, isMobile: !!v.touch });
  const errs = [];
  page.on('console', m => m.type() === 'error' && errs.push(m.text())); page.on('pageerror', e => errs.push(e.message));
  await page.goto(url, { waitUntil: 'load' });
  for (const id of ids) {

    await page.evaluate(h => { location.hash = h; }, '#' + id); await page.waitForTimeout(3200);
    if (frac) { await page.evaluate(f => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * f), frac); await page.waitForTimeout(2500); }
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await page.screenshot({ path: `${out}/${id}-${name}.jpg`, quality: 80, type: 'jpeg' });
    console.log(name, id, over > 1 ? `OVERFLOW ${over}px` : 'ok', errs.splice(0).slice(0, 3).join(' | ').slice(0, 300));
  }
  await page.close();
}
await browser.close(); server.close();
