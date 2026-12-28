/* 5. Tile wall: the screen is a wall of tiles that flips from one finished job to the next. */
JC.mock(5, { title:'Tile Wall', blurb:'Tap the wall. Every tile flips to reveal the next job.', color:'#14365a', cover:'blue1', mount(ctx) {
const SETS = [['blue2','Blue tile shower','Bathroom'],['fire','Fireplace wall','Carpentry'],['marble2','Marble walk-in','Bathroom'],['p_sided','New room addition','Porch or room addition'],['kit2','Marble backsplash','Kitchen'],['dark1','Plank stairs','Flooring']];
ctx.root.innerHTML = `<style>
.m5{background:#0d0f12;color:#fff}
.m5 .hero{position:relative;height:100svh;min-height:600px;overflow:hidden}
.m5 .wall{position:absolute;inset:0;display:grid;gap:1px;background:#6c6a66;padding:1px;perspective:1400px}
.m5 .t{position:relative;transform-style:preserve-3d;cursor:pointer}
.m5 .t i{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:4px;background-repeat:no-repeat;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 -2px 6px rgba(0,0,0,.25)}
.m5 .t i+i{transform:rotateY(180deg)}
.m5 .shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(8,10,14,.82),rgba(8,10,14,.25) 55%,transparent),linear-gradient(transparent 60%,rgba(8,10,14,.7))}
.m5 .over{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:20px clamp(16px,4vw,64px) calc(84px + var(--sb));pointer-events:none}
.m5 .over>*{pointer-events:auto;align-self:flex-start}
.m5 .over img{position:absolute;top:calc(18px + var(--st));height:36px;width:auto}
.m5 h1{font-size:clamp(46px,9vw,140px);font-weight:900;max-width:9ch;text-shadow:0 6px 40px rgba(0,0,0,.6)}
.m5 .name{font:700 20px var(--head);margin:18px 0 12px}
.m5 .pick{display:flex;gap:8px;flex-wrap:wrap;max-width:100%}
.m5 .pick button{width:clamp(46px,6vw,72px);aspect-ratio:1;border-radius:12px;overflow:hidden;border:3px solid transparent}
.m5 .pick img{position:static;width:100%;height:100%;object-fit:cover}.m5 .pick [aria-current=true]{border-color:#fff}
.m5 .over .row{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap}
.m5 .svc{padding:90px 0}
.m5 .svc h2{font-size:clamp(36px,6vw,88px);font-weight:900;padding:0 clamp(16px,4vw,64px) 30px}
.m5 details{border-top:1px solid #272b33}
.m5 summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:22px clamp(16px,4vw,64px);font:800 clamp(24px,4.4vw,60px) var(--head);transition:background .3s}
.m5 summary::-webkit-details-marker{display:none}.m5 summary:hover{background:var(--red)}
.m5 summary::after{content:'+';font-weight:400}.m5 details[open] summary::after{content:'−'}
.m5 .dd{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;padding:16px clamp(16px,4vw,64px) 36px}
.m5 .dd p{grid-column:1/-1;font-size:18px;max-width:52ch}.m5 .dd img{aspect-ratio:1;object-fit:cover;border-radius:14px;width:100%}
.m5 .dd .btn{justify-self:start;grid-column:1/-1}
</style>
<section class="hero"><div class="wall" aria-hidden="true"></div><div class="shade"></div><div class="over"><img src="assets/img/logo-white.png" alt="JC Remodeling"><h1>Set in place, tile by tile.</h1><p class="name" aria-live="polite"></p><div class="pick">${SETS.map(([k, n]) => `<button aria-label="${n}"><img src="${JC.img(k)}" alt=""></button>`).join('')}</div><div class="row"><button class="btn go">Quote this look</button><button class="btn ghost" data-to=".svc">All services</button></div></div></section>
<section class="svc"><h2>What we do</h2>${[
 ['Porches and additions','Built from scratch: framing, roof, windows, electrical and finishes.',['p_frame','p_wrap','p_sided','p_room'],'Porch or room addition'],
 ['Bathrooms','Walk-in showers, tubs, tile, vanities and lighting.',['blue2','marble2','tub','vanity1'],'Bathroom'],
 ['Kitchens','Cabinets, counters and backsplash.',['kit1','kit2','kit3'],'Kitchen'],
 ['Floors and stairs','Vinyl and hardwood, installed clean to the last step.',['dark1','dark2','oak1','stairs'],'Flooring'],
 ['Paint, drywall, carpentry','Repairs, finishes and custom built-ins.',['fire','closet','living'],'Painting']].map(([n, d, ph, sv]) => `<details><summary>${n}</summary><div class="dd"><p>${d}</p>${ph.map(k => `<img src="${JC.img(k)}" alt="${n}" loading="lazy">`).join('')}<button class="btn" data-book="${sv}">Get a free estimate</button></div></details>`).join('')}</section>
${JC.contact({ bg:'#14365a', accent:'#fff', onAccent:'#14365a', title:'One wall or the whole house.' })}`;
ctx.smooth();
const wall = ctx.$('.wall'); let cols, rows, tiles = [], cur = 0, turns = 0;
const dims = {};
const ready = k => new Promise(r => { if (dims[k]) return r(dims[k]); const i = new Image(); i.onload = () => r(dims[k] = [i.width, i.height]); i.src = JC.img(k); });
/* each face shows its own slice of the photo, scaled like object-fit: cover across the wall */
function paint(face, k, c, r) {
  const [iw, ih] = dims[k], W = wall.clientWidth, H = wall.clientHeight, sc = Math.max(W / iw, H / ih);
  face.style.backgroundImage = `url(${JC.img(k)})`; face.style.backgroundSize = `${iw * sc}px ${ih * sc}px`;
  face.style.backgroundPosition = `${-(c * W / cols) - (iw * sc - W) / 2}px ${-(r * H / rows) - (ih * sc - H) / 2}px`;
}
async function build() {
  await ready(SETS[cur][0]);
  cols = innerWidth < 600 ? 4 : innerWidth < 1100 ? 7 : 10; rows = Math.max(5, Math.round(wall.clientHeight / (wall.clientWidth / cols)));
  wall.style.gridTemplate = `repeat(${rows},1fr)/repeat(${cols},1fr)`; turns = 0;
  wall.innerHTML = '<div class="t"><i></i><i></i></div>'.repeat(cols * rows); tiles = [...wall.children];
  tiles.forEach((t, n) => paint(t.children[0], SETS[cur][0], n % cols, Math.floor(n / cols)));
}
async function show(i, from) {
  const k = SETS[i][0]; await ready(k); cur = i;
  ctx.$('.name').textContent = SETS[i][1]; ctx.$$('.pick button').forEach((b, n) => b.setAttribute('aria-current', n === i));
  if (from == null) return;
  turns++;
  tiles.forEach((t, n) => paint(t.children[turns % 2], k, n % cols, Math.floor(n / cols)));
  gsap.to(tiles, { rotationY: turns * 180, duration: ctx.reduced ? 0 : .9, ease: 'back.out(1.2)', overwrite: true, stagger: ctx.reduced ? 0 : { each: .035, from, grid: [rows, cols] } });
}
build().then(() => { show(0); gsap.from(tiles, { scale: 0, rotationX: -90, duration: .7, ease: 'back.out(1.6)', stagger: { each: .02, from: 'center', grid: [rows, cols] } }); });
ctx.on(wall, 'click', e => { const t = e.target.closest('.t'); if (t) show((cur + 1) % SETS.length, tiles.indexOf(t)); });
ctx.$$('.pick button').forEach((b, i) => ctx.on(b, 'click', () => i !== cur && show(i, 'start')));
ctx.on(ctx.$('.go'), 'click', () => JC.book({ service: SETS[cur][2], notes: `Like your ${SETS[cur][1].toLowerCase()}` }));
const auto = setInterval(() => { if (!ctx.reduced && !document.hidden && scrollY < innerHeight * .5 && !document.querySelector('.sheet')) show((cur + 1) % SETS.length, Math.floor(Math.random() * tiles.length)); }, 4800);
let w = innerWidth, tm;
ctx.on(window, 'resize', () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(tm); tm = setTimeout(build, 200); });
ctx.cleanup(() => { clearInterval(auto); clearTimeout(tm); });
gsap.from('.m5 h1', { y: 80, opacity: 0, duration: 1, delay: .4 });
}});
