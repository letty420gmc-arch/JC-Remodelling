/* 7. Blueprint: tap rooms on a floor plan that draws itself, build a scope, send it. */
JC.mock(7, { title:'The Blueprint', blurb:'Tap the rooms you want done. Your scope builds itself.', color:'#0d3b78', cover:'fire', mount(ctx) {
const R = [ // id, name, x, y, w, h, photo, line, service
 ['porch','Porch addition',40,40,300,200,'p_room','Add a whole room where the patio is.','Porch or room addition'],
 ['kit','Kitchen',340,40,260,200,'kit3','Backsplash, counters, cabinets and light.','Kitchen'],
 ['bath','Main bathroom',600,40,160,200,'blue2','Walk-in shower, tile and brass.','Bathroom'],
 ['live','Living room',40,240,360,250,'fire','Fireplace walls and built-ins.','Carpentry'],
 ['stair','Stairs and floors',400,240,180,250,'dark1','Plank floors and new treads.','Flooring'],
 ['bed','Bedrooms',580,240,180,140,'oak1','Wide plank floors and paint.','Flooring'],
 ['bath2','Guest bath',580,380,180,110,'marble1','Compact marble walk-in.','Bathroom'],
];
const art = { porch:'M70 80h60v40H70zM230 70v60M210 90h40M150 200a40 40 0 1 0 80 0a40 40 0 1 0-80 0', kit:'M350 50h240v40H350zM420 140h110v50H420zM370 62h26v16h-26zM520 60a9 9 0 1 0 .1 0', bath:'M615 52h70v110h-70zM630 70a20 30 0 1 0 40 0M710 190a18 24 0 1 0 .1 0', live:'M60 300h40v140H60zM180 330h130v70H180zM160 260h160v14H160z', stair:'M430 280h120M430 305h120M430 330h120M430 355h120M430 380h120M430 405h120M430 430h120M430 455h120M430 270v200M550 270v200', bed:'M620 260h100v90H620zM630 270h35v24h-35zM675 270h35v24h-35z', bath2:'M595 395h60v80h-60zM720 450a14 18 0 1 0 .1 0' };
ctx.root.innerHTML = `<style>
.m7{background:#0b3470 linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px) 0 0/28px 28px;color:#eaf2ff}
.m7{background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)}
.m7 .hero{min-height:100svh;display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:clamp(16px,3vw,48px);align-items:center;padding:calc(20px + var(--st)) clamp(14px,4vw,56px) calc(84px + var(--sb))}
.m7 header{grid-column:1/-1;display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap}
.m7 header img{height:34px;width:auto}.m7 h1{font-size:clamp(34px,5.4vw,84px);font-weight:900;width:100%}
.m7 .hero svg{width:100%;height:auto;max-height:68svh;overflow:visible}
.m7 .room{cursor:pointer;outline:none}
.m7 .room rect{fill:rgba(255,255,255,.02);stroke:#fff;stroke-width:4;transition:fill .3s}
.m7 .room:hover rect,.m7 .room:focus-visible rect{fill:rgba(255,255,255,.16)}
.m7 .room.on rect{fill:var(--red)}
.m7 .room path{fill:none;stroke:#cfe0ff;stroke-width:1.6;pointer-events:none}
.m7 .room text{font:700 17px var(--head);fill:#fff;paint-order:stroke;stroke:#0b3470;stroke-width:5px;stroke-linejoin:round;pointer-events:none}
.m7 .room.on text{stroke:var(--red)}
.m7 .card{background:#fff;color:#0b2a55;border-radius:26px;overflow:hidden;box-shadow:0 30px 70px rgba(0,10,40,.45)}
.m7 .card .ph{height:min(38svh,360px);overflow:hidden}.m7 .card .ph img{width:100%;height:100%;object-fit:cover}
.m7 .card .tx{padding:18px 22px 22px}.m7 .card h2{font-size:30px}
.m7 .card .row{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap}
.m7 .card .add{--accent:#0b3470}
.m7 .scope{margin-top:14px;border-top:2px dashed #b8c8e6;padding-top:14px;font-size:14px}.m7 .scope .btn{width:100%;margin-top:10px}
@media(max-width:900px){.m7 .hero{grid-template-columns:1fr}.m7 .hero svg{max-height:none}.m7 .room text{font-size:26px}.m7 .room path{display:none}.m7 .card .ph{height:240px}}
.m7 .spec{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:2px;padding:80px clamp(14px,4vw,56px)}
.m7 .spec div{border:2px solid rgba(255,255,255,.5);padding:28px}.m7 .spec h3{font-size:26px;margin-bottom:10px}
</style>
<section class="hero"><header><img src="assets/img/logo-white.png" alt="JC Remodeling"><button class="btn" data-book>Free estimate</button><h1>Which rooms are we changing?</h1></header>
<div><svg viewBox="30 30 740 470" role="group" aria-label="Floor plan">${R.map(([id, n, x, y, w, h], i) => { const words = w < 200 ? n.split(' ') : [n], ly = y + h - 14 - (words.length - 1) * 22;
 return `<g class="room" data-i="${i}" tabindex="0" role="button" aria-label="${n}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/><path d="${art[id]}"/><text x="${x + 12}" y="${ly}">${words.map((t, k) => `<tspan x="${x + 12}" dy="${k ? 22 : 0}">${t}</tspan>`).join('')}</text></g>`; }).join('')}</svg></div>
<aside class="card"><div class="ph"><img alt=""></div><div class="tx"><h2 aria-live="polite"></h2><p class="line"></p><div class="row"><button class="btn add"></button></div><div class="scope"><p class="sum"></p><button class="btn send" hidden></button></div></div></aside></section>
<section class="spec"><div><h3>Free visit</h3><p>We measure, listen and talk through options at your home.</p></div><div><h3>Clear scope</h3><p>You know what is being done before any work starts.</p></div><div><h3>One crew</h3><p>Carpentry, roofing, electrical, flooring and finishes.</p></div><div><h3>Homes and businesses</h3><p>We take on commercial spaces too.</p></div></section>
${JC.contact({ bg:'#071f45', title:'Bring us your rough sketch.' })}`;
ctx.smooth();
const rooms = ctx.$$('.room'), chosen = new Set(); let cur = 0;
function render() {
  const [, name, , , , , photo, line] = R[cur];
  ctx.$('.card h2').textContent = name; ctx.$('.line').textContent = line;
  const im = ctx.$('.card .ph img'); im.src = JC.img(photo); im.alt = name;
  ctx.$('.add').textContent = chosen.has(cur) ? 'Remove from my plan' : 'Add to my plan';
  rooms.forEach((r, i) => r.classList.toggle('on', chosen.has(i)));
  ctx.$('.sum').textContent = chosen.size ? 'Your plan: ' + [...chosen].map(i => R[i][1]).join(', ') : 'Your plan is empty. Tap a room, then add it.';
  const send = ctx.$('.send'); send.hidden = !chosen.size; send.textContent = `Send my plan (${chosen.size})`;
}
const select = (i, toggle) => { if (toggle && i === cur) chosen.has(i) ? chosen.delete(i) : chosen.add(i); else { cur = i; chosen.add(i); } render();
  if (innerWidth < 900) ctx.to(ctx.$('.card'));
  gsap.fromTo(ctx.$('.card .ph img'), { scale: 1.25, opacity: 0 }, { scale: 1, opacity: 1, duration: .8 }); };
rooms.forEach((r, i) => { ctx.on(r, 'click', () => select(i, true)); ctx.on(r, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i, true); } }); });
ctx.on(ctx.$('.add'), 'click', () => { chosen.has(cur) ? chosen.delete(cur) : chosen.add(cur); render(); });
ctx.on(ctx.$('.send'), 'click', () => { const list = [...chosen].map(i => R[i]); JC.book({ service: list.length === 1 ? list[0][8] : 'Something else', notes: 'Rooms: ' + list.map(r => r[1]).join(', ') }); });
render();
if (!ctx.reduced) {
  ctx.$$('.room rect, .room path').forEach((el, i) => { const L = el.getTotalLength(); gsap.fromTo(el, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.4, delay: i * .08, ease: 'power2.inOut' }); });
  gsap.from('.room text', { opacity: 0, delay: 1.2, stagger: .08 });
  gsap.from('.m7 .card', { rotateY: -25, x: 60, opacity: 0, duration: 1, delay: .3 });
  gsap.utils.toArray('.spec div').forEach((d, i) => gsap.from(d, { clipPath: 'inset(0 100% 0 0)', duration: .9, delay: i * .1, scrollTrigger: { trigger: d, start: 'top 90%' } }));
}
}});
