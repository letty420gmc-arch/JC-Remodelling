/* 20. You Build It: the visitor stacks the addition, picks the colors and sends the design. */
JC.mock(20, { title:'You Build It', blurb:'Tap to build your own room addition, then send us the design.', color:'#0b4fbf', cover:'porch_ext', mount(ctx) {
const SIDE = [['White siding','#f1efe8'],['Coastal blue','#5b8fb9'],['Sage','#8ba888'],['Charcoal','#4a4f58']];
const ROOF = [['Black roof','#2b2e35'],['Brick red','#8f2f25'],['Slate blue','#37506e']];
const STEPS = ['Pour the slab','Raise the frame','Add the roof','Hang the siding','Set windows and door','Move in'];
let siding, roofMat, step = 0;
const pick = { side:0, roof:0 };
const rig = JC.build(ctx, {
  manual:true, service:'Porch or room addition', alt:'3D model of the room you are building. Drag to turn it.', title:'You build it.', darkLogo:true, cta:'Free estimate',
  css:`.m20 .view{background:linear-gradient(#8fd0ff,#e2f4ff 70%);color:#072b66;min-height:640px}
  .m20 nav.top img{background:#fff;border-radius:12px;padding:4px 8px;box-sizing:content-box;height:28px}
  .m20 .stage{background:#fff;border-radius:22px;padding:14px;bottom:calc(84px + var(--sb))}
  .m20 .go{position:absolute;z-index:4;left:50%;translate:-50% 0;bottom:calc(84px + var(--sb));white-space:nowrap;--accent:#d32f2f;min-height:58px;font-size:18px;box-shadow:0 14px 30px rgba(211,47,47,.4)}
  .m20 .tools{top:calc(84px + var(--st));bottom:auto;flex-direction:column;align-items:flex-end;gap:16px}.m20 .tools div{display:flex;gap:10px}
  .m20 .contact{background:#0b4fbf}
  @media(max-width:1100px) and (min-width:821px){.m20 .go{left:auto;right:16px;translate:none;bottom:calc(84px + var(--sb))}}
  @media(max-width:820px){.m20 .stage{bottom:calc(142px + var(--sb))}.m20 .go{bottom:calc(72px + var(--sb));min-height:54px}.m20 .tools{top:calc(128px + var(--st));gap:10px}.m20 .tools div{flex-direction:column;gap:8px}.m20 .tools{flex-direction:row}}`,
  shift:[[.08,-.03],[0,.04]], maxFar:1.8,
  stages:[[0,'Start with the patio','Tap the red button to build your room, one step at a time.','p_patio'],[.16,'Slab','A level, solid base.','p_patio'],[.33,'Frame','Walls up and tied into the house.','p_frame'],[.5,'Roof','Rafters, decking and shingles.','p_wrap'],[.66,'Siding','Pick a siding color with the dots.','p_sided'],[.83,'Windows and door','Light in, weather out.','p_inside'],[1,'Your new room','Send this design and we will quote it.','p_room']],
  cams:[[0,[10,7,13],[0,1.6,0]],[.5,[7,6,13],[0,2,0]],[1,[-6,5,13],[0,2,0]]],
  over:`<button class="btn go">${STEPS[0]}</button>`,
  tools:`<div>${JC.swatches(SIDE.map(s => [s[0], s[1]]),'side')}</div><div>${JC.swatches(ROOF.map(s => [s[0], s[1]]),'roof')}</div>`,
  build(A) {
    const { box, cyl, M, mesh, tex } = A;
    siding = M(SIDE[0][1]); roofMat = M(ROOF[0][1]);
    const wood = M('#d9a866'), white = M('#ffffff'), glass = M('#6fb6ee', { metalness:.5, roughness:.1 }), brick = M('#c96f55');
    box(40, .2, 40, M('#7cae5d'), 0, -.3, 0, { cast:false });
    box(11, 4.4, .5, brick, 0, 2.2, -3.2); box(11.6, .3, 2, M('#33373f'), 0, 4.55, -3.6);
    box(6.6, .1, 4.6, M('#cbc6bb'), 0, -.15, -.6);
    box(6.4, .3, 4.4, M('#ffffff', { map:tex('t_oak', 3, 2), roughness:.45 }), 0, .1, -.6, { in:[.02, .15], from:'drop' });
    let n = 0; const stud = (x, z) => { const a = .18 + (n++) * .006; box(.14, 2.9, .14, wood, x, 1.7, z, { in:[a, a + .05] }); };
    for (let x = -3.1; x <= 3.11; x += .775) stud(x, 1.5);
    for (let z = -2.6; z < 1.4; z += .8) { stud(-3.1, z); stud(3.1, z); }
    box(6.4, .16, .2, wood, 0, 3.2, 1.5, { in:[.28, .32], from:'drop' }); for (const x of [-3.1, 3.1]) box(.2, .16, 4.4, wood, x, 3.2, -.6, { in:[.29, .33] });
    const rise = 1.3, half = 3.6, len = Math.hypot(half, rise), ang = Math.atan2(rise, half);
    for (let k = 0; k < 6; k++) for (const d of [-1, 1]) box(len, .14, .1, wood, d * half / 2, 3.28 + rise / 2, -2.5 + k * .8, { rot:[0, 0, -d * ang], in:[.35 + k * .008, .39 + k * .008] });
    for (const d of [-1, 1]) box(len + .15, .1, 4.9, roofMat, d * half / 2, 3.45 + rise / 2, -.55, { rot:[0, 0, -d * ang], in:[.42, .49] });
    for (let k = 0; k < 12; k++) {
      const y = .38 + k * .238, a = .52 + k * .01, rows = y > 1 && y < 2.55 ? [[-2.85, .7], [0, .6], [2.85, .7]] : y >= 2.55 ? [[0, 6.4]] : [[-1.9, 2.6], [1.9, 2.6]];
      rows.forEach(([x, w]) => box(w, .22, .07, siding, x, y, 1.6, { in:[a, a + .035], from:'left' }));
      for (const d of [-1, 1]) box(.07, .22, 4.3, siding, d * 3.2, y, -.6, { in:[a, a + .035], from:d < 0 ? 'left' : 'right' });
    }
    const sh = new THREE.Shape([new THREE.Vector2(-3.2, 0), new THREE.Vector2(3.2, 0), new THREE.Vector2(0, rise - .12)]);
    mesh(new THREE.ExtrudeGeometry(sh, { depth:.07, bevelEnabled:false }), siding, 0, 3.22, 1.56, { in:[.64, .68], from:'pop' });
    for (const x of [-1.4, 1.4]) { const a = x < 0 ? .7 : .73; box(1.9, 1.8, .1, white, x * 1.35, 1.78, 1.6, { in:[a, a + .06], from:'front' }); box(1.65, 1.55, .14, glass, x * 1.35, 1.78, 1.6, { in:[a + .01, a + .07], from:'front' }); box(.08, 1.55, .18, white, x * 1.35, 1.78, 1.6, { in:[a + .02, a + .08], from:'front' }); }
    box(1.3, 2.5, .14, M('#d32f2f'), 0, 1.5, 1.6, { in:[.76, .82], from:'front' }); cyl(.06, .06, .08, M('#d9aa45', { metalness:.8 }), .4, 1.45, 1.71, { in:[.8, .83], from:'pop', rot:[Math.PI / 2, 0, 0] });
    for (const x of [-3.9, 3.9]) { cyl(.45, .35, .7, white, x, .2, 2.2, { in:[.86, .92], from:'pop' }); mesh(new THREE.IcosahedronGeometry(.6, 1), M('#2f7d46', { flatShading:true }), x, 1, 2.2, { in:[.89, .95], from:'pop' }); }
    box(1.6, .12, 1.4, M('#9aa3ad'), 0, -.1, 2.4, { in:[.9, .95], from:'front' });
    A.lamp = new THREE.PointLight('#ffc36b', 0, 10, 1.3); A.lamp.position.set(0, 2.4, 0); A.world.add(A.lamp);
  },
  onFrame(A, p) { A.lamp.intensity = p > .9 ? (p - .9) * 260 : 0; },
  after:'',
  contact: JC.contact({ bg:'#0b4fbf', accent:'#fff', onAccent:'#072b66', title:'Want it built for real?' }),
});
const go = ctx.$('.go');
const design = () => `Room addition designed on the website: ${SIDE[pick.side][0].toLowerCase()}, ${ROOF[pick.roof][0].toLowerCase()}.`;
const label = () => { go.textContent = step < STEPS.length ? STEPS[step] : 'Send my design'; };
ctx.on(go, 'click', e => {
  if (step >= STEPS.length) { JC.book({ service:'Porch or room addition', notes:design() }); return; }
  step++; rig.go(step === STEPS.length ? 1 : [0, .16, .33, .5, .66, .83][step]); label();
  ctx.$('.ttl').style.display = 'none';
});
JC.onSwatch(ctx, (i, g) => { pick[g] = i; (g === 'side' ? siding : roofMat)?.color.set((g === 'side' ? SIDE : ROOF)[i][1]); });
}});
