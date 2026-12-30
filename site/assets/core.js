/* Shared engine: router, lifecycle, smooth scroll, Three.js helpers, booking funnel, AI receptionist. */
(() => {
'use strict';
const BIZ = {
  name: 'JC Remodeling Home LLC', city: 'Savannah, Georgia',
  phone: '(912) 228-2893',
  whatsapp: '19122282893',            // CONFIRM: this must be the number registered on WhatsApp Business
  hours: 'Monday to Saturday, 8 AM to 6 PM',
  services: ['Porch or room addition', 'Bathroom', 'Kitchen', 'Flooring', 'Painting', 'Carpentry', 'Drywall', 'Something else'],
};
const img = k => `assets/img/${k}.webp`;
const PROJECTS = [
  { id:'porch', word:'PORCH', title:'Porch to Room', line:'An empty patio, now the best seat in the house.', service:'Porch or room addition', photo:'p_sided', thumb:'p_room', bg:'#b3132a', deep:'#4c040d', fg:'#ffe9e6', tex:'t_oak', photos:['p_patio','p_frame','p_wrap','p_inside','p_sided','p_room'], includes:['Framing','Roof','Windows and doors','Electrical','Flooring','Finishes'] },
  { id:'blue', word:'BLUE', title:'Blue Tile, Gold Fixtures', line:'A walk-in shower that looks like a boutique hotel.', service:'Bathroom', photo:'blue2', thumb:'blue1', bg:'#11609c', deep:'#072a4a', fg:'#e8f3ff', tex:'t_blue', photos:['blue1','blue2','blue3'], includes:['Zellige-style tile','Brass fixtures','Glass slider','Built-in bench','Patterned floor'] },
  { id:'kitchen', word:'MARBLE', title:'The Kitchen Detail', line:'Marble tile backsplash, clean grout lines, granite counters.', service:'Kitchen', photo:'kit1', thumb:'kit3', bg:'#a55f17', deep:'#4a2503', fg:'#fff1e2', tex:'t_granite', photos:['kit1','kit2','kit3'], includes:['Marble tile backsplash','Granite counters','Cabinet finishing','Lighting'] },
  { id:'dark', word:'FLOORS', title:'Dark Floors, Clean Lines', line:'Whole house flooring, stairs included.', service:'Flooring', photo:'dark1', thumb:'dark2', bg:'#35506e', deep:'#111c2b', fg:'#eef2f6', tex:'t_dark', photos:['dark1','dark2','dark3'], includes:['Plank flooring','Stair treads','White trim','Fresh wall paint'] },
  { id:'shower', word:'STONE', title:'Marble Walk-in', line:'Floor to ceiling veining and a rain head.', service:'Bathroom', photo:'marble2', thumb:'marble1', bg:'#1f7a62', deep:'#0b3a2e', fg:'#eefaf4', tex:'t_marble', photos:['marble1','marble2','vanity1'], includes:['Large format tile','Rain shower','Tiled niche','Backlit mirror'] },
  { id:'fire', word:'GLOW', title:'Fireplace Wall', line:'Stacked stone, built-ins and a linear flame.', service:'Carpentry', photo:'fire', thumb:'fire', bg:'#c24e12', deep:'#5c1f02', fg:'#fff0e6', tex:'t_stone', photos:['fire','living','sunroom'], includes:['Stone veneer','Custom built-ins','Electric fireplace','TV wiring'] },
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h = (tag, attrs = {}, html) => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ICON = {
  wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5L9.500 8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.900-.9 2.200s1 2.6 1.1 2.8c.1.2 1.9 2.9 4.6 4 1.7.700 2.400.8 3.200.7.5-.1 1.500-.6 1.7-1.2s.2-1.100.2-1.200c-.1-.1-.3-.2-.5-.3Z"/></svg>',
  ai:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm4 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm4 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm4 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/></svg>',
};

/* ---------- lifecycle: everything a mockup starts is stopped when you leave it ---------- */
function makeCtx(root) {
  const off = [], ticks = [];
  const ctx = {
    root, reduced, lenis: null,
    $: s => root.querySelector(s), $$: s => [...root.querySelectorAll(s)],
    on(t, ev, fn, o) { t.addEventListener(ev, fn, o); off.push(() => t.removeEventListener(ev, fn, o)); },
    tick(fn) { ticks.push(fn); },
    cleanup(fn) { off.push(fn); },
    smooth() {
      if (reduced || ctx.lenis) return ctx.lenis;
      const l = new Lenis({ lerp: .1 }); ctx.lenis = l;
      l.on('scroll', ScrollTrigger.update); ctx.tick(t => l.raf(t * 1000)); off.push(() => l.destroy());
      return l;
    },
    to(target) { const el = typeof target === 'string' ? ctx.$(target) : target; if (!el) return;
      ctx.lenis ? ctx.lenis.scrollTo(el, { duration: 1.4 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); },
    /* Three.js stage sized to its container; renders only while on screen */
    stage(el, { fov = 40, z = 10, shadows = false } = {}) {
      let renderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); }
      catch (e) { el.classList.add('no-gl'); return null; }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; }
      el.appendChild(renderer.domElement); Object.assign(renderer.domElement.style, { width:'100%', height:'100%' });
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(fov, 1, .1, 300); camera.position.z = z;
      const s = { renderer, scene, camera, visible: true, w: 1, h: 1, frame: null, resized: null };
      const size = () => { s.w = el.clientWidth || 1; s.h = el.clientHeight || 1; renderer.setSize(s.w, s.h, false); camera.aspect = s.w / s.h; camera.updateProjectionMatrix(); s.resized && s.resized(s.w, s.h); };
      const ro = new ResizeObserver(size); ro.observe(el);
      const io = new IntersectionObserver(([e]) => s.visible = e.isIntersecting); io.observe(el);
      size();
      ctx.tick((t, dt) => { if (!s.visible || document.hidden) return; s.frame && s.frame(t, dt); renderer.render(scene, camera); });
      off.push(() => { ro.disconnect(); io.disconnect(); scene.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => { m.map?.dispose(); m.dispose(); }); }); renderer.dispose(); renderer.forceContextLoss(); });
      return s;
    },
    tex(name, rx = 1, ry = 1) { const t = new THREE.TextureLoader().load(name.startsWith('t_') ? `assets/tex/${name}.webp` : img(name)); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; },
    destroy() { gsap.ticker.remove(loop); off.splice(0).reverse().forEach(f => f()); },
  };
  const loop = (t, ms) => ticks.forEach(f => f(t, Math.min(ms / 1000, .05)));
  gsap.ticker.add(loop);
  return ctx;
}

/* ---------- WhatsApp booking funnel ---------- */
let bookEl = null;
function book(preset = {}) {
  closeSheets();
  const data = { service: preset.service || '', size: '', notes: preset.notes || '', when: '', day: '', slot: '', name: '', zip: '' };
  const days = []; for (let d = new Date(), n = 0; n < 10;) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) { days.push(d.toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' })); n++; } }
  let step = data.service ? 1 : 0;
  const scrim = h('div', { class:'scrim' }), box = h('div', { class:'sheet book', role:'dialog', 'aria-modal':'true', 'aria-label':'Book a free estimate', 'data-lenis-prevent':'' });
  box.innerHTML = '<header><span class="av">JC</span><span><b>Free estimate</b><small>Sent to our team on WhatsApp</small></span><button aria-label="Close">×</button></header><div class="bar"><i></i></div><div class="body"></div><div class="nav"><button class="chip back">Back</button><button class="btn next">Continue</button></div>';
  const body = box.querySelector('.body'), next = box.querySelector('.next'), back = box.querySelector('.back');
  const chips = (key, list) => `<div class="chips">${list.map(v => `<button class="chip" data-k="${key}" data-v="${esc(v)}" aria-pressed="${data[key] === v}">${esc(v)}</button>`).join('')}</div>`;
  const message = () => [`Hi JC Remodeling! I'd like a free estimate.`, ``, `Project: ${data.service}`, data.size && `Size: ${data.size}`, data.notes && `Details: ${data.notes}`, data.when && `Timing: ${data.when}`, data.day && `Preferred visit: ${data.day}${data.slot ? ', ' + data.slot : ''}`, data.zip && `Area: ${data.zip}`, `Name: ${data.name}`].filter(x => x !== false && x !== '' || x === '').join('\n');
  const steps = [
    () => `<h3>What are we building?</h3>${chips('service', BIZ.services)}`,
    () => `<h3>Tell us about the space</h3><h4>Roughly how big?</h4>${chips('size', ['One small area','One room','Several rooms','Whole home','Not sure'])}<h4>Anything we should know?</h4><textarea data-f="notes" aria-label="Project details" placeholder="Tub to walk-in shower, new floors upstairs...">${esc(data.notes)}</textarea>`,
    () => `<h3>When suits you?</h3><h4>Start the work</h4>${chips('when', ['As soon as possible','In 1 to 3 months','Just planning'])}<h4>Day for the estimate visit</h4>${chips('day', days)}<h4>Time</h4>${chips('slot', ['Morning, 8 to 12','Afternoon, 12 to 3','Late day, 3 to 6'])}`,
    () => `<h3>Who should we ask for?</h3><h4>Your name</h4><input data-f="name" autocomplete="name" aria-label="Your name" value="${esc(data.name)}"><h4>ZIP code or neighborhood</h4><input data-f="zip" autocomplete="postal-code" aria-label="ZIP code or neighborhood" value="${esc(data.zip)}">`,
    () => `<h3>Ready to send</h3><div class="preview">${esc(message())}</div><p><a class="btn" style="background:#127a42;margin-top:16px;width:100%" target="_blank" rel="noopener" href="https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(message())}">${ICON.wa.replace('<svg','<svg width="20" height="20" fill="currentColor"')} Open WhatsApp</a></p><p><button class="chip copy" style="width:100%;margin-top:8px">Copy message</button></p><p class="fine">This is a request. Your visit is booked once our team confirms it. You can also call or text ${BIZ.phone}.</p>`,
  ];
  const valid = () => [data.service, true, true, data.name.trim(), true][step];
  const render = () => { body.innerHTML = steps[step](); body.scrollTop = 0; box.querySelector('.bar i').style.width = (step + 1) * 20 + '%'; back.style.visibility = step ? '' : 'hidden'; next.style.display = step === 4 ? 'none' : ''; next.disabled = !valid(); };
  box.addEventListener('click', e => {
    const c = e.target.closest('[data-k]');
    if (c) { data[c.dataset.k] = c.dataset.v; body.querySelectorAll(`[data-k="${c.dataset.k}"]`).forEach(b => b.setAttribute('aria-pressed', b === c)); next.disabled = !valid(); }
    if (e.target.closest('header button')) closeSheets();
    if (e.target.closest('.next') && valid()) { step++; render(); }
    if (e.target.closest('.back') && step) { step--; render(); }
    const copy = e.target.closest('.copy');
    if (copy) navigator.clipboard?.writeText(message()).then(() => copy.textContent = 'Copied', () => copy.textContent = 'Select the text above to copy it');
  });
  box.addEventListener('input', e => { if (e.target.dataset.f) { data[e.target.dataset.f] = e.target.value; next.disabled = !valid(); } });
  scrim.onclick = closeSheets;
  document.getElementById('layer').append(scrim, box); bookEl = [scrim, box]; render(); box.querySelector('header button').focus();
  JC.ctx?.lenis?.stop();
  gsap.from(box, { opacity: 0, yPercent: -44, duration: .5, ease: 'power3.out' });
}

/* ---------- AI receptionist ---------- */
let chatEl = null, sampleP = null;
const history = [];
const getSample = () => sampleP || (sampleP = window.claude?.use ? window.claude.use('sample').catch(() => null) : Promise.resolve(null));
const SYSTEM = `You are the AI receptionist on the website of ${BIZ.name}, a remodeling company in ${BIZ.city}. Hours: ${BIZ.hours}. Phone: ${BIZ.phone}.
Services: porch construction and room additions (from framing and roofing to electrical, windows, doors, flooring and finishes), bathrooms, kitchens, flooring (vinyl and hardwood), interior and exterior painting, custom carpentry, drywall repair. Commercial spaces too. Estimates are free.
Rules: reply in the visitor's language, in under 60 words, warm and plain. Never invent prices, timelines, licenses, insurance, warranties or availability; say the team confirms those at the free estimate. You cannot book anything yourself. When the visitor wants an estimate or visit, end your reply with the exact tag [BOOK] so the booking form opens.`;
const SCRIPT = [
  [/price|cost|how much|quote|estimate|precio|cu[aá]nto|cotiz/i, "Every home is different, so we don't quote blind. The estimate visit is free. I can set up your request now. [BOOK]"],
  [/book|schedul|appoint|visit|come out|cita|agendar/i, "Happy to. Tell us the project and your best day, and it goes to the team on WhatsApp. [BOOK]"],
  [/porch|deck|addition|sunroom|porche/i, "Porch builds are our specialty right now: framing, roof, windows, electrical, flooring and finishes, all one crew. Want a free visit? [BOOK]"],
  [/bath|shower|tub|ba[ñn]o|ducha/i, "Yes. Walk-in showers, tubs, tile, vanities and lighting. Our blue tile and brass shower is a favorite. Want a free estimate? [BOOK]"],
  [/kitchen|cabinet|counter|backsplash|cocina/i, "We remodel kitchens: cabinets, counters, tile backsplash and more. Shall I set up a free estimate? [BOOK]"],
  [/floor|vinyl|hardwood|piso/i, "We install vinyl and hardwood, stairs included. How many rooms are you thinking about?"],
  [/paint|drywall|carpentr|pintura/i, "Yes, we do painting, drywall repair and custom carpentry. Tell me a bit about the space."],
  [/hour|open|when are|horario/i, `We're open ${BIZ.hours}.`],
  [/where|area|serve|location|city|d[oó]nde/i, `We're based in ${BIZ.city}. Share your ZIP and the team will confirm we cover it.`],
  [/licen|insur|warrant|guarant/i, "Good question to ask. The team will confirm licensing, insurance and warranty details in writing with your estimate."],
  [/phone|call|number|tel[eé]fono/i, `You can call or text ${BIZ.phone}.`],
  [/^(hi|hey|hello|hola|good)/i, "Hi! What would you like to change at home?"],
];
const ES = [
  [/precio|cu[aá]nto|cuesta|cotiz|presupuesto|estimado/i, "Cada casa es distinta, por eso no cotizamos a ciegas. La visita de estimado es gratis. ¿Preparamos su solicitud? [BOOK]"],
  [/cita|agendar|visita/i, "Con gusto. Díganos el proyecto y el día que le conviene, y se lo enviamos al equipo por WhatsApp. [BOOK]"],
  [/ba[ñn]o|ducha|regadera/i, "Sí. Duchas, tinas, azulejo, muebles de baño e iluminación. ¿Quiere un estimado gratis? [BOOK]"],
  [/porche|cuarto|ampliaci/i, "Construimos porches y cuartos nuevos: estructura, techo, ventanas, electricidad, piso y acabados. [BOOK]"],
  [/cocina|gabinete/i, "Remodelamos cocinas: gabinetes, cubiertas y salpicadero. ¿Preparamos un estimado gratis? [BOOK]"],
  [/piso|pintura|pintar/i, "Sí, hacemos pisos, pintura, drywall y carpintería. ¿Cuántos cuartos son?"],
  [/horario|hora|abren/i, "Abrimos de lunes a sábado, de 8 AM a 6 PM."],
  [/hola|buen[oa]s/i, "¡Hola! ¿Qué le gustaría cambiar en su casa?"],
];
const spanish = q => /[¿¡ñ]|\b(hola|buen[oa]s|precio|cu[aá]nto|quiero|necesito|hacen|ba[ñn]o|cocina|piso|pintura|cita|horario|porche|presupuesto)\b/i.test(q);
const scripted = q => spanish(q) ? (ES.find(([r]) => r.test(q)) || [0, `Puedo ayudarle con servicios, horario y estimados gratis. Para lo demás, llame o escriba al ${BIZ.phone}.`])[1] : (SCRIPT.find(([r]) => r.test(q)) || [0, `I can help with services, hours and booking a free estimate. For anything else, the team is at ${BIZ.phone}.`])[1];
function chat() {
  if (chatEl) return closeSheets();
  closeSheets();
  const box = h('div', { class:'sheet chat', role:'dialog', 'aria-label':'AI receptionist', 'data-lenis-prevent':'' });
  box.innerHTML = `<header><span class="av">JC</span><span><b>JC front desk</b><small>AI receptionist, replies right away</small></span><button aria-label="Close">×</button></header><div class="log" aria-live="polite"></div><div class="quick">${['Get a free estimate','Do you build porches?','What are your hours?','Bathroom ideas'].map(q => `<button class="chip">${q}</button>`).join('')}</div><form class="say"><input aria-label="Message" placeholder="Ask about your project" autocomplete="off"><button>Send</button></form>`;
  const log = box.querySelector('.log'), input = box.querySelector('input');
  const add = (cls, text) => { const m = h('div', { class:'msg ' + cls }); m.textContent = text; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; };
  add('bot', "Hi, I'm the AI receptionist for JC Remodeling. What would you like to change at home?");
  history.forEach(m => add(m.role === 'user' ? 'me' : 'bot', m.content.replace('[BOOK]', '')));
  let busy = false;
  const send = async q => {
    if (!q.trim() || busy) return; busy = true; add('me', q); input.value = '';
    history.push({ role:'user', content:q });
    const out = add('bot', 'Typing...'); let reply = '';
    const sample = await getSample();
    if (sample) try {
      const turns = history.slice(-10); while (turns[0].role !== 'user') turns.shift();
      const msgs = turns.map((m, i) => i ? m : { role:'user', content:`${SYSTEM}\n\nVisitor: ${m.content}` });
      reply = (await sample(msgs, { modelTier:'default', cache:false, onText:({ text }) => out.textContent = text.replace('[BOOK]', '') })).text;
    } catch (e) { reply = ''; }
    if (!reply) reply = scripted(q);
    history.push({ role:'assistant', content:reply });
    out.textContent = reply.replace('[BOOK]', '').trim();
    if (reply.includes('[BOOK]')) { const b = h('button', { class:'btn' }, 'Open the booking form'); b.style.alignSelf = 'flex-start'; b.onclick = () => book({ service: guess(history) }); log.appendChild(b); }
    log.scrollTop = log.scrollHeight; busy = false;
  };
  box.querySelector('form').onsubmit = e => { e.preventDefault(); send(input.value); };
  box.querySelector('.quick').onclick = e => { const c = e.target.closest('.chip'); c && send(c.textContent); };
  box.querySelector('header button').onclick = closeSheets;
  document.getElementById('layer').append(box); chatEl = [box];
  gsap.from(box, { opacity: 0, y: 30, scale: .96, duration: .4, ease: 'back.out(1.6)' });
  if (matchMedia('(pointer:fine)').matches) input.focus();
}
const guess = hist => { const t = hist.filter(m => m.role === 'user').map(m => m.content).join(' ');
  return /porch|deck|addition|porche/i.test(t) ? 'Porch or room addition' : /bath|shower|ba[ñn]o/i.test(t) ? 'Bathroom' : /kitchen|cocina/i.test(t) ? 'Kitchen' : /floor|piso/i.test(t) ? 'Flooring' : ''; };
function closeSheets() { [...(bookEl || []), ...(chatEl || [])].forEach(e => e.remove()); if (bookEl) JC.ctx?.lenis?.start(); bookEl = chatEl = null; }
addEventListener('keydown', e => e.key === 'Escape' && closeSheets());

/* ---------- shared contact block ---------- */
const contact = ({ bg = '#1F2937', fg = '#fff', title = "Let's build the part you've been picturing.", accent = '#D32F2F', onAccent = '#fff' } = {}) =>
  `<section class="contact" id="contact" style="--c-bg:${bg};--c-fg:${fg};--accent:${accent};--on-accent:${onAccent}">
  <h2>${title}</h2><div class="row"><button class="btn" data-book>Book a free estimate</button><button class="btn ghost" data-chat>Ask our AI receptionist</button></div>
  <dl><div><dt>Call or text</dt><dd>${BIZ.phone}</dd></div><div><dt>Hours</dt><dd>Mon to Sat, 8 to 6</dd></div><div><dt>Where</dt><dd>${BIZ.city}</dd></div><div><dt>Instagram</dt><dd><a href="https://www.instagram.com/jcremodelingh/" target="_blank" rel="noopener">@jcremodelingh</a></dd></div></dl>
  <img class="logo" src="assets/img/${fg === '#fff' ? 'logo-white' : 'logo'}.png" alt="${BIZ.name}"></section>`;

/* ---------- router and gallery ---------- */
const MOCKS = [];
const app = () => document.getElementById('app');
function gallery(ctx) {
  ctx.root.innerHTML = `<main class="gal"><div class="top"><img src="assets/img/logo-white.png" alt="${BIZ.name}"><button class="btn" data-book>Book a free estimate</button></div>
  <h1>Twenty ways to show off <em>your work</em></h1><p class="lead">Open each one on your phone, tablet and computer. Every mockup has the AI receptionist and the WhatsApp booking built in. All photos and video are from JC Remodeling jobs.</p>
  ${[['New: 3D builds that move as you scroll', 10, MOCKS.length], ['The first ten', 0, 10]].map(([name, a, b]) => `<h2 class="group">${name}</h2><div class="grid">${MOCKS.slice(a, b).map((m, i) => `<a class="gcard" href="#m${a + i + 1}" style="--bg:${m.color}"><img src="${img(m.cover)}" alt="" loading="lazy"><div><h2><b>${a + i + 1}.</b> ${m.title}</h2><p>${m.blurb}</p></div></a>`).join('')}</div>`).join('')}
  <p class="notes">These are design mockups. Before launch, please confirm the WhatsApp number (${BIZ.phone}), the business email, and any license or insurance wording.</p></main>`;
  gsap.from(ctx.$$('.gcard'), { opacity: 0, y: 60, rotateX: -12, duration: .8, stagger: .06, ease: 'power3.out' });
  if (matchMedia('(pointer:fine)').matches && !reduced) ctx.$$('.gcard').forEach(c => {
    ctx.on(c, 'pointermove', e => { const r = c.getBoundingClientRect(); gsap.to(c, { rotateY: ((e.clientX - r.left) / r.width - .5) * 10, rotateX: -((e.clientY - r.top) / r.height - .5) * 10, duration: .3 }); });
    ctx.on(c, 'pointerleave', () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: .6 }));
  });
}
function route() {
  const n = +(location.hash.match(/^#m(\d+)$/) || [])[1];
  if (location.hash && !n && location.hash !== '#all' && app().firstChild) return;
  closeSheets();
  if (JC.ctx) { JC.gsap.revert(); JC.ctx.destroy(); }
  ScrollTrigger.getAll().forEach(s => s.kill());
  const root = app(); root.innerHTML = ''; scrollTo(0, 0);
  const m = MOCKS[n - 1], holder = h('div', { class: m ? `m m${n}` : 'home' }); root.appendChild(holder);
  const ctx = JC.ctx = makeCtx(holder);
  JC.gsap = gsap.context(() => {}, holder);
  JC.gsap.add(() => (m ? m.mount(ctx) : gallery(ctx)));
  if (m) {
    document.title = `${m.title} | JC Remodeling mockup ${n}`;
    holder.insertAdjacentHTML('beforeend', `<nav class="jc-back" aria-label="Mockups"><a href="#m${(n + MOCKS.length - 2) % MOCKS.length + 1}" aria-label="Previous mockup">‹</a><a href="#all">All ${MOCKS.length}</a><a href="#m${n % MOCKS.length + 1}" aria-label="Next mockup">›</a></nav>
    <div class="jc-dock"><button class="wa" data-book aria-label="Book on WhatsApp">${ICON.wa}<span>Book on WhatsApp</span></button><button class="ai" data-chat aria-label="Open AI receptionist">${ICON.ai}<span>Ask us</span></button></div>`);
  } else document.title = 'JC Remodeling website mockups';
  requestAnimationFrame(() => ScrollTrigger.refresh());
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-book]'); if (b) return book({ service: b.dataset.book, notes: b.dataset.notes });
  if (e.target.closest('[data-chat]')) return chat();
  const g = e.target.closest('[data-to]'); if (g) JC.ctx.to(g.dataset.to);
});
const JC = window.JC = { BIZ, PROJECTS, img, esc, h, book, chat, contact, makeCtx, closeSheets, ICON, mocks: MOCKS, mock: (n, def) => MOCKS[n - 1] = def, boot() { addEventListener('hashchange', route); route(); } };
})();
