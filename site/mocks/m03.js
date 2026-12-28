/* 3. Before and after: a liquid WebGL wipe you drag with your finger. */
JC.mock(3, { title:'Before / After', blurb:'Drag the liquid edge to remodel the room yourself.', color:'#17181c', cover:'ba_floor_a', mount(ctx) {
const PAIRS = [
 ['ba_floor_b','ba_floor_a','Basement floor','Bare concrete to warm plank, wall to wall.','Flooring'],
 ['ba_bath_b','ba_bath_a','Bathroom, moved and rebuilt','We moved the bathroom and built a walk-in shower with a bench.','Bathroom'],
 ['ba_base_b','ba_base_a','Gutted to move-in ready','Old paneling and broken slab out. A clean room in.','Something else'],
 ['p_patio','p_sided','Patio to new room','Same backyard. One more room in the house.','Porch or room addition'],
];
ctx.root.innerHTML = `<style>
.m3{background:#111216;color:#fff}
.m3 .hero{min-height:100svh;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:clamp(16px,4vw,64px);align-items:center;padding:calc(20px + var(--st)) clamp(16px,4vw,64px) calc(84px + var(--sb))}
.m3 header img{height:36px;width:auto;margin-bottom:clamp(20px,5vh,56px)}
.m3 h1{font-size:clamp(40px,6.6vw,108px);font-weight:900}
.m3 .sub{font-size:18px;opacity:.8;margin:16px 0 28px;max-width:42ch}
.m3 .list button{display:block;width:100%;text-align:left;color:inherit;padding:13px 0;border-top:1px solid #2e3038;font:700 clamp(17px,1.8vw,24px) var(--head);opacity:.55}
.m3 .list button[aria-current=true]{opacity:1;color:#ff6258;padding-left:14px}
.m3 .stage{position:relative;height:min(84svh,900px);aspect-ratio:3/4;max-width:100%;justify-self:center;border-radius:28px;overflow:hidden;cursor:ew-resize;touch-action:pan-y;box-shadow:0 40px 90px rgba(0,0,0,.6);background:#222}
.m3 .gl{position:absolute;inset:0}
.m3 .tag{position:absolute;top:16px;font:800 14px var(--head);padding:7px 16px;border-radius:999px;pointer-events:none}
.m3 .tag.b{left:16px;background:#fff;color:#111}.m3 .tag.a{right:16px;background:var(--red)}
.m3 .knob{position:absolute;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;font:900 18px var(--head);pointer-events:none;box-shadow:0 6px 24px rgba(0,0,0,.45)}
.m3 input[type=range]{position:absolute;opacity:0;left:0;bottom:0;width:100%;height:30px}
.m3 input:focus-visible{opacity:1}
.m3 .cap{margin-top:20px;min-height:3em;font-size:16px}
.m3 .cap .btn{margin-top:14px}
@media(max-width:860px){.m3 .hero{grid-template-columns:minmax(0,1fr);align-content:start}.m3 header{min-width:0}.m3 .stage{width:100%;height:auto;max-height:66svh}.m3 .stage{aspect-ratio:3/4;width:min(100%,calc(66svh*.75))}
 .m3 .list{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}.m3 .list button{flex:none;width:auto;border:1px solid #2e3038;border-radius:999px;padding:10px 16px;font-size:14px}.m3 .list button[aria-current=true]{padding-left:16px;background:#fff;color:#111}
 .m3 header img{margin-bottom:16px}.m3 .sub{margin:10px 0 0;font-size:15px}}
.m3 .wall{columns:4 220px;gap:14px;padding:80px clamp(16px,4vw,64px)}
.m3 .wall h2{column-span:all;font-size:clamp(36px,6vw,88px);font-weight:900;margin-bottom:32px}
.m3 .wall img{width:100%;border-radius:18px;margin-bottom:14px}
</style>
<section class="hero"><header><img src="assets/img/logo-white.png" alt="JC Remodeling"><h1>Drag it. Remodel it.</h1><p class="sub">Real rooms from Savannah homes. Pull the edge across and watch the work happen.</p><div class="list">${PAIRS.map(p => `<button>${p[2]}</button>`).join('')}</div><div class="cap"><p aria-live="polite"></p><button class="btn go">Quote a change like this</button></div></header>
<div class="stage"><div class="gl"></div><span class="tag b">Before</span><span class="tag a">After</span><span class="knob" aria-hidden="true">‹›</span><input type="range" min="0" max="100" value="50" aria-label="Reveal the after photo"></div></section>
<section class="wall"><h2>Finished and lived in.</h2>${['blue2','marble2','fire','tub','vanity1','kit1','dark1','stairs','living','oak1','subway','closet'].map(k => `<img src="${JC.img(k)}" alt="Finished JC Remodeling project" loading="lazy">`).join('')}</section>
${JC.contact({ bg:'#D32F2F', accent:'#fff', onAccent:'#B71C1C', title:'Send us your before.' })}`;
ctx.smooth();
const stage = ctx.$('.stage'), knob = ctx.$('.knob'), range = ctx.$('input'), list = ctx.$$('.list button');
let cur = 0, pos = .5, target = .5, touched = false, texs = {};
const s = ctx.stage(ctx.$('.gl'));
let U;
const load = k => texs[k] ||= new THREE.TextureLoader().load(JC.img(k), t => t.userData.ar = t.image.width / t.image.height);
if (s) {
  U = { a: { value: null }, b: { value: null }, p: { value: .5 }, t: { value: 0 }, ar: { value: .75 }, ra: { value: .75 }, rb: { value: .75 } };
  s.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `precision highp float;varying vec2 v;uniform sampler2D a,b;uniform float p,t,ar,ra,rb;
    vec2 cover(vec2 u,float ia){vec2 s=ar>ia?vec2(1.,ia/ar):vec2(ar/ia,1.);return (u-.5)*s+.5;}
    float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);float h(0);return 0.;}
    void main(){float w=sin(v.y*11.+t*2.)*.012+sin(v.y*27.-t*3.1)*.006+sin(v.y*4.+t)*.014;
    float d=v.x-(p+w*smoothstep(0.,.08,p)*smoothstep(1.,.92,p));float near=exp(-abs(d)*22.);
    vec2 off=vec2(near*sin(v.y*40.+t*4.)*.012,0.);
    vec3 before=texture2D(a,cover(v+off,ra)).rgb,after=texture2D(b,cover(v-off,rb)).rgb;
    vec3 c=mix(before,after,smoothstep(-.002,.002,d));
    c=mix(c,vec3(1.,.32,.27),smoothstep(.009,.004,abs(d)));gl_FragColor=vec4(c,1.);}` })));
  const m = s.scene.children[0].material; m.fragmentShader = m.fragmentShader.replace(/float n\(vec2 x\).*\n/, '\n');
  s.frame = t => { pos += (target - pos) * .14; if (!touched && !ctx.reduced) target = .5 + Math.sin(t * .9) * .28;
    U.t.value = t; U.p.value = pos; U.ar.value = s.w / s.h; U.ra.value = U.a.value?.userData.ar || .75; U.rb.value = U.b.value?.userData.ar || .75; knob.style.left = pos * 100 + '%'; };
} else {
  stage.querySelector('.gl').innerHTML = '<img alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><img alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">';
}
const flat = () => { if (s) return; const [b, a] = stage.querySelectorAll('.gl img'); a.style.clipPath = `inset(0 0 0 ${target * 100}%)`; knob.style.left = target * 100 + '%'; };
function pick(i) {
  cur = i; const [b, a, title, line] = PAIRS[i];
  if (s) { U.a.value = load(b); U.b.value = load(a); } else { const im = stage.querySelectorAll('.gl img'); im[0].src = JC.img(b); im[1].src = JC.img(a); flat(); }
  list.forEach((x, k) => x.setAttribute('aria-current', k === i)); ctx.$('.cap p').textContent = line;
  pos = 1; target = .5; touched = false;
  gsap.fromTo(stage, { scale: .96, rotate: i % 2 ? 1.2 : -1.2 }, { scale: 1, rotate: 0, duration: .8, ease: 'elastic.out(1,.6)' });
}
const set = x => { const r = stage.getBoundingClientRect(); target = Math.max(0, Math.min(1, (x - r.left) / r.width)); touched = true; range.value = target * 100; flat(); };
let down = false;
ctx.on(stage, 'pointerdown', e => { down = true; set(e.clientX); });
ctx.on(window, 'pointermove', e => down && set(e.clientX));
ctx.on(window, 'pointerup', () => down = false); ctx.on(window, 'pointercancel', () => down = false);
ctx.on(range, 'input', () => { target = range.value / 100; touched = true; flat(); });
list.forEach((b, i) => ctx.on(b, 'click', () => pick(i)));
ctx.on(ctx.$('.go'), 'click', () => JC.book({ service: PAIRS[cur][4], notes: `Like your "${PAIRS[cur][2]}" before and after` }));
pick(0);
gsap.from('.m3 h1, .m3 .sub, .m3 .list', { y: 40, opacity: 0, stagger: .07, duration: .8 });
if (!ctx.reduced) gsap.utils.toArray('.wall img').forEach(i => gsap.from(i, { opacity: 0, y: 60, duration: .8, scrollTrigger: { trigger: i, start: 'top 95%' } }));
}});
