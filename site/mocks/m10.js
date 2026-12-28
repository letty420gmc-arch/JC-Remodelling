/* 10. Style match: swipe the looks you love, get a style board, send it. */
JC.mock(10, { title:'Style Match', blurb:'Swipe the looks you love. We turn it into your brief.', color:'#1f5c43', cover:'vanity1', mount(ctx) {
const C = [ // photo, name, style, service
 ['blue2','Blue tile and brass','Bold color','Bathroom'],['marble2','White marble walk-in','Bright and clean','Bathroom'],['fire','Stone fireplace wall','Warm and textured','Carpentry'],['dark1','Dark plank stairs','Deep and modern','Flooring'],['oak1','Light oak floors','Warm and textured','Flooring'],['p_room','Chandelier dining room','Statement light','Porch or room addition'],['vanity1','Backlit vanity','Statement light','Bathroom'],['subway','White subway shower','Bright and clean','Bathroom'],['tub','Navy tile and tub','Bold color','Bathroom'],['kit2','Marble backsplash','Bright and clean','Kitchen'],
];
const BG = { 'Bold color':'#14466e', 'Bright and clean':'#4f7f86', 'Warm and textured':'#8a4b22', 'Deep and modern':'#2c313b', 'Statement light':'#7a2b52' };
ctx.root.innerHTML = `<style>
.m10 .hero{height:100svh;min-height:640px;background:#1f5c43;color:#fff;display:flex;flex-direction:column;align-items:center;padding:calc(14px + var(--st)) 14px calc(76px + var(--sb));transition:background .6s;overflow:hidden;text-align:center}
.m10 .hero>img{height:30px;width:auto}
.m10 h1{font-size:clamp(28px,4.6vw,60px);font-weight:900;margin-top:clamp(8px,2vh,24px)}
.m10 .flank{position:absolute;top:0;bottom:0;width:calc(50% - 340px);display:none;grid-template-columns:1fr 1fr;gap:12px;overflow:hidden;opacity:.55;pointer-events:none}.m10 .flank.l{left:0;transform:rotate(-4deg)}.m10 .flank.r{right:0;transform:rotate(4deg)}
.m10 .flank div{display:flex;flex-direction:column;gap:12px}.m10 .flank img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:16px}
.m10 .hero{position:relative}.m10 .hero>:not(.flank){position:relative;z-index:1}
@media(min-width:1000px){.m10 .flank{display:grid}}
.m10 .count{opacity:.8;font-size:14px;margin-top:4px}
.m10 .deck{position:relative;flex:1;min-height:0;aspect-ratio:3/4;max-width:100%;margin:14px 0}
.m10 .sw{position:absolute;inset:0;border-radius:26px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.4);cursor:grab;touch-action:none;background:#222}
.m10 .sw img{width:100%;height:100%;object-fit:cover;pointer-events:none}
.m10 .sw b{position:absolute;left:0;right:0;bottom:0;padding:50px 18px 18px;background:linear-gradient(transparent,rgba(0,0,0,.82));font:800 24px var(--head);text-align:left;pointer-events:none}
.m10 .stamp{position:absolute;top:22px;font:900 30px var(--head);border:4px solid;border-radius:12px;padding:4px 14px;opacity:0;background:rgba(0,0,0,.35)}
.m10 .stamp.y{left:18px;color:#6dffab;transform:rotate(-12deg)}.m10 .stamp.n{right:18px;color:#ff8a80;transform:rotate(12deg)}
.m10 .acts{display:flex;gap:18px;position:relative;z-index:5}.m10 .acts button{height:58px;min-width:130px;border-radius:999px;font:800 17px var(--head);background:#fff;color:#111}
.m10 .acts .yes{background:var(--red);color:#fff}
.m10 .result{width:min(680px,100%);margin:auto;overflow:auto;padding:4px}
.m10 .result h2{font-size:clamp(34px,6vw,68px);font-weight:900}
.m10 .board{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:20px 0}
.m10 .board img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:14px}
.m10 .result .row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.m10 .how{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;padding:80px clamp(16px,5vw,72px);background:#fff}
.m10 .how h2{grid-column:1/-1;font-size:clamp(34px,5vw,72px);font-weight:900}
.m10 .how article{border-radius:22px;overflow:hidden;background:#f2f4f3}.m10 .how img{width:100%;aspect-ratio:4/3;object-fit:cover}.m10 .how div{padding:18px 20px 22px}
</style>
<section class="hero"><img src="assets/img/logo-white.png" alt="JC Remodeling"><h1>Swipe what you love.</h1><p class="count" aria-live="polite"></p><div class="deck"></div><div class="acts"><button class="no">Skip</button><button class="yes">Love it</button></div></section>
<section class="how"><h2>How we take it from your board to your home</h2>${[['p_patio','We visit','Free estimate at your place. We see the space and hear what you want.'],['p_frame','We build','Our crew does the work, from framing to finishes.'],['p_room','You enjoy it','Walk into a room that looks like your board.']].map(([k, n, d]) => `<article><img src="${JC.img(k)}" alt="" loading="lazy"><div><h3>${n}</h3><p>${d}</p></div></article>`).join('')}</section>
${JC.contact({ bg:'#10261d', title:'Already know what you want?' })}`;
ctx.smooth();
const columns = [['kit1','oak2','marble1','p_sided'],['dark2','vanity2','blue1','living'],['shower3','stairs','kit3','blue3'],['sunroom','closet','dark3','p_light']];
[['l', 0], ['r', 2]].forEach(([side, at]) => ctx.$('.hero').insertAdjacentHTML('afterbegin', `<div class="flank ${side}" aria-hidden="true">${[0, 1].map(c => `<div>${[...columns[at + c], ...columns[at + c]].map(k => `<img src="${JC.img(k)}" alt="">`).join('')}</div>`).join('')}</div>`));
if (!ctx.reduced) ctx.$$('.flank div').forEach((c, i) => gsap.fromTo(c, { yPercent: i % 2 ? -50 : 0 }, { yPercent: i % 2 ? 0 : -50, duration: 40 + i * 5, ease: 'none', repeat: -1 }));
const hero = ctx.$('.hero'), deck = ctx.$('.deck'), liked = []; let i = 0, busy = false;
const card = k => { const [p, n] = C[k]; const d = JC.h('div', { class:'sw', 'data-k': k }, `<img src="${JC.img(p)}" alt="${n}"><b>${n}</b><span class="stamp y">LOVE</span><span class="stamp n">SKIP</span>`); return d; };
function fill() {
  while (deck.children.length < 3 && i + deck.children.length < C.length) deck.prepend(card(i + deck.children.length));
  [...deck.children].reverse().forEach((c, d) => gsap.to(c, { scale: 1 - d * .05, y: d * 14, rotation: d * (d % 2 ? 2.5 : -2.5), duration: .4, overwrite: 'auto' }));
  if (i < C.length) { ctx.$('.count').textContent = `${C.length - i} looks to go`; hero.style.background = BG[C[i][2]]; }
}
function choose(yes) {
  const top = deck.lastElementChild; if (!top || busy) return; busy = true;
  if (yes) liked.push(i);
  top.querySelector(yes ? '.y' : '.n').style.opacity = 1;
  gsap.to(top, { x: (yes ? 1 : -1) * innerWidth, rotation: yes ? 28 : -28, opacity: 0, duration: ctx.reduced ? 0 : .45, ease: 'power2.in', onComplete: () => { top.remove(); i++; busy = false; i >= C.length ? done() : fill(); } });
}
function done() {
  const tally = {}; liked.forEach(k => tally[C[k][2]] = (tally[C[k][2]] || 0) + 1);
  const style = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0];
  ctx.$('.count').textContent = ''; ctx.$('.m10 h1, h1').textContent = 'Your board'; deck.remove(); ctx.$('.acts').remove();
  hero.style.background = BG[style] || '#1f5c43';
  const r = JC.h('div', { class:'result', 'data-lenis-prevent':'' }, style ? `<h2>${style}.</h2><div class="board">${liked.map(k => `<img src="${JC.img(C[k][0])}" alt="${C[k][1]}">`).join('')}</div><div class="row"><button class="btn send" style="--accent:#fff;--on-accent:#111">Send my board on WhatsApp</button><button class="btn ghost again">Swipe again</button></div>` : `<h2>Tough crowd.</h2><p style="margin:16px 0">Tell us what you do have in mind.</p><div class="row"><button class="btn send" style="--accent:#fff;--on-accent:#111">Describe it on WhatsApp</button><button class="btn ghost again">Swipe again</button></div>`);
  hero.appendChild(r);
  r.querySelector('.again').onclick = () => { dispatchEvent(new HashChangeEvent('hashchange')); };
  r.querySelector('.send').onclick = () => { const sv = [...new Set(liked.map(k => C[k][3]))]; JC.book({ service: sv.length === 1 ? sv[0] : 'Something else', notes: style ? `My style: ${style}. I liked: ${liked.map(k => C[k][1]).join(', ')}.` : '' }); };
  gsap.from(r.querySelectorAll('h2, .board img, .row'), { y: 50, opacity: 0, rotate: 4, stagger: .07, ease: 'back.out(1.5)' });
}
let sx = null, dx = 0;
ctx.on(deck, 'pointerdown', e => { if (busy) return; sx = e.clientX; dx = 0; });
ctx.on(window, 'pointermove', e => { if (sx === null) return; dx = e.clientX - sx; const top = deck.lastElementChild; if (!top) return; gsap.set(top, { x: dx, rotation: dx / 18 }); top.querySelector('.y').style.opacity = Math.max(0, dx / 100); top.querySelector('.n').style.opacity = Math.max(0, -dx / 100); });
const release = () => { if (sx === null) return; sx = null; const top = deck.lastElementChild; if (!top) return; if (Math.abs(dx) > 90) choose(dx > 0); else { gsap.to(top, { x: 0, rotation: 0, duration: .5, ease: 'elastic.out(1,.6)' }); top.querySelectorAll('.stamp').forEach(s => s.style.opacity = 0); } };
ctx.on(window, 'pointerup', release); ctx.on(window, 'pointercancel', release);
ctx.on(ctx.$('.yes'), 'click', () => choose(true)); ctx.on(ctx.$('.no'), 'click', () => choose(false));
ctx.on(window, 'keydown', e => { if (document.querySelector('.sheet')) return; if (e.key === 'ArrowRight') choose(true); if (e.key === 'ArrowLeft') choose(false); });
fill();
}});
