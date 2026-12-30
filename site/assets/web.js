/* Website router and pages. Uses the booking funnel, receptionist and 3D builds from core.js, rig.js and mocks/. */
(() => {
'use strict';
const { BIZ, img, esc, ICON } = JC, JOBS = window.JOBS;
const app = document.getElementById('app'), bar = document.getElementById('bar'), dock = document.getElementById('dock');
const TEL = 'tel:+19122282893';
const byId = id => JOBS.find(j => j.id === id);
const NAV = [['work','Our work'],['services','Services'],['design','Design yours'],['process','How it works'],['quote','Contact']];

bar.innerHTML = `<a class="brand" href="#home" aria-label="JC Remodeling home"><img src="assets/img/logo-white.png" alt="JC Remodeling Home LLC"></a>
 <span class="where">Free estimates in Savannah, GA</span>
 <nav id="menu" aria-label="Main">${NAV.map(([k, n]) => `<a href="#${k}" data-k="${k}">${n}</a>`).join('')}</nav>
 <button class="btn" data-book>Free estimate</button>
 <button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>`;
dock.className = 'jc-dock';
dock.innerHTML = `<a class="call" href="${TEL}" aria-label="Call ${BIZ.phone}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.400.600 3.600.600.600 0 1 .400 1 1V20c0 .600-.400 1-1 1A17 17 0 0 1 3 4c0-.600.400-1 1-1h3.500c.600 0 1 .400 1 1 0 1.200.200 2.400.600 3.600.100.400 0 .800-.200 1.100Z"/></svg><span>${BIZ.phone}</span></a><button class="wa" data-book aria-label="Book on WhatsApp">${ICON.wa}<span>WhatsApp</span></button><button class="ai" data-chat aria-label="Open AI receptionist">${ICON.ai}<span>Ask us</span></button>`;
const burger = bar.querySelector('.burger');
const menu = open => { bar.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => menu(!bar.classList.contains('open')));
bar.querySelector('nav').addEventListener('click', () => menu(false));

const media = (j, big) => j.video
  ? `<video src="assets/vid/${j.video}.mp4" poster="${img('v_' + j.video)}" muted loop playsinline preload="none" ${big ? 'controls' : 'tabindex="-1"'} aria-label="${esc(j.title)}" data-auto></video>`
  : `<img src="${img(j.still)}" alt="${esc(j.title)}" loading="lazy">`;
const tag = j => j.video ? (j.film ? 'Photo film' : 'Job video') : 'Job photo';
const jobCard = j => `<a class="jc" href="#job-${j.id}" data-s="${esc(j.service)}"><div class="m-box">${media(j)}<span>${tag(j)}</span></div><h3>${j.title}</h3><p>${j.card}</p></a>`;
const contact = JC.contact({ bg:'#B3141F', accent:'#fff', onAccent:'#8E0F18', title:'Tell us about your space.' });
const head = (title, text) => `<header class="phead"><h1>${title}</h1><p>${text}</p></header>`;
const nowOn = () => `<section class="now"><div><h2>On the job right now</h2><p>A Savannah house under renovation. Follow along on Instagram for the after.</p><a class="btn ghost" href="https://www.instagram.com/jcremodelingh/" target="_blank" rel="noopener">Follow on Instagram</a></div><div class="m-box"><video src="assets/vid/now.mp4" poster="${img('v_now')}" muted loop playsinline preload="none" controls data-auto aria-label="Work in progress video"></video></div></section>`;
const STEPS = [['Tell us','Call, send a WhatsApp or ask the receptionist. Say what you want changed and when.'],['We look','We visit for a free estimate, measure and listen.'],['We agree','You get the scope and price to approve before any work starts.'],['We build','Our crew does the work and keeps you posted as it goes.'],['You walk it','We go through the finished job with you.']];
const steps = () => `<ol class="steps">${STEPS.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>`;
const FAQ = [['Is the estimate free?','Yes. The estimate visit is free.'],['What areas do you cover?','We are based in Savannah, Georgia. Send your ZIP code and we will confirm we can reach you.'],['Do you take on commercial spaces?','Yes, including offices. See the dental office repaint in our work.'],['How long will my job take?','It depends on the size and the finishes. As one example, 780 sq ft of new floor and 14 stairs was wrapped in under a week. We give you a timeline for your job with the estimate.'],['When are you open?',`${BIZ.hours}.`]];
const faq = () => `<section class="faq"><h2>Questions people ask</h2>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`;
const SERVICES = [
 ['Porch and room additions','Porch or room addition','p_room','Framing, roof, windows and doors, electrical, siding, flooring and finishes.','porch'],
 ['Bathrooms','Bathroom','blue2','Tub to shower, wall and floor tile, vanities, fixtures and lighting.','blue-shower'],
 ['Kitchens','Kitchen','kit1','Backsplash tile, counters, cabinets and finishing.','kitchen'],
 ['Floors and stairs','Flooring','dark1','Vinyl plank and hardwood, stair treads, carpet and trim.','floors-stairs'],
 ['Painting','Painting','living','Interior and exterior, homes and offices.','commercial-paint'],
 ['Carpentry and drywall','Carpentry','fire','Built-ins, feature walls, trim and drywall repair.','fireplace'],
];

/* ---------- 3D builds reused from the mockups ---------- */
function build(ctx, el, n, job) {
  const child = JC.makeCtx(el); child.lenis = ctx.lenis; child.photos = job && n !== 2 ? job.photos : null; child.words = job?.words;
  el.className = `m m${n} embed`;
  JC.mocks[n - 1].mount(child);
  if (job?.tile) child.$(`[data-sw="tile"][data-i="${job.tile}"]`)?.click();
  ctx.cleanup(() => { child.lenis = null; child.destroy(); });
  return child;
}

/* ---------- pages ---------- */
const PAGES = {
  home(ctx) {
    ctx.root.innerHTML = `<div id="hero"></div>
    <section class="pitch"><h2>Home remodeling in Savannah, Georgia.</h2><p>Porch additions, bathrooms, kitchens, floors, paint and carpentry. Watch our jobs, scroll through how they go together, then ask for your free estimate.</p><div class="row"><button class="btn" data-book>Get my free estimate</button><a class="btn ghost" href="#work">See our work</a></div></section>
    <section class="strip"><h2>Real jobs, on video</h2><div class="scroller">${JOBS.filter(j => j.video && !j.film).map(jobCard).join('')}</div></section>
    <section class="builds"><h2>Scroll through a build</h2><p>Every job page has a 3D walk through its steps. Start with one.</p><div class="tiles">${['porch','blue-shower','floors-stairs','kitchen'].map(byId).map(j => `<a href="#job-${j.id}" style="background-image:url(${img(j.photos[j.id === 'porch' ? 1 : 0])})"><b>${j.title}</b></a>`).join('')}<a class="alt" href="#design"><b>Or build your own room</b></a></div></section>
    ${nowOn()}
    <section class="how"><h2>How it goes</h2>${steps()}</section>${faq()}${contact}`;
    const hero = ctx.$('#hero'), child = build(ctx, hero, 1);
    /* links from the showcase to the job pages */
    const SEE = ['porch','blue-shower','kitchen','dark-floors',null,'fireplace'];
    child.$$('.pc').forEach((c, i) => { if (SEE[i]) { const t = c.querySelector('h3'); t.innerHTML = `<a href="#job-${SEE[i]}">${t.textContent}: see the job</a>`; } });
    const see = JC.h('a', { class:'see' }, 'See this job'); child.$('.hero').appendChild(see);
    const sync = () => { const i = child.$$('.dots [data-i]').findIndex(b => b.getAttribute('aria-current') === 'true'); see.href = SEE[i] ? `#job-${SEE[i]}` : '#work'; };
    const mo = new MutationObserver(sync); mo.observe(child.$('.dots'), { subtree:true, attributes:true }); sync(); ctx.cleanup(() => mo.disconnect());
  },
  work(ctx) {
    const kinds = ['All', ...new Set(JOBS.map(j => j.service))];
    ctx.root.innerHTML = `${head('Our work','Jobs by our crew, with video where we have it. Open any one to scroll through how it comes together.')}
    <div class="filters" role="group" aria-label="Filter by service">${kinds.map((k, i) => `<button class="chip" aria-pressed="${!i}" data-f="${esc(k)}">${k === 'Something else' ? 'Layout changes' : k}</button>`).join('')}</div>
    <div class="jobs">${JOBS.map(jobCard).join('')}</div>${nowOn()}${contact}`;
    ctx.on(ctx.$('.filters'), 'click', e => { const b = e.target.closest('button'); if (!b) return;
      ctx.$$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
      ctx.$$('.jobs .jc').forEach(c => c.hidden = b.dataset.f !== 'All' && c.dataset.s !== b.dataset.f); });
  },
  job(ctx, id) {
    const j = byId(id), next = JOBS[(JOBS.indexOf(j) + 1) % JOBS.length];
    ctx.root.innerHTML = `<section class="jhero"><div class="txt"><a class="back" href="#work">All our work</a><h1>${j.title}</h1><p>${j.summary}</p>
      <dl>${j.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <div class="row"><button class="btn" data-book="${j.service}" data-notes="Like your ${esc(j.title)} job">Quote one like this</button><button class="btn ghost" data-to=".bwrap">Scroll the build</button></div></div>
      <figure class="m-box ${j.film ? 'film' : ''} ${j.video ? '' : 'still'}">${media(j, true)}<figcaption>${j.video ? (j.film ? 'Photo film made from our job photos' : 'Filmed on this job') : 'Photo from our work'}</figcaption></figure></section>
    <section class="bintro"><h2>How a job like this goes together</h2><p>Scroll to build it. The 3D is an illustration of the steps, not a model of this house.</p></section>
    <div class="bwrap"><div id="build"></div></div>
    ${j.photos.length > 1 ? `<section class="shots"><h2>Photos from the job</h2><div>${j.photos.map(k => `<img src="${img(k)}" alt="${esc(j.title)}" loading="lazy">`).join('')}</div></section>` : ''}
    <section class="scope"><h2>What went in</h2><ul>${j.scope.map(s => `<li>${s}</li>`).join('')}</ul><a class="next" href="#job-${next.id}"><span>Next job</span><b>${next.title}</b></a></section>${contact}`;
    build(ctx, ctx.$('#build'), j.build, j);
  },
  services(ctx) {
    ctx.root.innerHTML = `${head('Services','Pick the one closest to your project. Mixed jobs are welcome.')}
    <div class="svc">${SERVICES.map(([n, s, p, t, job]) => `<article><img src="${img(p)}" alt="${n}" loading="lazy"><div><h2>${n}</h2><p>${t}</p><div class="row"><button class="btn" data-book="${s}">Get an estimate</button><a class="btn ghost" href="#job-${job}">See a job</a></div></div></article>`).join('')}</div>${faq()}${contact}`;
  },
  design(ctx, which) {
    const shower = which === 'shower';
    ctx.root.innerHTML = `${head('Design yours','Try ideas in 3D, then send what you made so the estimate starts from your design.')}
    <div class="filters"><a class="chip" href="#design" aria-pressed="${!shower}">Build a room addition</a><a class="chip" href="#design-shower" aria-pressed="${shower}">Design a shower</a></div>
    <div class="bwrap"><div id="build"></div></div>${contact}`;
    build(ctx, ctx.$('#build'), shower ? 6 : 20);
  },
  process(ctx) {
    ctx.root.innerHTML = `${head('How it works','From your first message to the final walk through.')}<section class="how">${steps()}<div class="row"><button class="btn" data-book>Start with a free estimate</button></div></section>${nowOn()}${faq()}${contact}`;
  },
  quote(ctx) {
    ctx.root.innerHTML = `${head('Get your free estimate','Fill this in and it opens WhatsApp with your request written for you.')}
    <section class="askpg"><form id="qf" novalidate>
      <label>Your name<input name="name" autocomplete="name" required></label>
      <label>Phone<input name="phone" type="tel" autocomplete="tel" required></label>
      <label>ZIP code or neighborhood<input name="zip" autocomplete="postal-code"></label>
      <label>Project<select name="service">${BIZ.services.map(s => `<option>${s}</option>`).join('')}</select></label>
      <label class="wide">What would you like done?<textarea name="notes" rows="4"></textarea></label>
      <p class="err" role="alert"></p>
      <button class="btn" type="submit">Prepare my WhatsApp message</button>
      <div class="ready" hidden><div class="preview"></div><a class="btn go" target="_blank" rel="noopener">Open WhatsApp</a><p class="fine">Nothing is sent until you press send in WhatsApp. Your visit is booked once our team confirms it.</p></div>
    </form>
    <aside><h2>Rather talk?</h2><p class="num"><a href="${TEL}">${BIZ.phone}</a></p><p>Call or text, ${BIZ.hours}.</p><button class="btn ghost" data-chat>Ask our AI receptionist</button><p><a href="https://www.instagram.com/jcremodelingh/" target="_blank" rel="noopener">Instagram @jcremodelingh</a></p></aside></section>${faq()}`;
    ctx.on(ctx.$('#qf'), 'submit', e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(e.target)), err = ctx.$('.err');
      err.textContent = !d.name.trim() ? 'Please add your name.' : d.phone.replace(/\D/g, '').length < 10 ? 'Please add a phone number with area code.' : '';
      if (err.textContent) return;
      const msg = [`Hi JC Remodeling! I'd like a free estimate.`, '', `Project: ${d.service}`, d.notes && `Details: ${d.notes}`, d.zip && `Area: ${d.zip}`, `Name: ${d.name}`, `Phone: ${d.phone}`].filter(x => typeof x === 'string').join('\n');
      ctx.$('.preview').textContent = msg; ctx.$('.ready .go').href = `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(msg)}`; ctx.$('.ready').hidden = false;
      ctx.$('.ready').scrollIntoView({ block:'nearest', behavior: ctx.reduced ? 'auto' : 'smooth' });
    });
  },
};

/* ---------- router ---------- */
let current = null;
function route() {
  let hash = location.hash.slice(1) || 'home', page = hash, arg;
  if (hash.startsWith('job-')) { page = 'job'; arg = hash.slice(4); if (!byId(arg)) page = 'work'; }
  else if (hash === 'design-shower') { page = 'design'; arg = 'shower'; }
  else if (!PAGES[page]) { if (current) return; page = 'home'; }
  JC.closeSheets(); menu(false);
  if (JC.ctx) { JC.gsap.revert(); JC.ctx.destroy(); }
  ScrollTrigger.getAll().forEach(s => s.kill());
  app.innerHTML = ''; scrollTo(0, 0);
  const holder = JC.h('main', { class:`pg pg-${page}` }); app.appendChild(holder);
  const ctx = JC.ctx = JC.makeCtx(holder); current = page;
  ctx.smooth();
  document.body.dataset.page = page;
  JC.gsap = gsap.context(() => {}, holder);
  JC.gsap.add(() => PAGES[page](ctx, arg));
  /* videos play only while on screen */
  if (!ctx.reduced) {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold:.35 });
    ctx.$$('video[data-auto]').forEach(v => io.observe(v)); ctx.cleanup(() => io.disconnect());
  }
  /* the header steps aside while a 3D build has the screen */
  const zone = ctx.$('.bwrap') || null;
  const onScroll = () => { const r = zone?.getBoundingClientRect(); bar.classList.toggle('away', !!r && r.top < 40 && r.bottom > innerHeight * .7); bar.classList.toggle('solid', page !== 'home' || scrollY > 40); };
  ctx.on(window, 'scroll', onScroll, { passive:true }); onScroll();
  bar.querySelectorAll('nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.k === page || (page === 'job' && a.dataset.k === 'work')));
  const j = page === 'job' && byId(arg), name = j ? j.title : NAV.find(n => n[0] === page)?.[1];
  document.title = name ? `${name} | JC Remodeling, Savannah GA` : 'JC Remodeling | Home remodeling in Savannah, GA';
  requestAnimationFrame(() => ScrollTrigger.refresh());
}
addEventListener('hashchange', route);
route();
})();
