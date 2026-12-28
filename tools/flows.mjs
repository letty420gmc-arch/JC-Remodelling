// Exercises scroll states and the two funnels (WhatsApp booking, receptionist fallback).
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve('site'), out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.webp':'image/webp', '.png':'image/png', '.mp4':'video/mp4' };
const server = http.createServer((q, r) => { let f = path.join(root, q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'], proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost' } : undefined });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } }); const errs = [];
page.on('pageerror', e => errs.push(e.message)); page.on('console', m => m.type() === 'error' && errs.push(m.text()));
const url = `http://localhost:${server.address().port}/`;
const wait = ms => page.waitForTimeout(ms), shot = n => page.screenshot({ path: `${out}/${n}.jpg`, type: 'jpeg', quality: 80 });
const go = async h => { await page.evaluate(x => location.hash = x, h); await wait(2500); };
const scrollFrac = async f => { await page.evaluate(f => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * f), f); await wait(3000); };
await page.goto(url);
await go('#m1'); await page.click('.dots [data-i="1"]'); await wait(2500); await shot('m1-blue'); await page.evaluate(() => document.querySelector('.board').scrollIntoView()); await wait(2500); await shot('m1-board');
await go('#m2'); for (const f of [.2, .45, .62, .8]) { await page.evaluate(f => scrollTo(0, (document.querySelector('.track').offsetHeight - innerHeight) * f), f); await wait(3500); await shot('m2-' + Math.round(f * 100)); }
await go('#m4'); await scrollFrac(.3); await shot('m4-30'); await scrollFrac(.75); await shot('m4-75');
await go('#m9'); await scrollFrac(.3); await shot('m9-gallery');
await go('#m5'); await page.click('.pick button:nth-child(2)'); await wait(2500); await shot('m5-flip');
await go('#m10'); for (let i = 0; i < 10; i++) { await page.click(i % 3 ? '.yes' : '.no'); await wait(700); } await wait(1200); await shot('m10-board');
// booking funnel end to end
await go('#m7'); await page.click('.jc-dock .wa'); await wait(700);
await page.click('[data-v="Porch or room addition"]'); await page.click('.book .next'); await page.click('[data-v="One room"]'); await page.fill('.book textarea', 'Screened porch off the kitchen'); await page.click('.book .next');
await page.click('[data-v="In 1 to 3 months"]'); await page.click('[data-k="day"] >> nth=1'); await page.click('[data-k="slot"] >> nth=0'); await page.click('.book .next');
await page.fill('[data-f="name"]', 'Test Visitor'); await page.fill('[data-f="zip"]', '31401'); await page.click('.book .next'); await wait(400); await shot('funnel-final');
console.log('WA LINK', decodeURIComponent(await page.getAttribute('.book a[href^="https://wa.me"]', 'href')));
await page.click('.book header button');
await page.click('.jc-dock .ai'); await wait(600);
for (const q of ['How much for a porch?', 'What are your hours?', '¿Hacen baños?']) { await page.fill('.chat input', q); await page.click('.chat .say button'); await wait(500); }
await shot('chat'); console.log('CHAT', (await page.$$eval('.chat .msg', m => m.map(x => x.textContent))).join(' || '));
// visit everything twice to catch cleanup errors and leaked WebGL contexts
for (let r = 0; r < 2; r++) for (let i = 1; i <= 10; i++) { await page.evaluate(x => location.hash = x, '#m' + i); await wait(700); }
console.log('canvases left', await page.$$eval('canvas', c => c.length), 'ERRORS', errs.length, [...new Set(errs)].slice(0, 6));
await browser.close(); server.close();
