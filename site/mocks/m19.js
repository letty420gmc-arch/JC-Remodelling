/* 19. Room to Room: one long camera move; each room turns from bare to finished as you arrive. */
JC.mock(19, { title:'Room to Room', blurb:'One long camera move. Every room finishes itself as you arrive.', color:'#4c1d95', cover:'vanity1', mount(ctx) {
const ROOMS = [['Bathroom','Bathroom'],['Kitchen','Kitchen'],['Living room','Carpentry'],['Sunroom','Porch or room addition']];
JC.build(ctx, {
  service:'Something else', alt:'3D illustration of four rooms side by side being finished.', title:'Walk the whole job.', cta:'Plan my home',
  css:`.m19 .view{background:linear-gradient(#2a1065,#7c3a8f 55%,#f08a4b);color:#fff;--hot:#ffd166}
  .m19 .stage{background:rgba(20,8,48,.82);border-radius:24px;padding:14px}
  .m19 nav.top .btn{--accent:#ffd166;--on-accent:#2a1065}
  .m19 .tools button{min-height:44px;padding:0 18px;border-radius:999px;background:#ffd166;color:#2a1065;font:700 14px var(--head)}
  .m19 .after,.m19 .contact{background:#2a1065;color:#fff}`,
  shift:[[.14,-.02],[0,.08]], maxFar:2.3, screens:720,
  stages:[[0,'The bathroom','Marble tile, a floating vanity and a lit mirror.','vanity1'],[.25,'The kitchen','Dark cabinets, granite and a tile backsplash.','kit3'],[.5,'The living room','Stone fireplace wall with built-ins.','fire'],[.76,'The sunroom','A new room full of windows.','sunroom']],
  cams:[[0,[-9,6,13],[-12,1.8,0]],[.12,[-12,5,12],[-12,1.8,0]],[.37,[-3,6,12],[-4,1.8,0]],[.62,[5,4.5,11.5],[4,1.8,0]],[.88,[13,6,12],[12,1.8,0]],[1,[2,14,34],[0,1,0]]],
  tools:`<button data-book="Bathroom">Price this room</button>`,
  onStage(ctx, i) { const b = ctx.$('.tools button'); if (b) b.dataset.book = ROOMS[i][1]; },
  build(A) {
    const { box, round, cyl, M, tex } = A;
    const white = M('#f6f4ef', { roughness:.4 }), bare = M('#b7ab98'), steel = M('#c9ced3', { metalness:.8, roughness:.3 }), dark = M('#2a1a14', { roughness:.45 }), wood = M('#a9672f'), gold = M('#d9aa45', { metalness:.85, roughness:.3 });
    const shell = (x, a, wallMat, floorMat) => {
      box(7.6, .3, 6, bare, x, -.15, 0); box(7.6, 4.4, .2, bare, x, 2.2, -3);
      box(7.5, .06, 5.9, floorMat, x, .03, 0, { in:[a, a + .05], from:'growX' }); box(7.5, 4.3, .06, wallMat, x, 2.2, -2.86, { in:[a + .02, a + .08], from:'growY' });
    };
    /* bathroom */
    let x = -12; shell(x, -1, M('#ffffff', { map:tex('t_marble', 3, 2), roughness:.2 }), M('#ffffff', { map:tex('t_marble', 3, 2), roughness:.3 }));
    round(2.8, .9, 1, .06, dark, x - 1.6, 1, -2.3, { in:[-1, -.5], from:'left' }); round(2.9, .14, 1.1, .04, white, x - 1.6, 1.52, -2.3, { in:[-1, -.5] });
    box(1.5, 1.9, .08, M('#ffffff', { emissive:'#cfe9ff', emissiveIntensity:.9 }), x - 1.6, 2.9, -2.8, { in:[-1, -.5], from:'pop' }); box(1.3, 1.7, .1, M('#7fa2b8', { metalness:.9, roughness:.08 }), x - 1.6, 2.9, -2.77, { in:[-1, -.5], from:'pop' });
    round(2.4, .9, 1.3, .42, white, x + 1.8, .5, -1.6, { in:[-1, -.5] }); cyl(.05, .05, 1.6, gold, x + 3, .85, -1.9, { in:[-1, -.5], from:'rise' });
    /* kitchen */
    x = -4; shell(x, .17, M('#f1ede4'), M('#ffffff', { map:tex('t_oak', 3, 2), roughness:.4 }));
    for (let i = 0; i < 6; i++) { box(1.12, 1.4, 1, dark, x - 3 + i * 1.17, .72, -2.3, { in:[.2 + i * .01, .25 + i * .01] }); if (i !== 2 && i !== 3) box(1.12, 1.3, .7, dark, x - 3 + i * 1.17, 3.35, -2.45, { in:[.24 + i * .01, .29 + i * .01] }); }
    box(7.1, .14, 1.15, M('#ffffff', { map:tex('t_granite', 4, 1), roughness:.2 }), x - .05, 1.5, -2.25, { in:[.28, .32], from:'right' });
    box(7.1, 1.1, .06, M('#ffffff', { map:tex('t_subway', 5, 1), roughness:.25 }), x - .05, 2.15, -2.8, { in:[.3, .35], from:'growX' });
    round(3, 1.3, 1.2, .07, dark, x, .68, .7, { in:[.31, .36], from:'rise' }); round(3.3, .14, 1.45, .05, white, x, 1.4, .7, { in:[.33, .38] });
    for (const d of [-.9, .9]) cyl(.14, .36, .34, M('#ffd27a', { emissive:'#ffb02e', emissiveIntensity:1 }), x + d, 3.2, .7, { in:[.34, .39] });
    /* living */
    x = 4; shell(x, .42, M('#d8d4cc'), M('#ffffff', { map:tex('t_dark', 3, 2), roughness:.4 }));
    box(2.8, 4.2, .4, M('#9a9a9e', { roughness:.95 }), x, 2.1, -2.6, { in:[.46, .52], from:'growY' });
    box(2.2, 1.25, .1, M('#0d0d0f', { roughness:.15 }), x, 2.8, -2.36, { in:[.52, .56], from:'pop' });
    box(2.2, .55, .08, M('#0d0d0f'), x, .95, -2.38, { in:[.53, .57], from:'growX' }); box(2, .14, .06, M('#000000', { emissive:'#ff6a1a', emissiveIntensity:2 }), x, .86, -2.31, { in:[.57, .6], from:'growX' });
    for (const d of [-1, 1]) { box(1.9, 1, .7, white, x + d * 2.55, .5, -2.5, { in:[.49, .55], from:d < 0 ? 'left' : 'right' }); [1.9, 2.8, 3.7].forEach((y, i) => { box(1.9, .1, .5, white, x + d * 2.55, y, -2.6, { in:[.53 + i * .012, .57 + i * .012], from:'front' }); box(.4, .45, .3, i % 2 ? wood : M('#1f6f78'), x + d * (2.3 + i * .2), y + .28, -2.6, { in:[.58 + i * .01, .62 + i * .01], from:'pop' }); }); }
    box(3.6, .03, 2.2, M('#8b2f3f'), x, .08, .5, { in:[.57, .62], from:'growX' }); box(1.8, .1, .9, wood, x, .55, .5, { in:[.59, .64] }); box(1.5, .45, .6, M('#2a1a14'), x, .3, .5, { in:[.58, .63], from:'rise' });
    for (let r = 0; r < 14; r++) for (let c = 0; c < 4; c++) box(.66, .26, .08, M(['#a8a7a3', '#8f9096', '#b9b7b2'][(r + c) % 3], { roughness:.95 }), x - 1.05 + c * .7 + (r % 2 ? .04 : -.04), .16 + r * .3, -2.38, { in:[.47 + r * .004, .5 + r * .004], from:'pop' });
    /* sunroom */
    x = 12; shell(x, .68, M('#f3efe6'), M('#ffffff', { map:tex('t_oak', 3, 2), roughness:.4 }));
    const sky = M('#a9dcff', { emissive:'#6bbcff', emissiveIntensity:.45 });
    for (let i = 0; i < 4; i++) { const wx = x - 2.7 + i * 1.8; box(1.5, 2.8, .06, sky, wx, 2.2, -2.8, { in:[.72 + i * .012, .77 + i * .012], from:'growY' }); for (const [w, h, dx, dy] of [[1.62, .1, 0, 1.42], [1.62, .1, 0, -1.42], [.1, 2.9, .78, 0], [.1, 2.9, -.78, 0], [1.5, .07, 0, 0]]) box(w, h, .1, white, wx + dx, 2.2 + dy, -2.74, { in:[.75 + i * .012, .8 + i * .012], from:'front' }); }
    cyl(1.3, 1.3, .12, wood, x, 1.2, .2, { in:[.8, .85] }); cyl(.14, .4, 1.15, wood, x, .6, .2, { in:[.79, .84], from:'rise' });
    for (const [dx, dz] of [[-1.7, 0], [1.7, 0], [0, 1.6]]) { round(.8, .14, .8, .05, dark, x + dx, .8, .2 + dz, { in:[.82, .88] }); box(.6, .75, .6, dark, x + dx, .38, .2 + dz, { in:[.81, .87], from:'rise' }); }
    cyl(.02, .02, 1.3, gold, x, 4.2, .2, { in:[.85, .9] }); cyl(.7, .45, .35, M('#fff2cf', { emissive:'#ffd27a', emissiveIntensity:1 }), x, 3.45, .2, { in:[.86, .91] });
    A.sun.shadow.camera.left = -20; A.sun.shadow.camera.right = 20; A.sun.shadow.camera.updateProjectionMatrix();
    box(60, .1, 30, M('#3c2a63'), 0, -.4, 0, { cast:false });
  },
  after:`<section class="after"><h2>Every room is a real kind of job for us.</h2>${['vanity1','kit3','fire','sunroom'].map(k => `<figure><img src="${JC.img(k)}" alt="Room by JC Remodeling" loading="lazy"></figure>`).join('')}<button class="btn" data-book="Something else" data-notes="Several rooms">Plan the whole house</button></section>`,
  contact: JC.contact({ bg:'#4c1d95', accent:'#ffd166', onAccent:'#2a1065', title:'Which room comes first?' }),
});
}});
