/* 9. Big and bold: giant type in brand red, a sideways gallery and images that chase the cursor. */
JC.mock(9, { title:'Loud & Proud', blurb:'Giant brand type, a sideways gallery, bold red.', color:'#D32F2F', cover:'marble1', mount(ctx) {
const GAL = [['p_sided','New room, matched to the house'],['blue2','Blue and brass'],['fire','Stone and built-ins'],['kit1','Granite and marble'],['dark1','Stairs done right'],['marble2','Rain head, clean veining'],['vanity2','Light that flatters'],['tub','A soak with a view']];
const SV = [['Porches','p_frame','Porch or room addition'],['Bathrooms','blue1','Bathroom'],['Kitchens','kit3','Kitchen'],['Floors','dark2','Flooring'],['Paint','living','Painting'],['Carpentry','closet','Carpentry'],['Drywall','oak1','Drywall']];
const words = t => t.split(' ').map(w => `<span class="w"><span>${w}</span></span>`).join(' ');
ctx.root.innerHTML = `<style>
.m9{background:#fff;color:#111}
.m9 .hero{min-height:100svh;background:var(--red);color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:calc(18px + var(--st)) clamp(14px,3vw,44px) calc(84px + var(--sb));overflow:hidden;position:relative}
.m9 nav{display:flex;justify-content:space-between;align-items:center}.m9 nav img{height:36px;width:auto}
.m9 nav .btn{--accent:#fff;--on-accent:#B71C1C;min-height:40px}
.m9 h1{font-size:clamp(56px,13.4vw,230px);font-weight:900;line-height:.86;text-transform:uppercase;position:relative;z-index:1}
.m9 .w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.04em}.m9 .w>span{display:inline-block}
.m9 .pill{display:inline-block;width:1.5em;height:.72em;border-radius:999px;background:center/cover;vertical-align:baseline}
.m9 .foot{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;font-size:clamp(16px,1.6vw,22px);max-width:none}.m9 .foot p{max-width:36ch}
.m9 .side{height:100svh;display:flex;align-items:center;overflow:hidden;background:#111;color:#fff}
.m9 .run{display:flex;gap:clamp(14px,2vw,32px);padding:0 clamp(14px,3vw,44px);align-items:center;will-change:transform}
.m9 .run h2{font-size:clamp(48px,8vw,130px);font-weight:900;text-transform:uppercase;flex:none;width:5em;line-height:.9}
.m9 figure{flex:none;height:70svh;aspect-ratio:3/4;max-width:82vw}
.m9 figure div{height:calc(100% - 44px);overflow:hidden;border-radius:14px}.m9 figure img{width:118%;max-width:none;height:100%;object-fit:cover}
.m9 figure figcaption{font:700 18px var(--head);padding-top:14px}
.m9 figure:nth-child(odd){transform:translateY(-3svh)}
.m9 .sv{padding:80px 0;position:relative}
.m9 .sv button{display:flex;justify-content:space-between;align-items:center;width:100%;padding:12px clamp(14px,3vw,44px);border-bottom:2px solid #111;font:900 clamp(40px,9vw,148px)/1 var(--head);text-transform:uppercase;text-align:left;transition:background .25s,color .25s}
.m9 .sv button img{height:.9em;width:.9em;object-fit:cover;border-radius:50%}
.m9 .sv button:hover{background:var(--red);color:#fff}
.m9 .float{position:fixed;z-index:20;left:0;top:0;width:260px;height:340px;object-fit:cover;border-radius:14px;pointer-events:none;opacity:0;box-shadow:0 30px 60px rgba(0,0,0,.35)}
@media(hover:none){.m9 .float{display:none}}
@media(prefers-reduced-motion:reduce){.m9 .side{height:auto;overflow-x:auto;padding:40px 0}}
</style>
<section class="hero"><nav><img src="assets/img/logo-white.png" alt="JC Remodeling"><button class="btn" data-book>Free estimate</button></nav>
<h1>${words('We build')} <span class="pill" style="background-image:url(${JC.img('p_room')})"></span><br>${words('the room')}<br>${words('you keep')} <span class="pill" style="background-image:url(${JC.img('blue1')})"></span><br>${words('picturing')}</h1>
<div class="foot"><p>Porch additions, bathrooms, kitchens, floors and paint in Savannah, Georgia.</p><p>Free estimates. ${JC.BIZ.phone}</p></div></section>
<section class="side" aria-label="Project gallery"><div class="run"><h2>Proof, not promises</h2>${GAL.map(([k, c]) => `<figure><div><img src="${JC.img(k)}" alt="${c}"></div><figcaption>${c}</figcaption></figure>`).join('')}</div></section>
<section class="sv">${SV.map(([n, k, s]) => `<button data-book="${s}" data-img="${JC.img(k)}"><span>${n}</span><img src="${JC.img(k)}" alt="" loading="lazy"></button>`).join('')}<img class="float" alt="" src="${JC.img('p_frame')}"></section>
${JC.contact({ bg:'#D32F2F', accent:'#fff', onAccent:'#B71C1C', title:'Say the word. We bring the tools.' })}`;
ctx.smooth();
if (!ctx.reduced) {
  gsap.from('.w>span', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: .08 });
  gsap.from('.pill', { width: 0, duration: 1.1, ease: 'expo.inOut', delay: .3 });
  const run = ctx.$('.run'), dist = () => Math.max(0, run.scrollWidth - innerWidth);
  const tw = gsap.to(run, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.side', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: true, invalidateOnRefresh: true } });
  gsap.utils.toArray('.m9 figure img').forEach(im => gsap.fromTo(im, { xPercent: -14 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: im.parentElement, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }));
  gsap.utils.toArray('.sv button').forEach(b => gsap.from(b.querySelector('span'), { xPercent: -30, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 92%' } }));
}
const float = ctx.$('.float');
if (matchMedia('(pointer:fine)').matches) {
  const x = gsap.quickTo(float, 'x', { duration: .5 }), y = gsap.quickTo(float, 'y', { duration: .5 }), r = gsap.quickTo(float, 'rotation', { duration: .5 }); let lx = 0;
  ctx.on(ctx.$('.sv'), 'pointermove', e => { x(e.clientX + 30); y(e.clientY - 170); r(Math.max(-12, Math.min(12, (e.clientX - lx) * .6))); lx = e.clientX; const b = e.target.closest('button'); if (b) float.src = b.dataset.img; gsap.to(float, { opacity: b ? 1 : 0, duration: .25, overwrite: 'auto' }); });
  ctx.on(ctx.$('.sv'), 'pointerleave', () => gsap.to(float, { opacity: 0, duration: .25 }));
}
}});
