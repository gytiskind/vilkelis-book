import { THREE, PIECES, piece, paper, Spring, halo, ss, mix, calm, texture } from '../../engine.js'; import { W, shot } from '../../world.js'; import * as S from '../../sound.js';
import { wait, until, say, MOUTH } from '../../director.js'; import { walk } from '../../stagecraft.js'; import { Pup } from '../../puppets.js';
import { stage } from '../../stage.js'; import * as mine from './data.js'; import { LINES } from './lines.js';

export const VID = [['pe-film', 'https://www.youtube.com/@smalsusisvilkelis', 'Perkūnas ir senieji dievai']];
const TAU = Math.PI * 2, film = () => window.__film;
const REEL = film() && new URLSearchParams(location.search).get('reel'), RR = REEL ? (await import('./reels.js')).REELS[REEL] : null;
if (REEL && !RR) throw new Error(`no reel ${REEL} in reels.js (bookfilm/lines.py --reels)`);
const ROWS = RR ? [...LINES, ...RR.rows] : LINES, L = Object.fromEntries(ROWS.map(l => [l.id, l]));
const QUIET = 'data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
const K = id => 'pe-' + id;
for (const l of ROWS) { mine.DUR[K(l.id)] ??= l.dur; if (l.mouth) MOUTH[K(l.id)] ??= l.mouth; if (!mine.AUDIO?.includes(K(l.id))) S.URLS[K(l.id)] ??= QUIET; }

const PUP = [-2.7, 4.3], RIDE0 = [-1.5, 4.3], RIDE = [...RIDE0], LAND = [-.85, -.6], OAK = [.7, -1.6], ROW = [-1.75, -.95, -.15, .65, 1.45], FIRE = [-.5, 0];
const SHOTS = {
  wide: [{ tx: 1.1, ty: 3.4, tz: -.5, el: .1, az: -.06, w: 17, h: 9.4 }, { tx: .6, ty: 4.4, tz: 0, el: .14, az: -.06, w: 9, h: 15 }],
  ears: [{ tx: PUP[0] + .6, ty: 1.05, tz: PUP[1], el: .09, az: -.12, w: 4.4, h: 2.45 }, { tx: PUP[0] + .4, ty: 1.3, tz: PUP[1], el: .1, az: -.12, w: 2.9, h: 4.4 }],
  road: [{ tx: .5, ty: 6.4, tz: 2, el: .07, az: 0, w: 15, h: 8.4 }, { tx: .3, ty: 6.8, tz: 2, el: .08, az: 0, w: 8.4, h: 13.6 }],
  grove: [{ tx: .5, ty: 6.3, tz: -.6, el: .07, az: -.03, w: 13, h: 14.4 }, { tx: .6, ty: 6.6, tz: -.6, el: .08, az: -.03, w: 10, h: 16 }],
  trunk: [{ tx: -.2, ty: 1.2, tz: -.4, el: .1, az: .06, w: 6.8, h: 3.8 }, { tx: -.1, ty: 1.8, tz: -.4, el: .12, az: .06, w: 5.4, h: 8.2 }],
  fire: [{ tx: FIRE[0] - .3, ty: 1.7, tz: FIRE[1] - .2, el: .08, az: .1, w: 7.7, h: 4.3 }, { tx: FIRE[0] - .3, ty: 2.0, tz: FIRE[1] - .2, el: .1, az: .1, w: 4.8, h: 7.4 }],
  end: [{ tx: .2, ty: 4.4, tz: .4, el: .12, az: 0, w: 19.5, h: 10.8 }, { tx: .2, ty: 4.9, tz: .6, el: .16, az: 0, w: 9.6, h: 15.5 }]
};
const UP = { 'pe-storm1': .467, 'pe-storm2': .351, 'pe-storm3': .38, 'pe-bank1': .293, 'pe-bank2': .235, 'pe-bank3': .177, 'pe-ride': .155 };
const Kc = { bg: new THREE.Color('#5a6379'), hemi: new THREE.Color('#8e9ab6'), flash: new THREE.Color('#e4eafc'), white: new THREE.Color('#eef2ff'), fire: new THREE.Color('#ff8f3a') }, KP = new THREE.Vector3();

const LV = new URLSearchParams(location.search).get('lv') || 'b', LIFE = film() && calm;
const TALLAT = [['h0', -3.3, -1.3], ['h1', 2.3, -1.7], ['wom1', .9, .55], ['loaf1', .45, .77], ['womL', .9, .55], ['zem', 1.0], ['boulder', 1.35, 1.3], ['fount', -2.6, .3], ['arcK', 2.9], ['arc', 3.3], ['pines2', -2.2, -1.4]];
const WOML = [3.4, .2, true], ARCK = [3.2, 1.6, true], ALKP = [.2, .6], HILL = [1.8, -2.3], STONE = [-4.4, 1.1], POOLM = [-1.8, 1.5], FOUNTM = [-3.3, .55], LAKE = [-2.2, .3], ALT = [.4, -.7], CAT = [.4, -1.5], DIG = [.4, 1.4], ARC = [3.7, .9], SKYP = [4.2, 6.2, .9];
const UPF = (x, y, z, w, f = .58, el = .08, az = -.04) => ({ tx: x, ty: y + (f - .5) * w / .5625, tz: z, el, az, w, h: w / .5625 });
const TALL = () => !!film() && !REEL && !W.wide, tl = (a, b) => TALL() ? b : a;
const FIELD = [[-.4, -1.5], [.3, -.85], [-.2, -.2]], SPROUT = Array.from({ length: 9 }, (_, i) => 'sp' + i), STEPS = Array.from({ length: 12 }, (_, i) => 'step' + i), two = (a, b) => [a, b ?? { ...a, w: a.w * .55, h: a.h * 1.7 }];
Object.assign(SHOTS, {
  hillW: two({ tx: .4, ty: 2.7, tz: .3, el: .1, az: -.04, w: 15.5, h: 8.7 }, UPF(-.7, 0, 1.4, 5.6, .8, .1, -.04)), perk: two({ tx: SKYP[0], ty: SKYP[1] + 1.7, tz: SKYP[2], el: .05, az: -.05, w: 7.4, h: 4.2 }),
  names: two({ tx: .3, ty: 6.7, tz: 1.2, el: .06, az: 0, w: 12, h: 6.75 }, UPF(.1, 7.6, 1.3, 4.4, .45, .06, 0)), field: two({ tx: .2, ty: 1.4, tz: -.2, el: .1, az: -.03, w: 12.5, h: 7.0 }, UPF(-.4, 0, .3, 5.4, .78, .1, -.03)), zem: two({ tx: .2, ty: 1.45, tz: .4, el: .09, az: -.04, w: 8.8, h: 4.95 }, UPF(-.45, 0, .7, 4.8, .8, .09, -.04)),
  sprouts: two({ tx: -1.5, ty: .95, tz: -.3, el: .12, az: .05, w: 6, h: 3.4 }, UPF(-1.2, 0, .4, 3.4, .78, .12, .05)), alk: two({ tx: .2, ty: 2.25, tz: -.4, el: .1, az: -.04, w: 14.8, h: 8.3 }, UPF(-.4, 0, .5, 6.4, .8, .12, -.04)),
  spring: two({ tx: POOLM[0] + .05, ty: .85, tz: POOLM[1] - .4, el: .3, az: .05, w: 5.9, h: 3.32 }, UPF(-1.65, 0, 1.0, 4.6, .78, .3, .05)),
  temple: two({ tx: ALT[0], ty: 2.5, tz: ALT[1], el: .1, az: -.03, w: 13.5, h: 7.6 }, UPF(.05, 0, .2, 8.2, .8, .1, -.03)),
  steps: two({ tx: ALT[0] - .6, ty: 1.9, tz: ALT[1] + .8, el: .17, az: .06, w: 8, h: 4.5 }), cathedral: two({ tx: CAT[0], ty: 3.0, tz: CAT[1], el: .1, az: -.03, w: 14.5, h: 8.15 }, UPF(.4, 0, -.2, 6.6, .78, .1, -.03)),
  forest: two({ tx: .3, ty: 2.5, tz: -.6, el: .08, az: -.03, w: 14, h: 7.9 }, UPF(-.3, 0, -.3, 6.6, .8, .08, -.03)), dig: two({ tx: DIG[0] + 1.1, ty: 1.5, tz: DIG[1], el: .12, az: -.04, w: 8.4, h: 4.7 }, UPF(.45, 0, 1.4, 6.8, .8, .12, -.04))
});

const MINE = film() ? mine : { ...mine, IMG: mine.IMG.filter(n => n !== 'pe3' && n !== 'pe4'), AUDIO: mine.AUDIO.filter(n => n !== 'm-pet') };
const T = stage({
  id: 'perkunas', url: import.meta.url, mine: MINE, films: VID, shots: SHOTS, shared: ['a1', 'y1'], late: film() ? ['pe2', 'pe3', 'pe4'] : ['pe2'], ground: { name: 'pe-ground', around: '#8fbf5c' }, ridges: ['pe-ridge1', 'pe-ridge2'], pup: { x: PUP[0], z: PUP[1], s: .62 }, loops: ['pe-wind', 'pe-rumble'],
  async build({ st, add, hang }) {
    if (film()) await Promise.all(['pe3', 'pe4'].map(n => texture(n)));
    for (const [i, n, x, z, s] of [[0, 'birch', -5.4, -1.3, 1.1], [1, 'fir-green', 4.4, -1.7, 1.25], [2, 'y-oak', -8.6, .1, 1.2], [3, 'fir-dark', 8.3, .2, 1.15], [4, 'birch', 6.6, -.4, .95], [5, 'fir-green', -10.4, -1.6, 1.3], [6, 'birch', 10.6, -1.2, 1.1]]) add('h' + i, n, x, z, { s, tree: true, early: true, glow: .15 });
    for (const [i, x, y, z] of [[1, 9, 7.1, -2.6], [2, 14, 7.8, -1.4], [3, 19, 6.6, -3.0]]) hang('storm' + i, 'pe-storm' + i, x, y + UP['pe-storm' + i], z, { glow: .05, turn: .06, hideAt: 3.5 });
    const b = st.bolt = piece('pe-bolt', { rows: 1, cast: false }); b.visible = false; st.g.add(b);
    for (const [i, x, y, z] of [[1, 3.2, 6.9, -2.8], [2, -4.6, 7.4, -1.6], [3, 6.8, 8.1, .4]]) hang('bank' + i, 'pe-bank' + i, x, y + UP['pe-bank' + i], z, { glow: .1, turn: .05, hideAt: 3.5 });
    hang('ride', 'pe-ride', RIDE[0], .85 + UP['pe-ride'], RIDE[1], { glow: .1, turn: 0, hideAt: 3.5 });
    const c = st.cart = new THREE.Group(), cm = st.cartM = piece('pe-cart', { rows: 1 }), d = PIECES['pe-cart'], y0 = Math.min(...d.p.filter((_, i) => i % 2)), j = [(129 - d.off[0]) / d.px, d.h - (594 - d.off[1]) / d.px];
    const wh = st.wheel = new THREE.Group(), wm = piece('pe-wheel', { rows: 1, at: [1, 1] }); wh.position.set(j[0] - d.w / 2, j[1] - y0 - .02, .07); wh.scale.set(.3, .345, 1); wh.add(wm); cm.add(wh); st.wheelM = wm;
    const under = piece('pe-ride', { rows: 1, cast: false }); under.scale.setScalar(1.35); under.position.set(-.1, -.55, -.1); c.add(cm, under); c.visible = false; c.scale.setScalar(1.15); st.g.add(c);
    for (const [i, n, x, z, s, f] of [[0, 'pe-oak', -6.4, -1.2, 1.15, 0], [1, 'pe-oak', 7.0, -.8, 1.05, 1], [2, 'birch', -9.6, .3, 1.2, 0], [3, 'pe-oak', 10.2, -2.0, 1.2, 0], [4, 'fir-dark', -3.6, -2.6, 1.1, 0], [5, 'pe-oak', 4.0, -2.8, .9, 1]]) add('g' + i, n, x, z, { s, flip: !!f, tree: true, glow: .15 });
    add('oak', 'pe-oak', OAK[0], OAK[1], { s: 2.45, tree: true, glow: .2 }); st.oakK = [st.by.oak.a.k, st.by.oak.a.c];
    st.pups = ROW.slice(1).map((x, i) => { const p = new Pup(x, -.75, { s: .62 }); p.id = 'pup' + (i + 2); p.glow = 0; st.g.add(p.g); st.flaps.push(p); st.by[p.id] = p; return p; });
    add('hearth', 'pe-hearth', FIRE[0], FIRE[1], { s: 1.25, k: 40 }); add('flame', 'pe-flame', FIRE[0], FIRE[1] + .04, { s: 1.45, k: 50, glow: 1, y: .12 });
    add('man', 'pe-kaimietis', FIRE[0] - 2.1, FIRE[1] - .3, { s: 1, glow: .3 }); add('woman', 'pe-kaimiete', FIRE[0] + 2.0, FIRE[1] - .2, { s: 1, flip: true, glow: .3 });
    if (film()) {
      st.cast = () => [['pup', st.pup.g], ['sky wolf', st.skyW?.w.g], ['Perkūnas in his cart', st.cartM], ['Perkūnas', st.by.perk?.m], ...['zem', 'man', 'woman', 'wom1', 'arc', 'womL', 'arcK'].map(k => [k, st.by[k]?.g]),
        ...REEL ? [] : [['spring', st.pool?.g], ['fountain', st.by.fount?.g], ['altar', st.by.step0?.g], ['altar top', st.by.step11?.g], ['altar fire', st.by.altF?.g]]];
      add('wom1', 'pe-kaimiete', 3.4, .2, { s: 1, flip: true, glow: .3 }); add('loaf1', 'pe-loaf', 2.95, .42, { s: .8, y: .92, k: 50 });
      add('hillFar', 'pe-hill', 1.6, -2.45, { s: .5, glow: .1, k: 30 }); add('oakFar', 'pe-alk-oak', 1.65, -2.43, { s: .3, y: 1.04, tree: true, glow: .15 });
      hang('rain', 'pe-rain', 2.9, 8.0, -1.0, { glow: .05, turn: .05 }); hang('perkC', 'pe-bank2', SKYP[0], SKYP[1] + UP['pe-bank2'], SKYP[2], { glow: .1, turn: .03 });
      hang('perk', 'pe-perkunas', SKYP[0] + .1, SKYP[1] + 2.75, SKYP[2] + .08, { glow: .3, turn: .03 }); [1, 2, 3].forEach(i => hang('name' + i, 'pe-name' + i, -4.0 + (i - 1) * 4.0, 7.9 - (i % 2) * .5, 1.4, { glow: .35, turn: .08, ...REEL ? {} : { hideAt: 5 } }));
      for (const k of ['rain', 'perkC', 'perk', 'name1', 'name2', 'name3']) Object.assign(st.by[k].p, { k: 20, c: calm ? 8.95 : 6.5 });
      FIELD.forEach(([x, z], i) => add('field' + i, 'pe-field', x, z, { s: 1.15, k: 30, flip: i === 1 })); SPROUT.forEach((k, i) => { const [x, z] = FIELD[i % 3]; add(k, 'pe-sprout', x - 3.6 + Math.floor(i / 3) * 3.0 + .5 * (i % 3) + .2 * Math.sin(i * 2.1), z + .03, { s: 1.15, y: .27, k: 60, glow: .2 }); });
      add('birch', 'pe-birches', -6.4, -1.7, { s: 1, tree: true, glow: .15 }); add('farm', 'pe-farm', 4.7, -2.5, { s: .9, glow: .15 }); add('zem', 'pe-zemyna', 2.9, .45, { s: 1, flip: true, glow: .35 });
      add('alkHill', 'pe-hill', HILL[0], HILL[1], { s: 1.2, glow: .1, k: 25 }); add('alkOak', 'pe-alk-oak', HILL[0] + .1, HILL[1] + .03, { s: .75, y: 2.45, tree: true, glow: .15 });
      add('pines', 'pe-pines', -6.6, -1.9, { s: 1, tree: true, glow: .15 }); add('pines2', 'pe-pines', 7.3, -1.3, { s: .9, flip: true, tree: true, glow: .15 }); add('lake', 'pe-lake', LAKE[0], LAKE[1], { s: 1, k: 40 }); add('boulder', 'pe-boulder', STONE[0], STONE[1], { s: 1.05, glow: .15 });
      add('fount', 'pe-fountain', FOUNTM[0], FOUNTM[1], { s: .78, glow: .2, k: 40 }); st.fdrops = fountDrops(st.by.fount); st.pool = makePool(); st.g.add(st.pool.g);
      st.coins = [0, 1, 2].map(() => { const m = goldCoin(); m.visible = false; m.scale.setScalar(1.1); st.g.add(m); return { m, t: -1 }; });
      add('stT1', 'pe-st-tree', -5.4, -2.0, { s: 1, tree: true, glow: .15 }); add('stT2', 'pe-st-tree', 5.8, -2.4, { s: .95, flip: true, tree: true, glow: .15 }); add('fen1', 'pe-st-fence', -2.4, -1.9, { s: 1.5, glow: .15 }); add('fen2', 'pe-st-fence', 3.0, -1.9, { s: 1.5, flip: true, glow: .15 });
      STEPS.forEach((k, i) => { const f = add(k, 'pe-step', ALT[0], ALT[1] - i * .04, { s: .95, y: i * .24 * .95, k: 70, glow: .25 }); f.m.scale.x = 1 - i * .062; }); add('altF', 'pe-flame', ALT[0], ALT[1] - .5, { s: 1.0, y: 12 * .24 * .95, glow: 1, k: 50 });
      add('cat', 'pe-cathedral', CAT[0], CAT[1], { s: 1.2, glow: .2, k: 22 }); add('towHill', 'pe-hill', -5.2, -2.45, { s: .6, glow: .1 }); add('tower', 'pe-tower', -5.2, -2.43, { s: 1.15, y: 1.25, glow: .15 });
      add('arc', 'pe-archeologe', ARC[0], ARC[1], { s: 1, flip: true, glow: .3 }); add('dig', 'pe-dig', DIG[0], DIG[1], { s: .95, k: 30, glow: .2 });
      if (PIECES['pe-wom-loaf']) add('womL', 'pe-wom-loaf', WOML[0], WOML[1], { s: 1, flip: WOML[2], glow: .3 });
      if (PIECES['pe-arc-kneel']) add('arcK', 'pe-arc-kneel', ARCK[0], ARCK[1], { s: 1, flip: ARCK[2], glow: .3 });
      if (TALL()) {
        for (const [k, x, z] of TALLAT) { const f = st.by[k]; if (f) { f.g.position.x = x; if (z != null) f.g.position.z = z; } }
        [[-.2, 7.55], [.45, 8.65], [-.15, 9.75]].forEach(([x, y], i) => { const h = st.by['name' + (i + 1)]; h.y = y; h.g.position.x = x; });
        st.by.name3.m.castShadow = false;
      }
      add('mound', 'pe-mound', -.9, 2.25, { s: 1, k: 40, glow: .15 }); add('mole', 'pe-mole', -.9, 2.2, { s: .75, y: -.7, glow: .25 }); add('stepF', 'pe-step1', 1.3, 1.75, { s: .85, k: 60, glow: .25 });
    }
    st.storm = new Spring(0, 5, 4.2); st.wind = new Spring(0, 4, 3.5); st.roll = new Spring(0, 2.2, 2.8); st.lift = new Spring(0, 7, 4.6); st.ride = 0; st.rideV = 0; st.fl = null; st.ears = 0; st.fire = new Spring(0, 9, 5); st.land = new Spring(0, 3.2, 3.6);
  },
  arrive() {
    const { st } = T; st.storm.set(0); st.wind.set(0); st.roll.set(0); st.lift.set(0); st.ride = 0; st.rideV = 0; st.hopC = 0; st.fl = null; st.ears = 0; st.fire.set(0); st.cart.visible = false; st.bolt.visible = false; st.onRide = 0; st.cam = null; st.mv = null; st.rideBy = null; st.land.set(0); st.rumble = 0; [st.by.oak.a.k, st.by.oak.a.c] = st.oakK; W.sky.sunK.t = 1;
    for (const f of st.flaps) if (f.tree) f.r.t = 0; W.sky.a.k = 34; W.sky.a.c = 9.5; st.dip = null; st.jumped = null; st.faceS = new Spring(1, 40, 13); st.cartAt = null; st.rideY0 = null; st.altFire = 0; st.digGlow = 0; st.digG = null; st.moleUp = 0; st.mole = 0; st.glint = 0; st.digging = 0; st.cartLoop = null; st.lookUp = new Spring(0, 30, 9); st.noSun = 0; st.cfl = null; st.onWrap = null; (st.held || []).reverse().forEach(f => f()); st.held = []; if (st.skyW) { st.skyW.a.set(0); st.skyW.w.g.visible = false; } RIDE.splice(0, 2, ...RIDE0); for (const c of st.coins || []) { c.t = -1; c.m.visible = false; c.m.scale.setScalar(1.1); c.land = null; } if (st.pool) { st.pool.s.set(0); st.pool.g.visible = false; st.pool.coins.forEach(m => { m.visible = false; }); }
  },
  step(dt, t) {
    const { st } = T; st.clk = t; const p = st.pup, k = st.storm.step(dt), wd = st.wind.step(dt), roll = st.roll.step(dt), lift = st.lift.step(dt), fire = st.fire.step(dt);
    if (k > .002) { W.hemi.intensity *= 1 - .5 * k; W.key.intensity *= 1 - .82 * k; W.scene.background?.lerp(Kc.bg, .85 * k); W.hemi.color.lerp(Kc.hemi, .6 * k); W.key.color.lerp(Kc.hemi, .5 * k); }
    W.sky.sunK.t = k > .45 ? .001 : 1;
    [14, 19, 24].forEach((x0, i) => { const h = st.by['storm' + (i + 1)]; h.g.position.x = x0 - 5 - roll * 21 + Math.sin(t * .4 + i) * .2; });
    if (wd > .005) for (const f of st.flaps) if (f.tree && f.g.visible) { const g = .62 + Math.sin(t * 1.9 + f.ph) * .28 + Math.sin(t * 4.3 + f.ph * 2) * .16; f.r.t = -wd * .3 * g; f.m.u.uBend.value += wd * .45 * g; }
    if (st.fl) {
      const f = st.fl; f.t += dt; const a = f.t < .034 ? 1 : .32 * Math.exp(-(f.t - .034) / .06), far = f.far ? .55 : 1; if (a > .1) {
        if (f.t < .034) { KP.set(f.x * .4, 7.5, -15); W.key.position.copy(KP).add(W.key.target.position); W.key.intensity = mix(W.key.intensity, 6.2 * far, a); W.key.color.lerp(Kc.white, a); }
        W.hemi.intensity += 1.3 * a * far; W.scene.background?.lerp(Kc.flash, .62 * a * far);
        st.bolt.visible = true; st.bolt.position.set(f.x, f.y, f.z); st.bolt.scale.setScalar(f.s); st.bolt.u.uGlow.value = 1.2 * a; W.r.shadowMap.needsUpdate = true;
      } else { st.bolt.visible = false; st.fl = null; W.r.shadowMap.needsUpdate = true; }
    }
    if (LIFE) {
      for (const f of st.flaps) if (f !== p && f.g.visible) { const up = Math.min(1, f.a.x); f.g.rotation.z += Math.sin(t * 1.1 + f.ph) * f.wind * .45 * up; f.m.u.uBend.value += Math.sin(t * 1.6 + f.ph) * f.wind * .7; }
      for (const h of st.hangs) if (h.g.visible) { h.sw.rotation.z += Math.sin(t * .55 + h.ph) * .006; h.m.rotation.y += Math.sin(t * .8 + h.ph) * (h.o.turn ?? .22) * .35; }
      if (p.g.visible) { p.head.rotation.z += Math.sin(t * .9) * .02; p.tail.rotation.z += Math.sin(t * 2.1) * .06; p.eL.rotation.z += Math.max(0, Math.sin(t * .77) - .97) * 5; }
    }
    if (st.faceS && film()) { const fc = st.faceS.step(dt); p.g.scale.x = Math.abs(p.g.scale.y) * (Math.abs(fc) < .04 ? Math.sign(fc || 1) * .04 : fc); }
    p.sL.t = .62 * st.ears; p.sR.t = -.68 * st.ears;
    const q = st.rideBy; if (q) { if (q.m.own) q.m.t += dt; const u = ease((q.m.t - .3) / q.m.D); st.lift.set(mix(q.a[0], q.b[0], u)); st.land.set(mix(q.a[1], q.b[1], u)); } const r = st.by.ride, ld = st.land.step(dt); r.y = (st.rideY0 ?? .85) + UP['pe-ride'] + lift * 4.4; r.g.position.x = mix(RIDE[0], LAND[0], ld); r.g.position.z = mix(RIDE[1], LAND[1], ld); if (st.onRide) { const y = r.y - UP['pe-ride'] + r.p.x - .14 + Math.sin(t * 1.3) * .03 * (lift > .1), P = p.g.position; /* on the cloud as it is, its bounce too */ P.x += (r.g.position.x + .05 - P.x) * (1 - Math.exp(-dt * 10)); P.z = r.g.position.z + .15; P.y += (y - P.y) * (1 - Math.exp(-dt * (P.y < y - .3 ? 9 : 30))); }
    if (st.cart.visible) {
      st.rideV += ((st.rideGoal ?? 0) - st.rideV) * (1 - Math.exp(-dt * 1.6)); if (st.cartLoop && st.ride > st.cartLoop[1]) st.ride = st.cartLoop[0]; /* out at the right, in again at the left (a reel) */ const u0 = st.ride; st.ride = Math.min(1.3, st.ride + st.rideV * dt); const u = st.ride, c = st.cart;
      c.position.set(mix(-11, 10.5, u) + Math.sin(u * 5) * .6, 6.35 - .5 * (1 - ss(0, .5, u)) + Math.sin(u * 7) * .25 + Math.abs(Math.sin(t * 7.5)) * .05 * (st.rideV > .01), mix(-3.4, 3.2, ss(0, 1, u)));
      if (st.cartAt) { c.position.y = st.cartAt.y - (st.cartAt.drop || 0) * (1 - ss(.3, .65, u)) + Math.sin(u * 7) * .06 + Math.abs(Math.sin(t * 7.5)) * .05 * (st.rideV > .01); c.position.z = st.cartAt.z; } c.scale.setScalar(st.cartAt?.s ?? 1.15);
      st.hopC = Math.max(0, (st.hopC || 0) - dt * .7); c.position.y += Math.abs(Math.sin(t * 13)) * .16 * st.hopC;
      c.rotation.z = Math.sin(t * 7.5) * .015 * (st.rideV > .01) + Math.cos(u * 7) * .03; st.wheelM.rotation.z -= (u - u0) * 21.5 / .32; /* rolling to the right: clockwise, one turn per 2 m of road */ if (st.rumble) S.loop('pe-rumble', Math.min(.24, st.rideV * 1.6) * (st.cartAt?.near ?? ss(-3.6, 2.5, c.position.z)), .15);
    }
    const m = st.mv; if (m) { m.t += dt; const u = ease(m.t / m.D), B = { fov: 30, ...m.b() }, o = {}; for (const k in B) o[k] = mix(m.a[k] ?? B[k], B[k], u); shot(o, 0, 2.4); if (m.t > m.D + .8 && !m.keep) st.mv = null; }
    const fl = st.by.flame; if (fire > .01) { const q = .5 + .5 * Math.sin(t * 13) * Math.sin(t * 7.1 + 1); fl.m.scale.set(1 + .05 * Math.sin(t * 9), 1 + .1 * q, 1); fl.m.u.uGlow.value = .95; W.fire.position.set(FIRE[0], 1.2, FIRE[1] + .9); W.fire.color.copy(Kc.fire); W.fire.intensity = fire * (4.6 + 1.3 * q); W.fire.distance = 8.5; }
    for (const c of st.coins || []) if (c.t >= 0) { c.t += dt / c.D; const k = Math.min(1, c.t), e = ss(0, 1, k); c.m.position.set(mix(c.a[0], c.b[0], e), mix(c.a[1], c.b[1], k) + Math.sin(k * Math.PI) * c.h, mix(c.a[2], c.b[2], e)); c.m.rotation.y = k * 9; if (k >= 1) { c.m.visible = false; c.t = -1; if (c.land) c.land(); else { S.play('splash', { gain: .45, rate: 1.4 }); st.by.lake?.push(.4); } } }
    if (st.pool) poolStep(st.pool, dt, t); if (st.fdrops) dropsStep(st.by.fount, st.fdrops, t);
    if (st.altFire) { const q = .5 + .5 * Math.sin(t * 12) * Math.sin(t * 6.7 + 2), f = st.by.altF; f.m.scale.set(1 + .05 * Math.sin(t * 9), 1 + .1 * q, 1); f.m.u.uGlow.value = .95; W.fire.position.set(ALT[0], 3.6, ALT[1] + 1.2); W.fire.color.copy(Kc.fire); W.fire.intensity = 4.2 + 1.2 * q; W.fire.distance = 9; } else if (film() && fire <= .01) W.fire.intensity *= Math.exp(-dt * 3);
    if (st.moleUp && st.by.mole) { st.mole = Math.min(1, st.mole + dt / .45); st.by.mole.g.position.y = -.7 + 1.05 * ease(st.mole) + .03 * Math.sin(t * 3) * st.mole; }
    if (REEL && st.cfl) { const f = st.cfl; f.t += dt; const a = (f.t < .15 ? f.t / .15 : Math.exp(-(f.t - .15) / (f.d || .4))) * f.s; [1, 2].forEach(i => { st.by['storm' + i].m.u.uGlow.value += 1.1 * a; }); W.hemi.intensity += .45 * a; if (f.t > 3) st.cfl = null; }
    if (REEL && st.skyW) { const v = st.skyW.a.step(dt), g = st.skyW.w.g; g.visible = v > .05; g.rotation.x = -(1 - Math.min(1, v)) * Math.PI / 2; }
    if (REEL && st.noSun) W.sky.sunK.t = .001;
    if (REEL && st.lookUp) st.pup.head.rotation.z += st.lookUp.step(dt);
    if (st.digging && st.by.arc) st.by.arc.g.rotation.z += Math.max(0, Math.sin(t * 3.4)) ** 2 * .05;
    if (st.by.dig) { const u = st.by.dig.m.u.uGlow, g0 = u.value; st.digG = (st.digG ?? g0) + ((st.digGlow ? .55 : g0) - (st.digG ?? g0)) * (1 - Math.exp(-dt * 3)); u.value = st.digG; }
    const d = st.dip; if (d) { d.t += dt; if (!d.el) { d.el = document.querySelector('.pkdip') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'pkdip' })); d.el.style.cssText = 'position:fixed;inset:0;background:#17162a;z-index:8;pointer-events:none;opacity:0'; }
      let o; if (d.t < .2) o = ss(0, 1, d.t / .2); else if (!d.done) { d.done = 1; d.t = .2; o = 1; shot({ fov: 30, ...d.b() }, true); } else o = 1 - ss(0, 1, (d.t - .2) / .3); d.el.style.opacity = o.toFixed(3); if (d.done && d.t >= .5) { d.el.style.opacity = 0; st.dip = null; } }
  },
  leave() { const { st } = T; st.rumble = 0; [st.by.oak.a.k, st.by.oak.a.c] = st.oakK; },
  gone() { W.sky.sunK.t = 1; W.fire.distance = 6.6; W.sky.a.k = 34; W.sky.a.c = 9.5; }
});
export const { st, SH, fetchAll, build, step, arrive, leave, gone, tap, grab, key, sounds, tex } = T; const { later, pop, put, look, hop } = T;
export const unfold = REEL ? async () => { W.sky.rise.set(1); } : T.unfold;

const at = (id, s) => (L[id].words.find(w => w.w.toLowerCase().replace(/[^a-ząčęėįšųūž]/g, '').startsWith(s)) || { a: 0 }).a;
async function line(id, gap = .3) {
  const l = L[id];
  if (film()) { if (l.who === 'vilkiukas') st.pup.talk(l.end, K(id)); return film().say(l, gap); }
  await say(K(id), l.text, l.who === 'vilkiukas' ? 'pup' : ''); await wait(gap);
}
const flash = (x, y, z, s = 1, far = 0) => { st.fl = { t: 0, x, y, z, s, far }; };
const go = (...a) => later(0, () => walk(...a));
const dusk = (a, k) => { const A = W.sky.a; A.k = k; A.c = 2.2 * Math.sqrt(k); A.t = a; };
const ease = x => (x = Math.min(1, Math.max(0, x))) ** 3 * (x * (6 * x - 15) + 10);
const now = () => Object.fromEntries(Object.entries(W.camS).map(([k, s]) => [k, s.x]));
const move = (to, D = 3, keep = 0) => { const b = typeof to === 'string' ? SH[to] : typeof to === 'function' ? to : () => to; /* a shot's name, a frame, or a frame that follows */ W.moves = (W.moves || 0) + 1;
  if (film() && LV === 'c') { st.mv = null; const d = st.dip; st.dip = d && !d.done ? { ...d, b } : { t: d ? .2 * (.5 - Math.sin(Math.asin(1 - 2 * (+d.el?.style.opacity || 0)) / 3)) : 0, b }; return; } /* a dip fading out goes dark again from where it is (t = smoothstep's inverse of its darkness) */ st.mv = { a: now(), b, t: 0, D: film() && LV === 'a' ? D * .7 : D, keep }; };
const rideBy = (a, b) => { st.rideBy = { m: st.mv || { t: 0, D: 3, own: 1 }, a, b }; };

export async function tell(from = 1) {
  S.loop('m-day', 0, 1.2); sounds(); const b = st.by, pup = st.pup;
  if (film()) return REEL ? reel() : episode(from);
  if (from <= 1) {
    S.loop('m-pe', .22, .6);
    later(at('l78', 'vilkeli'), () => pup.wag()); later(at('l78', 'girdi') + .1, () => pup.ears(8));
    later(at('l78', 'toli') - .2, () => { [1, 2, 3].forEach((i, n) => b['storm' + i].drop(n * .3, 0)); st.storm.t = .62; st.wind.t = .35; st.roll.t = .35; S.loop('pe-wind', .1, 1.5); S.loop('m-pe', .1, 2); });
    later(at('l78', 'dunda') + .1, () => S.play('pe-thunder-far', { gain: .2 }));
    await line('l78', .15);
    flash(1.6, 1.5, -2.8, 1.25); st.storm.t = 1; st.wind.t = .95; st.roll.t = .62; S.loop('pe-wind', .22, .6);
    later(.2, () => { S.play('pe-thunder', { gain: 1 }); W.shake = .38; st.ears = 1; pup.a.v += 1.6; b.h1.push(1.6); b.h0.push(-1.2); });
    await wait(1.05); move('ears'); await wait(2.3);
    await line('l79', .1);
    st.ears = 0; pup.ears(9); pup.wag(); b.ride.drop(0, 0); S.play('unfold', { rate: 1.2, gain: .45 }); await wait(.5);
  } else { [1, 2, 3].forEach(i => b['storm' + i].p.set(0)); st.storm.set(.9); st.wind.set(.95); st.roll.set(.62); b.ride.drop(0, 0); look('ears', 9); }
  if (from <= 2) {
    await walk(pup, RIDE[0], RIDE[1] + .15, .5, .3); st.onRide = 1; S.play('chime2', { gain: .7 }); await wait(.2);
    st.roll.t = 1.15; st.storm.t = .2; st.wind.t = .08; S.loop('pe-wind', .05, 1.2); S.loop('m-pe', 0, 1.2); S.loop('m-pew', .22, 1.2); [1, 2, 3].forEach((i, n) => b['bank' + i].drop(.3 + n * .2, 0));
    move(() => ({ ...SH.road(), tx: mix(-1.4, 2.1, ease(st.ride)), w: (SH.road().w) * mix(1, .9, ease(st.ride)) }), 3, 1); rideBy([0, 0], [1, 0]);
    st.cart.visible = true; st.rumble = 1; st.ride = 0; st.rideV = st.rideGoal = .064; later(1.2, () => S.play('turn', { rate: .7, gain: .4 }));
    later(at('l87', 'ožiai') + .05, () => { S.play('knock', { gain: .3, rate: 1.6 }); later(.18, () => S.play('knock', { gain: .25, rate: 1.8 })); st.hopC = .7; });
    later(at('l87', 'seniau'), () => [1, 2, 3].forEach((i, n) => b['storm' + i].drop(n * .3, 10)));
    later(at('l87', 'griaustinis'), () => pup.ears(7));
    await line('l87', .2);
  } else { b.ride.p.set(0); st.onRide = 1; st.lift.set(1); [1, 2, 3].forEach(i => { b['storm' + i].p.set(10); b['bank' + i].p.set(0); }); st.roll.set(1.15); st.storm.set(.2); st.wind.set(.08); look('road', 9); }
  if (from <= 3) {
    st.rumble = 0; S.loop('pe-rumble', 0, .5); [1, 2, 3].forEach((i, n) => b['bank' + i].drop(n * .15, 10)); st.storm.t = 0; st.wind.t = 0; dusk(1.18, 2.4);
    move('grove'); rideBy([1, 0], [-.16, 1]); S.loop('m-pew', 0, 1.6); S.loop('m-pef', .22, 1.6); S.loop('pe-wind', 0, 1);
    later(2.5, () => ['g0', 'g1', 'g2', 'g3', 'g4', 'g5'].forEach((k, i) => pop(k, i * .13))); await wait(3);
    st.cart.visible = false; st.rideBy = null; st.onRide = 0; walk(pup, ROW[0], -.75, .45, .25); b.ride.drop(.3, 10); await wait(.5);
    Object.assign(b.oak.a, { k: 3, c: calm ? 2 * Math.sqrt(3) : 3.3 }); b.oak.pop(0); S.play('unfold', { rate: .62, gain: .8 }); later(1.75, () => S.play('thud', { gain: .55, rate: .8 })); await wait(2.8);
    move('trunk'); await wait(2.3);
    later(at('l105', 'penki') - .25, () => st.pups.forEach((q, i) => later(i * .2, () => { q.pop(); S.play('pop' + (1 + i % 3), { gain: .6, rate: 1 + i * .12 }); })));
    await line('l105', .1);
    st.pups.forEach((q, i) => later(i * .15, () => { q.ears(-7); q.a.v += 1.2; })); pup.ears(-6); await wait(.55);
  } else { ['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'oak'].forEach(k => b[k].pop()); [1, 2, 3].forEach(i => { b['bank' + i].p.set(10); b['storm' + i].p.set(10); }); put(pup, ROW[0], -.75); st.onRide = 0; st.lift.set(-.16); st.land.set(1); b.ride.p.set(10); st.storm.set(0); st.wind.set(0); dusk(1.18, 2.4); W.sky.a.set(1.18); look('trunk', 9); }
  if (from <= 4) {
    st.pups.forEach((q, i) => q.pop(i * .07, 0)); later(.15, () => S.play('pop3', { gain: .45, rate: .8 })); await walk(pup, FIRE[0] - 1.05, FIRE[1] + .55, .8, .25);
    move('fire'); if (film()) { dusk(2.05, 2.2); await wait(.3); } else await T.sun('night', 'Patrauk saulę žemyn!');
    later(at('l107', 'dega') - .1, () => { pop('hearth'); pop('flame', .15); st.fire.t = 1; S.loop('fire', .28, .6); S.play('chime3', { gain: .6 }); });
    later(at('l107', 'senose') - .1, () => { pop('man'); pop('woman', .25); });
    later(at('l107', 'gerbia') - .1, () => { b.man.a.v += 1.6; later(.3, () => { b.woman.a.v += 1.6; }); S.play('pe-thunder-far', { gain: .15 }); });
    await line('l107', .4);
  }
  if (film()) return film().end();
  await T.ending();
}

const has = id => !!L[id], HILLSET = ['h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'], KEEP = new Set(['r0', 'r1', 'pup', 'ride']);
const say1 = (id, gap = .3) => has(id) ? line(id, gap) : Promise.resolve();
const on = (id, w, f, d = 0) => { if (has(id)) later(Math.max(0, at(id, w) + d), f); };
function turn(ids, gap = .1, d = .35) {
  const keep = new Set([...ids, ...KEEP]); S.play('unfold', { rate: .9, gain: .55 }); if (st.pool && !keep.has('pool')) st.pool.s.t = 0; st.glint = 0;
  for (const f of st.flaps) if (!keep.has(f.id) && f.goal) f.pop(0, 0);
  for (const h of st.hangs) if (!keep.has(h.id) && h.goal === 0) h.drop(0, 10);
  ids.forEach((k, i) => { const f = st.by[k]; if (!f) return; f.p ? f.drop(d + i * gap, 0) : f.pop(d + i * gap); });
}
const pupTo = (x, z, d = .15) => { const p = st.pup; p.pop(0, 0); later(d + .25, () => { put(p, x, z); p.g.scale.setScalar(.62); st.faceS?.set(1); p.pop(); }); };
const facing = dir => { st.faceS.t = dir; };
const face = (dx = .55, w = 5.2) => () => { const P = st.pup.g.position; return TALL() ? UPF(P.x + dx * .2, P.y, P.z, w * .58, .74, .09, -.08) : { tx: P.x + dx, ty: P.y + 1.05, tz: P.z, el: .09, az: -.08, w, h: w * .5625 }; };
const rideHome = () => { RIDE.splice(0, 2, HOME[0] + 1.1, HOME[1] - .3); st.rideY0 = .5; }, /* behind him, low: he steps up a little, his head stays in the close frame */ day = (a, k = 2.4) => dusk(a, k), DAY = -.62, EVE = 1.18, NIGHT = 2.05, HOME = [-2.3, 2.3];
const stroll = (p, x, z, d, h = .3) => walk(p, x, z, d, LV === 'a' ? h : Math.min(h, .06));
function jump(p) { if (LV === 'a' || st.clk - (st.jumped ?? -99) >= 30) { st.jumped = st.clk; W.jumps = (W.jumps || 0) + 1; return p.hop(); } p.ears(4); p.wag(); }
function coin(i, a, b, h = 1.6, D = .8, land = null) { const c = st.coins[i]; c.t = 0; c.a = a; c.b = b; c.h = h; c.D = D; c.land = land; c.m.visible = true; S.play('chime4', { gain: .35, rate: 1.6 + i * .1 }); }
function goldCoin() {
  const g = new THREE.Group(), a = piece('pe-coin', { rows: 1, noBack: true }), b = piece('pe-coin', { rows: 1, noBack: true }), d = PIECES['pe-coin'], th = .05, y0 = Math.min(...d.p.filter((_, i) => i % 2)) + .02;
  b.rotation.y = Math.PI; b.position.z = th; const e = new THREE.Mesh(new THREE.CylinderGeometry(d.w / 2 + .002, d.w / 2 + .002, th, 32, 1, true).rotateX(Math.PI / 2), paper(null, { color: 0xc9962e }));
  e.position.set(0, d.h / 2 - y0, th / 2); g.add(a, b, e); return g;
}
const PCOIN = [[-.34, .3], [.32, .4], [.38, -.24], [-.2, -.36], [.52, .1], [-.54, -.02]];
const hash = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
function makePool() {
  const flat = (n, y) => { const d = PIECES[n], m = piece(n, { rows: 1, at: [d.w / 2, d.h / 2], cast: false }); m.rotation.x = -Math.PI / 2; m.position.y = y; return m; };
  const P = { g: new THREE.Group(), s: new Spring(0, 9, 5), k: 1, rip: [], bub: [], beat: 0, bt: 0, n: 0 };
  P.bed = flat('pe-pool', .006); P.water = flat('pe-water', .03); Object.assign(P.water.material, { transparent: true, opacity: .36, depthWrite: false }); P.water.renderOrder = 2; P.g.add(P.bed, P.water);
  P.coins = PCOIN.map(([x, z]) => { const m = flat('pe-coin', .016); m.position.set(x, .016, -z); m.scale.setScalar(.8); m.visible = false; P.g.add(m); return m; });
  const ring = new THREE.RingGeometry(.8, 1, 56).rotateX(-Math.PI / 2), dot = new THREE.CircleGeometry(1, 18).rotateX(-Math.PI / 2), mat = c => Object.assign(paper(null, { color: c, transparent: true, opacity: 0 }), { depthWrite: false });
  for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(ring, mat(0xf4fbff)); m.renderOrder = 3; m.visible = false; P.g.add(m); P.rip.push({ m, t: 1, D: 1 }); }
  for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(dot, mat(0xf6fcff)); m.renderOrder = 3; m.visible = false; P.g.add(m); P.bub.push({ m, t: 1, D: 1 }); }
  P.g.visible = false; return P;
}
const rip = (P, x, z, r1, a, D) => { const q = P.rip.find(q => q.t >= q.D) || P.rip.reduce((o, q) => q.t / q.D > o.t / o.D ? q : o); Object.assign(q, { t: 0, D, x, z, r1, a }); };
function poolStep(P, dt, t) {
  const s = P.s.step(dt); P.g.visible = s > .01; if (!P.g.visible) return; P.g.scale.setScalar(Math.max(.01, s) * P.k);
  if ((P.beat -= dt) <= 0) { P.beat = 1.3; rip(P, 0, 0, .56, .9, 2.7); }
  if ((P.bt -= dt) <= 0) { const n = ++P.n, a = n * 2.4, r = .03 + .12 * hash(n); P.bt = .22 + .12 * hash(n + .5); const q = P.bub.find(q => q.t >= q.D) || P.bub[0]; Object.assign(q, { t: 0, D: .8 + .6 * hash(n + .3), x: Math.cos(a) * r, z: Math.sin(a) * r, dx: Math.cos(a), dz: Math.sin(a), r: .026 + .02 * hash(n + .7) }); }
  for (const q of P.rip) { if (q.t >= q.D) { q.m.visible = false; continue; } q.t += dt; const u = Math.min(1, q.t / q.D); q.m.visible = true; q.m.position.set(q.x, .088, q.z); q.m.scale.setScalar(mix(.05, q.r1, 1 - (1 - u) ** 2)); q.m.material.opacity = q.a * ss(0, .12, u) * (1 - u); }
  for (const q of P.bub) { if (q.t >= q.D) { q.m.visible = false; continue; } q.t += dt; const u = Math.min(1, q.t / q.D), pop = ss(.8, 1, u); q.m.visible = true; q.m.position.set(q.x + q.dx * .16 * u, .092, q.z + q.dz * .16 * u); q.m.scale.setScalar(q.r * ss(0, .2, u) * (1 + pop * .6)); q.m.material.opacity = .92 * (1 - pop); }
  const g = .55 * st.storm.x; P.bed.u.uGlow.value = g; P.water.u.uGlow.value = g;
  P.coins.forEach((m, i) => { m.u.uGlow.value = st.glint ? .35 + .65 * Math.max(0, Math.sin(t * 5.5 + i * 2.1)) ** 3 : g; });
}
const poolAt = (x, z, k = 1, now = 0, lying = []) => { const P = st.pool; P.g.position.set(x, 0, z); P.k = k; if (now) P.s.set(1); P.s.t = 1; P.coins.forEach((m, i) => { m.visible = lying.includes(i); }); };
const inPool = i => { const P = st.pool, [x, z] = PCOIN[i]; return [P.g.position.x + x * P.k, .03, P.g.position.z - z * P.k]; };
const plop = i => () => { const P = st.pool, [x, z] = PCOIN[i]; P.coins[i].visible = true; rip(P, x, -z, .4, .95, 1.7); later(.3, () => rip(P, x, -z, .27, .7, 1.4)); S.play('splash', { gain: .4, rate: 1.5 }); };
const FA = [u => [.03 + .5 * u * .76, 2.3 - 1.6 * (u * .76) ** 2 + .25 * u * .76], u => [.42 + .62 * u, 1.5 + .2 * u - 1.05 * u * u]];
function fountDrops(f) { const d = PIECES['pe-fountain'], y0 = Math.min(...d.p.filter((_, i) => i % 2)) + .02, g = new THREE.CircleGeometry(.032, 12), m = paper(null, { color: 0xdff4fe }); return Array.from({ length: 16 }, (_, i) => { const q = new THREE.Mesh(g, m); q.position.z = .065; q.y0 = y0; f.m.add(q); return q; }); }
function dropsStep(f, D, t) {
  if (!f.g.visible) return;
  D.forEach((q, i) => { const k = i % 2 ? 1 : -1, arc = (i >> 1) % 2, u = (t * (arc ? .9 : 1.3) + hash(i) ) % 1, [x, y] = FA[arc](u); q.position.x = k * (x + .03); q.position.y = y + .02 - q.y0; if (i >= 12) { q.position.x = (hash(i * 3) - .5) * .25; q.position.y = 2.32 + .1 * Math.abs(Math.sin(t * 6 + i)) - q.y0; } });
}

async function episode(from = 1) {
  const to = +(new URLSearchParams(location.search).get('e') || 99), b = st.by, pup = st.pup, P = [p1, p2, p3, p4, p5, p6, p7, p8, p9];
  for (let i = from; i <= Math.min(to, P.length); i++) { film().place?.(i); await P[i - 1](i === from); }
  return film().end();
}
async function p1(cold) {
  const b = st.by, pup = st.pup; S.loop('m-pe', .22, .6); turn(HILLSET, .06, 0); put(pup, HOME[0], HOME[1]); pup.pop(); day(DAY, 9);
  move(face(), 3); await wait(1.1);
  on('l77', 'auuu', () => { pup.howl(1.1); }); await say1('l77', .3);
  move('hillW', 3); await wait(1.2);
  later(at('l78', 'vilkeli'), () => pup.wag()); later(at('l78', 'girdi') + .1, () => pup.ears(8));
  later(at('l78', 'toli') - .2, () => { [1, 2, 3].forEach((i, n) => b['storm' + i].drop(n * .3, 0)); st.storm.t = .62; st.wind.t = .35; st.roll.t = .35; S.loop('pe-wind', .1, 1.5); S.loop('m-pe', .1, 2); });
  later(at('l78', 'dunda') + .1, () => S.play('pe-thunder-far', { gain: .2 }));
  await say1('l78', .15);
  flash(1.6, 1.5, -2.8, 1.25); st.storm.t = 1; st.wind.t = .95; st.roll.t = .62; S.loop('pe-wind', .22, .6);
  later(.2, () => { S.play('pe-thunder', { gain: 1 }); W.shake = LV === 'a' ? .38 : 0; st.ears = 1; pup.a.v += 1.6; b.h1.push(1.6); b.h0.push(-1.2); });
  await wait(1.05); move(face(.6, 4.4)); await wait(2.3);
  await say1('l79', .1); st.ears = 0; pup.ears(9); pup.wag(); await wait(.4);
  move('hillW', 3); st.storm.t = .6; on('l80', 'perkūn', () => { flash(6.5, 3.5, -3.2, .7, 1); later(.5, () => S.play('pe-thunder-far', { gain: .25 })); }); await say1('l80', .4);
  on('l81', 'nešdavo', () => { if (b.womL) return pop('womL'); pop('wom1'); later(.2, () => pop('loaf1')); }); on('l81', 'kalnas', () => { pop('hillFar'); pop('oakFar', .3); S.play('chime2', { gain: .6 }); });
  await say1('l81', .5);
  move(face(), 3); await wait(.4); on('l82', 'keliaukime', () => jump(pup)); await say1('l82', .3);
}
async function p2(cold) {
  const b = st.by, pup = st.pup;
  if (cold) { [1, 2, 3].forEach(i => { b['storm' + i].drop(0, 0); b['storm' + i].p.set(0); }); st.storm.set(.9); st.wind.set(.95); st.roll.set(.62); put(pup, HOME[0], HOME[1]); pup.pop(); }
  rideHome();
  turn([...HILLSET, 'storm1', 'storm2', 'storm3'], .05, 0); b.ride.drop(0, 0); S.play('unfold', { rate: 1.2, gain: .45 }); await wait(.6);
  await stroll(pup, RIDE[0], RIDE[1] + .15, .5); st.onRide = 1; S.play('chime2', { gain: .7 }); await wait(.2);
  st.roll.t = 1.0; st.wind.t = .5; S.loop('m-pe', 0, 1.2); S.loop('m-pew', .2, 1.2);
  move(() => ({ ...SH.road(), tx: -1.0, ty: 6.0, w: SH.road().w * .62 }), 3, 1); rideBy([0, 0], [1, 0]);
  on('l83', 'pirma', () => b.rain.drop(0, 0)); await say1('l83', .3);
  on('l84', 'žaib', () => { flash(2.5, 6.8, -2.6, 1.1); later(.25, () => S.play('pe-thunder', { gain: .55 })); });
  on('l84', 'audr', () => { st.wind.t = 1; st.storm.t = 1; S.loop('pe-wind', .2, .5); b.rain.push(1); }); on('l84', 'liet', () => { b.rain.push(-.6); S.play('splash', { gain: .2, rate: .7 }); });
  await say1('l84', .3); st.mv = null; st.storm.t = .5;
  move(face(.5, 4.6), 3); await wait(.5);
  { [0, .26, .52].forEach((d, i) => on('l85', 'per', () => S.play('pe-thunder-far', { gain: .14, rate: 1.3 - i * .12 }), d)); on('l85', 'skamba', () => pup.ears(8)); }
  await say1('l85', .3);
}
async function p3(cold) {
  const b = st.by, pup = st.pup;
  if (cold) { rideHome(); b.ride.p.set(0); st.onRide = 1; st.lift.set(1); put(pup, RIDE[0], RIDE[1] + .15); pup.pop(); b.rain.p.set(0); st.storm.set(.6); st.roll.set(1); }
  st.roll.t = 1.15; st.storm.t = .2; st.wind.t = .08; S.loop('pe-wind', .05, 1.2); b.rain.drop(0, 10); [1, 2, 3].forEach((i, n) => b['bank' + i].drop(.3 + n * .2, 0));
  move('perk', 3); await wait(1);
  on('l86', 'debes', () => { b.perkC.drop(0, 0); b.perk.drop(.15, 0); S.play('chime3', { gain: .7 }); });
  await say1('l86', .4);
  move(() => ({ ...SH.road(), tx: mix(-1.4, tl(2.1, 1.2), ease(st.ride)), w: (SH.road().w) * mix(1, .9, ease(st.ride)) }), 3, 1);
  st.cart.visible = true; st.rumble = 1; st.ride = 0; st.rideV = st.rideGoal = .064; later(1.2, () => S.play('turn', { rate: .7, gain: .4 }));
  b.perk.drop(.5, 10); b.perkC.drop(.7, 10);
  on('l87', 'ožiai', () => { S.play('knock', { gain: .3, rate: 1.6 }); later(.18, () => S.play('knock', { gain: .25, rate: 1.8 })); st.hopC = .7; }, .05);
  on('l87', 'griaustinis', () => pup.ears(7)); on('l87', 'seniau', () => [1, 2, 3].forEach((i, n) => b['storm' + i].drop(n * .3, 10)));
  await say1('l87', .2); st.rideGoal = .12;
  st.mv = null; move(face(.5, 4.8), 3); await wait(.3); await say1('l88', .3);
  on('l89', 'žaibo', () => { const P = pup.g.position; flash(P.x + tl(2.0, .9), P.y + tl(.9, 2.2), P.z - 1.2, .75); later(.22, () => S.play('pe-thunder', { gain: .5 })); }); await say1('l89', .4);
  st.rumble = 0; S.loop('pe-rumble', 0, .6); st.cart.visible = false; move('names', 3);
  ['dundul', 'trinkut', 'brazdeik'].forEach((w, i) => on('l90', w, () => { b['name' + (i + 1)].drop(0, 0); S.play('chime' + (i + 1), { gain: .6 }); }, -.15));
  await say1('l90', .3);
  on('l91', 'dun', () => { b.name1.push(1.2); pup.wag(); }); on('l91', 'patinka', () => jump(pup)); await say1('l91', .4);
}
async function p4(cold) {
  const b = st.by, pup = st.pup; [1, 2, 3].forEach((i, n) => b['bank' + i].drop(n * .15, 10)); st.storm.t = 0; st.wind.t = 0; S.loop('m-pew', 0, 1.4); S.loop('m-pe', .22, 1.4);
  st.onRide = 0; st.rideBy = null; b.ride.drop(.2, 10); st.lift.set(0); st.land.set(0); pupTo(tl(-2.6, -1.7), 1.2);
  turn(['field0', 'field1', 'field2', 'birch', 'farm', 'rain'], .15); move('field', 3); await wait(2.2);
  on('l92', 'sugriaud', () => { flash(-.2, 6.2, -1.8, .6); later(.2, () => S.play('pe-thunder', { gain: .45 })); b.rain.push(1); later(.7, () => SPROUT.forEach((k, i) => pop(k, i * .16))); });
  await say1('l92', .3);
  move('sprouts', 3); await wait(.4); on('l93', 'lenda', () => SPROUT.forEach((k, i) => later(i * .08, () => { b[k].a.v += 2; }))); await say1('l93', .3);
  move('zem', 3); on('l94', 'žemyna', () => { pop('zem'); S.play('chime3', { gain: .7 }); }, -.1); await say1('l94', .4);
  await wait(.3); on('l96', 'žemyna', () => { b.zem.a.v += 1.4; SPROUT.forEach((k, i) => later(i * .06, () => b[k].push(i % 2 ? .4 : -.4))); }); await say1('l96', .4);
}
async function p5(cold) {
  const b = st.by, pup = st.pup; b.rain.drop(0, 10); S.loop('m-pe', 0, 1.4); S.loop('m-pef', .22, 1.4); pupTo(tl(-4.6, -2.3), .9);
  turn(['pines'], .1); move(() => { const P = pup.g.position; return TALL() ? UPF(P.x + .3, 0, P.z, 4.2, .78, .09, -.06) : { tx: P.x + .8, ty: 1.35, tz: P.z, el: .09, az: -.06, w: 8.4, h: 4.7 }; }, 3, 1); await wait(1.2);
  stroll(pup, tl(ALKP[0], -.2), ALKP[1], 8.5); await say1('l97', .3);
  move(face(), 3); await wait(.3); on('l98', 'alkan', () => S.play('pe-thunder-far', { gain: .12, rate: 2.6 })); on('l98', 'pilvuk', () => { pup.ears(-6); pup.wag(); }); await say1('l98', .4);
  move('alk', 3); on('l99', 'kalnas', () => pop('alkHill')); on('l99', 'miškas', () => { b.pines.push(.8); pop('pines2'); }); on('l99', 'ežeras', () => pop('lake')); on('l99', 'akmuo', () => pop('boulder')); on('l99', 'šaltinis', () => { poolAt(POOLM[0], POOLM[1]); S.play('splash', { gain: .35, rate: .8 }); });
  await say1('l99', .4);
  on('l125', 'kalnas', () => { pop('alkOak'); S.play('unfold', { rate: .7, gain: .6 }); }); on('l125', 'žiūrėk', () => pup.ears(8)); await say1('l125', .3);
  on('l100', 'alkas', () => { b.alkOak.a.v += 1.2; S.play('chime2', { gain: .8 }); }); await say1('l100', .4);
  move('spring', 3); later(.5, () => facing(-1)); b.boulder.pop(.4, 0); await wait(.3);
  on('l101', 'pinig', () => { coin(0, [POOLM[0] - 2.0, 2.5, POOLM[1] + .8], inPool(2), 1.0, .8, plop(2)); later(.45, () => coin(1, [POOLM[0] - 1.2, 2.5, POOLM[1] + .2], [LAKE[0] + 1.6, .35, LAKE[1] + .05])); });
  await say1('l101', .4);
  const F = b.fount; on('l102', 'fontan', () => { pop('fount'); S.play('chime2', { gain: .6 }); }, -.25);
  on('l102', 'nor', () => { const P = pup.g.position; coin(2, [P.x - .2, 1.0, P.z], [F.g.position.x + .35, .5, F.g.position.z + .2], 1.2, .7, () => { S.play('splash', { gain: .3, rate: 1.7 }); F.push(.3); }); jump(pup); }); await say1('l102', .4);
  on('l103', 'taip', () => F.pop(0, 0), .1); on('l103', 'laim', () => { st.glint = 1; S.play('chime1', { gain: .6 }); });
  on('l103', 'audr', () => { S.play('pe-thunder-far', { gain: .1 }); st.storm.t = .35; later(1.5, () => { st.storm.t = 0; }); }); await say1('l103', .5); st.glint = 0;
}
async function p6(cold) {
  const b = st.by, pup = st.pup; S.loop('m-pef', .22, 1.4); day(EVE, 2.4); pupTo(ROW[0], -.75);
  turn(['g0', 'g1', 'g2', 'g3', 'g4', 'g5'], .13); move('forest', 3); await wait(1.4);
  await say1('l104', .2);
  Object.assign(b.oak.a, { k: 3, c: calm ? 2 * Math.sqrt(3) : 3.3 }); b.oak.pop(0); move('grove', 3.2); S.play('unfold', { rate: .62, gain: .8 }); later(1.75, () => S.play('thud', { gain: .55, rate: .8 })); await wait(3.4);
  move('trunk', 3); await wait(2.3);
  on('l105', 'penki', () => st.pups.forEach((q, i) => later(i * .2, () => { q.pop(); S.play('pop' + (1 + i % 3), { gain: .6, rate: 1 + i * .12 }); })), -.25);
  await say1('l105', .1); st.pups.forEach((q, i) => later(i * .15, () => { q.ears(-7); q.a.v += 1.2; })); pup.ears(-6); await wait(.55);
  on('l106', 'žmon', () => { st.pups.forEach((q, i) => q.pop(i * .07, 0)); later(.15, () => S.play('pop3', { gain: .45, rate: .8 })); }, -.15); /* his joke's five pups leave as the next line begins (HAL 24 Dec) */ on('l106', 'ąžuol', () => b.oak.push(.6)); await say1('l106', .3);
  await stroll(pup, FIRE[0] - 1.05, FIRE[1] + .55, .8, .25);
  move(() => TALL() ? UPF(FIRE[0] - .6, 0, FIRE[1] + .2, 7.2, .78, .1, .1) : ({ ...SH.fire(), w: 9.4, h: 9.4 * .5625 }), 3); day(NIGHT, 2.2); await wait(.3);
  on('l107', 'dega', () => { pop('hearth'); pop('flame', .15); st.fire.t = 1; S.loop('fire', .28, .6); S.play('chime3', { gain: .6 }); }, -.1);
  on('l107', 'senose', () => { put(b.man, FIRE[0] - tl(4.3, 3.1), FIRE[1] - .3); put(b.woman, FIRE[0] + tl(3.0, 2.2), FIRE[1] - .2); pop('man'); pop('woman', .25); }, -.1);
  on('l107', 'gerbia', () => { b.man.a.v += 1.6; later(.3, () => { b.woman.a.v += 1.6; }); S.play('pe-thunder-far', { gain: .15 }); }, -.1);
  await say1('l107', .4);
  move(() => TALL() ? UPF(FIRE[0] - 1.0, 0, FIRE[1] + .5, 3.0, .76, .09, -.06) : ({ tx: FIRE[0] - .75, ty: 1.0, tz: FIRE[1] + .5, el: .09, az: -.06, w: 4.5, h: 4.5 * .5625 }), 3); await wait(.3); on('l108', 'arti', /* his joke, close on him and the fire: the grown-ups wholly outside it (HAL: no one cut by the frame) */ () => later(0, () => stroll(pup, FIRE[0] - 1.6, FIRE[1] + .8, .6, .15))); on('l108', 'uodeg', () => pup.wag()); await say1('l108', .4);
}
async function p7(cold) {
  const b = st.by, pup = st.pup; if (cold) day(NIGHT, 9); st.fire.t = 0; S.loop('fire', 0, 1); pupTo(tl(-2.4, -1.5), 1.9); [b.oak.a.k, b.oak.a.c] = st.oakK;
  later(.8, () => { put(b.woman, 3.2, .6); put(b.man, tl(-4.7, -3.5), .3); }); turn(['stT1', 'stT2', 'fen1', 'fen2'], .15); move('temple', 3); await wait(1.6);
  on('l109', 'perkūn', () => STEPS.forEach((k, i) => later(i * .14, () => { pop(k); S.play('pop' + (1 + i % 3), { gain: .35, rate: .8 + i * .05 }); })), -.1); on('l109', 'namai', () => pop('woman'), -.1); await say1('l109', .3);
  on('l110', 'aukuras', () => { pop('altF'); st.altFire = 1; S.loop('fire', .24, .6); S.play('chime3', { gain: .5 }); });
  on('l110', 'dvylika', () => { pop('man'); STEPS.forEach((k, i) => later(i * .08, () => { b[k].a.v += .9; })); });
  await say1('l110', .3);
  move(() => { const P = pup.g.position; return TALL() ? UPF(P.x + 1.35, 0, P.z - .5, 4.8, .8, .1, -.06) : { tx: P.x + 1.6, ty: 1.75, tz: P.z - .3, el: .1, az: -.06, w: 7.6, h: 4.3 }; }, 3); await wait(.3); on('l111', 'aukštai', () => pup.ears(9)); await say1('l111', .5);
}
async function p8(cold) {
  const b = st.by, pup = st.pup; st.altFire = 0; S.loop('fire', 0, .8); S.loop('m-pef', 0, 1.4); S.loop('m-pet', .22, 1.4); day(DAY, 3); pupTo(tl(-3.2, -1.8), tl(1.6, 1.8));
  turn(['towHill', 'tower'], .2); move('cathedral', 3); await wait(1.2);
  on('l112', 'dabar', () => { pop('cat'); S.play('unfold', { rate: .8, gain: .7 }); }, -.1); on('l112', 'arkikatedr', () => b.cat.a.v += .8); await say1('l112', .4);
  move(face(), 3); await wait(.3); await say1('l113', .3);
  move('dig', 3); on('l114', 'archeolog', () => pop(b.arcK ? 'arcK' : 'arc')); on('l114', 'kasė', () => { pop('dig'); S.play('unfold', { rate: 1.1, gain: .6 }); }); on('l114', 'ugnis', () => { st.digGlow = 1; }); on('l114', 'aukuro', () => b.dig.a.v += 1);
  await say1('l114', .5); st.digGlow = 0;
}
async function p9(cold) {
  const b = st.by, pup = st.pup; S.loop('m-pet', 0, 1.4); S.loop('m-pe', .22, 1.4); pupTo(HOME[0], HOME[1]); day(DAY, 3);
  turn(HILLSET, .06); move('hillW', 3); await wait(1.4);
  on('l116', 'pradėj', () => { st.roll.set(tl(.22, .45)); st.roll.t = tl(.4, .58); b.storm2.drop(0, 0); st.storm.t = .3; }); await say1('l116', .3);
  flash(tl(5.3, 1.9), 4.2, -1.2, .85, 1); /* under its cloud (storm2 at x 14 - 21 roll), in front of it */ S.play('pe-thunder-far', { gain: .3 }); await wait(.8); move(face(), 3); await wait(.4);
  const n = b.name1; n.y = tl(2.1, 2.55); n.g.position.set(HOME[0] + tl(1.7, .1), n.g.position.y, HOME[1] - .1);
  on('l117', 'ausų', () => pup.ears(9)); on('l117', 'dunduli', () => { n.drop(0, 0); S.play('chime1', { gain: .7 }); }); await say1('l117', .3);
  on('l118', 'taip', () => { n.push(1); b.storm2.drop(0, 10); st.storm.t = 0; }); await say1('l118', .4);
  await say1('l119', .2);
  later(.3, () => move(() => { const P = pup.g.position; return TALL() ? UPF(P.x + 1.3, 0, P.z - .6, 5.4, .8, .09, -.05) : { tx: P.x + 2.4, ty: 2.45, tz: P.z - .6, el: .09, az: -.05, w: 10.8, h: 6.08 }; }, 3)); await wait(2.6);
  st.cartAt = { y: 3.9, drop: .95, z: -2.2, s: .64, near: .34 }; /* it comes in low, under the sun and over his card, and climbs over the pine; its rumble as loud as before (near) */ on('l120', 'teising', () => { st.cart.visible = true; st.ride = .24; st.rideV = st.rideGoal = .12; st.rumble = 1; }, -.2); /* in at the left edge as the answer begins (first viewer 24 Dec: it came a line late) */ await say1('l120', .5);
  st.rideGoal = .2; await say1('l121', .2); st.rumble = 0; S.loop('pe-rumble', 0, .5); await wait(2.6);
  on('l122', 'teising', () => { const X = HOME[0] + tl(5.6, 3.6); put(b.alkHill, X, -1.9); put(b.alkOak, X + .05, -1.88); b.alkHill.g.scale.setScalar(.7); b.alkOak.g.scale.setScalar(.5); b.alkOak.g.position.y = 1.5; pop('alkHill'); pop('alkOak', .3); }, -.2); await say1('l122', .5);
  st.cart.visible = false; day(EVE, 1.4); on('l123', 'dunduli', () => n.push(1)); await say1('l123', .4);
  move(face(), 3); await wait(.3); on('l124', 'auuu', () => pup.howl(1.2)); await say1('l124', .6); S.loop('m-pe', 0, 1); await wait(.8);
}

const cut0 = o => shot({ fov: 30, ...o }, true);
function only(ids) {
  const keep = new Set([...ids, 'r0', 'r1']);
  for (const f of st.flaps) { f.t = -1; f.onpop = null; const on = f === st.pup || keep.has(f.id); f.goal = on ? 1 : 0; f.a.set(on ? 1 : 0); }
  for (const h of st.hangs) { h.t = -1; const on = keep.has(h.id); h.goal = on ? 0 : 10; h.p.set(on ? 0 : 10); }
}
const skyAt = a => { dusk(a, 2.4); W.sky.a.set(a); };
const QGAP = .6;
const ask = id => { later(L[id]?.dur ?? 0, () => film().card(null)); return say1(id, QGAP); };
const hold = (o, k, v) => { const was = o[k]; (st.held ??= []).push(() => { o[k] = was; }); o[k] = v; };
const holdS = (o, v) => { const was = o.scale.clone(); (st.held ??= []).push(() => o.scale.copy(was)); o.scale.setScalar(v); };
async function reel() {
  const rows = RR.rows, ids = rows.map(l => l.id), q = ids[0], wrap = ids.at(-1), pup = st.pup;
  film().card(RR.q);
  await ({ short1: r1, short2: r2, short3: r3, teaser: r4 })[REEL](ids.slice(0, -1));
  st.onWrap?.(wrap); on(wrap, 'auuu', () => pup.howl(1.2)); on(wrap, 'visa', () => pup.wag()); await say1(wrap, 0);
  later(.3, () => film().card(RR.big, RR.small)); await wait(4);
  return film().end();
}
async function r1([a, b, c, d, e]) {
  const pup = st.pup; only(['bank1', 'bank2', 'bank3', 'ride']); skyAt(DAY); S.loop('m-pew', .22, .6); S.loop('pe-wind', .04, 1);
  [1, 2, 3].forEach(i => hold(st.by['bank' + i], 'y', st.by['bank' + i].y + 2.2)); st.rideY0 = 2.1;
  RIDE.splice(0, 2, -1.5, 1.7); st.onRide = 1; st.lift.set(1); st.land.set(0); put(pup, RIDE[0] + .05, RIDE[1] + .15, 7.3); holdS(pup.g, .62);
  const run = (u, v) => { st.cart.visible = true; st.rumble = 1; st.ride = u; st.rideV = st.rideGoal = v; st.hopC = .7; };
  st.cartAt = { y: 7.35, z: -1.9, s: .8, near: .3 }; run(.27 - (QGAP - .3) * .08, .08); later(.8 + QGAP - .3, () => { st.rideGoal = .019; }); /* the whole ride as before, QGAP - .3 s later, with the words after the question's longer pause */ const WIDE = UPF(-.2, 7.75, .5, 5.4, .6); /* in at the left briskly as he asks, then slow: whole over his head while he is named and rides, out at the right briskly after the thunder (the frame check: a puppet cut by an edge travels) */ cut0(WIDE); await wait(.5);
  on(a, 'važiuoja', () => pup.ears(7)); await ask(a);
  on(b, 'perkūnas', () => { st.hopC = .7; }); on(b, 'dunda', () => { S.play('pe-thunder-far', { gain: .2 }); pup.ears(-4); st.hopC = .7; });
  on(b, 'griaustinis', () => { const P = st.cart.position; flash(P.x - .5, P.y - 1.6, P.z + .1, .8); later(.22, () => S.play('pe-thunder', { gain: .45 })); later(.6, () => { st.rideGoal = .12; }); }, -.1); await say1(b, .35);
  move(face(.15, 3.0), 3); later(.4, () => facing(1)); await wait(.3);
  on(c, 'traukia', () => pup.ears(6)); on(c, 'arkliai', () => pup.wag()); await say1(c, .5);
  move(WIDE, 3); await wait(.3);
  on(d, 'kitose', () => { run(.26, .09); st.cartLoop = [.26, .72]; }, -.9); on(d, 'ožiai', () => { st.rideGoal = .03; st.hopC = .9; S.play('knock', { gain: .3, rate: 1.6 }); later(.18, () => S.play('knock', { gain: .25, rate: 1.8 })); }); await say1(d, .3);
  on(e, 'danguje', () => jump(pup)); on(e, 'debesys', () => { st.lookUp.t = .45; later(1.2, () => { st.lookUp.t = 0; }); }, -.2); await say1(e, .4);
  st.cartLoop = null; st.rideGoal = .1;
}
async function r2([a, b, c, d, e]) {
  const B = st.by, pup = st.pup, S2 = B.storm2, F = B.fount; only(['pines', 'pines2', 'storm2']); skyAt(DAY); S.loop('m-pef', .22, .6);
  poolAt(-3.15, 1.95, .9, 1, [0, 1]); put(B.pines, -4.4, -1.7); put(B.pines2, -1.0, -2.1);
  put(pup, -1.72, 2.45); holdS(pup.g, .74); st.faceS.set(-1); st.coins.forEach(c => c.m.scale.setScalar(.7));
  put(B.wom1, -3.55, 1.0); B.wom1.g.scale.setScalar(.86); put(F, -3.4, .8); holdS(F.g, .81);
  st.roll.set(.5); hold(S2, 'y', 6.5); hold(S2.g.position, 'z', -.6);
  const SPRING = UPF(-2.68, 0, 2.15, 3.5, .9, .34), TALL = UPF(-2.7, 0, 2.15, 4.2, .92, .2), NEAR = UPF(-2.2, 0, 2.3, 2.8, .9, .32); cut0(SPRING); await wait(.5);
  on(a, 'pinig', () => pup.ears(7)); await ask(a);
  on(b, 'šventi', () => { rip(st.pool, 0, 0, .62, 1, 2.2); S.play('splash', { gain: .22, rate: .8 }); }); on(b, 'mesdavo', () => pop('wom1'), -.5);
  on(b, 'pinigus', () => { B.wom1.a.v += 1.4; coin(0, [-3.45, .95, 1.15], inPool(5), .5, .7, plop(5)); }, -.2);
  on(b, 'dovana', () => { st.glint = 1; S.play('chime4', { gain: .5, rate: 1.5 }); }); await say1(b, .35);
  st.glint = 0; B.wom1.pop(.1, 0);
  on(c, 'monetas', () => pup.ears(6)); on(c, 'fontan', () => { pop('fount'); pup.wag(); S.play('chime2', { gain: .55 }); }, -.25); await say1(c, .3);
  on(d, 'taip', () => F.pop(0, 0), .1); on(d, 'seniau', () => move(TALL, 2.4), -.1);
  on(d, 'laim', () => S.play('chime1', { gain: .5 }));
  on(d, 'laim', () => { st.roll.t = .8; st.storm.t = .55; st.wind.t = .25; S.loop('pe-wind', .06, 1.2); }, .35);
  on(d, 'audros', () => { st.cfl = { t: 0, s: 1, d: .6 }; later(.15, () => S.play('pe-thunder-far', { gain: .14 })); }); await say1(d, .4);
  st.roll.t = 1.4; st.storm.t = 0; st.wind.t = 0; S.loop('pe-wind', 0, 1.5); await wait(.6);
  move(NEAR, 2.6); await wait(1.9);
  on(e, 'įmesiu', () => { const P = pup.g.position; coin(1, [P.x - .3, .95, P.z], inPool(4), .9, .7, plop(4)); }, -.1); on(e, 'sektųsi', () => jump(pup)); await say1(e, .35);
}
async function r3([a, b, c, d, e]) {
  const B = st.by, pup = st.pup, past = ['stT1', 'stT2', 'fen1', 'fen2'], today = ['cat', 'dig', 'arc']; only(['cat', 'towHill', 'tower', 'arc', 'dig']); skyAt(DAY); S.loop('m-pet', .22, .6);
  put(B.towHill, -3.0, -2.7); put(B.tower, -3.0, -2.68, 1.25); put(B.arc, 1.5, 2.2); B.arc.g.scale.setScalar(.66); put(B.stepF, .5, 2.05); put(pup, -.35, 2.5); holdS(pup.g, .62); st.faceS.set(1);
  const AS = .55, AX = 1.0, AZ = 1.4; STEPS.forEach((k, i) => { put(B[k], AX, AZ - i * .04, i * .24 * AS); B[k].g.scale.setScalar(AS); }); put(B.altF, AX, AZ - .5, 12 * .24 * AS); B.altF.g.scale.setScalar(AS); put(B.stT1, -1.7, -.4); put(B.stT2, 2.9, -.6); put(B.fen1, -.9, .3); put(B.fen2, 2.6, .3);
  const DIG3 = UPF(.43, 0, 2.2, 3.0, .84, .2), TEMPLE = UPF(.55, 0, 2.2, 3.3, .84, .1); cut0(DIG3); await wait(.5);
  on(a, 'stovėjo', () => pup.ears(7)); await ask(a);
  move(TEMPLE, 3); await wait(.2);
  on(b, 'perkūno', () => S.play('pe-thunder-far', { gain: .22 }));
  on(b, 'namai', () => { today.forEach(k => B[k].pop(0, 0)); S.play('unfold', { rate: .8, gain: .6 }); past.forEach((k, i) => pop(k, .2 + i * .12)); STEPS.forEach((k, i) => later(.3 + i * .1, () => pop(k))); later(1.5, () => pop('altF')); }, -.5);
  on(b, 'ugnis', () => { st.altFire = 1; S.loop('fire', .2, .6); }, -.1);
  on(b, 'dvylika', () => STEPS.forEach((k, i) => later(i * .06, () => { B[k].a.v += .9; }))); await say1(b, .35);
  on(c, 'kur', () => pup.ears(6)); await say1(c, .35);
  st.altFire = 0; S.loop('fire', 0, .6); B.altF.pop(0, 0); STEPS.slice().reverse().forEach((k, i) => B[k].pop(i * .04, 0)); past.forEach(k => B[k].pop(0, 0));
  later(.4, () => { today.forEach((k, i) => pop(k, i * .15)); S.play('unfold', { rate: .9, gain: .6 }); st.digging = 1; }); await wait(.9);
  move(DIG3, 3); await wait(.3);
  on(d, 'kasė', () => B.arc.push(.5)); on(d, 'rado', () => { st.digging = 0; pop('stepF'); S.play('chime3', { gain: .7 }); }, -.1); on(d, 'laiptel', () => { B.stepF.a.v += 1.2; jump(pup); }); await say1(d, .35);
  on(e, 'bažnyč', () => { st.lookUp.t = .35; later(1.6, () => { st.lookUp.t = 0; }); }, -.1); on(e, 'perkūno', () => S.play('pe-thunder-far', { gain: .18 })); on(e, 'namų', () => pup.ears(8)); await say1(e, .4);
}
async function r4([a, b, c, d, e, f]) {
  const B = st.by, pup = st.pup, n = B.name1, S1 = B.storm1, S2 = B.storm2, H = HOME; only([...HILLSET, 'storm1', 'storm2']); skyAt(DAY); S.loop('m-pe', .2, .6); S.loop('pe-wind', .04, 1);
  st.storm.set(.2); st.noSun = 1; st.roll.set(.5); hold(S1, 'y', 5.75); hold(S2, 'y', 8.6); put(pup, H[0], H[1]); holdS(pup.g, .62);
  put(B.man, H[0] - 1.0, H[1] - 1.0); put(B.woman, H[0] + 1.5, H[1] - .8); holdS(B.man.g, .75); holdS(B.woman.g, .75);
  const PC = [H[0] + .4, 4.6, .4]; hold(B.perkC.g.position, 'x', PC[0]); hold(B.perkC.g.position, 'z', PC[2]); hold(B.perkC, 'y', PC[1]); hold(B.perk.g.position, 'x', PC[0] + .1); hold(B.perk.g.position, 'z', PC[2] + .08); hold(B.perk, 'y', PC[1] + 2.515);
  hold(n, 'y', 1.72); holdS(n.m, .55); hold(n.g.position, 'x', H[0] + 1.0); hold(n.g.position, 'z', H[1] - .1);
  const HILL = UPF(H[0] + .25, 0, H[1], 3.6, .88, .14), SKY = UPF(PC[0] + .1, 4.3, PC[2], 4.4, .8, .06), NEAR = UPF(H[0] + .45, 0, H[1], 3.1, .9, .14); cut0(HILL); await wait(.5);
  later(.25, () => { st.lookUp.t = .45; }); on(a, 'perkūn', () => { st.cfl = { t: 0, s: 1 }; }); on(a, 'dundul', () => { st.lookUp.t = 0; }, .3); await ask(a);
  on(b, 'žmonės', () => { pop('man'); pop('woman', .25); }, -.2);
  on(b, 'griaust', () => { flash(H[0] + 1.2, 1.75, -2.5, .5, 1); later(.2, () => { S.play('pe-thunder', { gain: .55 }); pup.ears(7); B.man.a.v += 1.4; later(.15, () => { B.woman.a.v += 1.4; }); }); }, .1);
  on(b, 'perkūn', () => { B.perkC.drop(0, 0); B.perk.drop(.15, 0); S.play('chime3', { gain: .6 }); }, -.3); await say1(b, .3);
  move(SKY, 2.2); await wait(2.0);
  on(c, 'garsiai', () => { B.perk.push(.5); st.cfl = { t: 0, s: .8 }; S.play('pe-thunder-far', { gain: .14 }); }); await say1(c, .1);
  B.man.pop(0, 0); B.woman.pop(0, 0); B.perk.drop(.4, 10); B.perkC.drop(.6, 10); move(NEAR, 2.6); later(1.2, () => n.drop(0, 0)); await wait(2.1);
  on(d, 'dundulis', () => S.play('chime1', { gain: .6 }), -.1); on(d, 'dunda', () => { st.cfl = { t: 0, s: 1.1, d: .7 }; S.play('pe-thunder-far', { gain: .16 }); n.push(.5); }); await say1(d, .35);
  on(e, 'skamba', () => n.push(.6)); on(e, 'griaustinis', () => { flash(H[0] + 1.2, 1.75, -2.5, .4, 1); later(.2, () => S.play('pe-thunder-far', { gain: .2, rate: 1.1 })); pup.ears(7); }); await say1(e, .35);
  on(f, 'sugriaud', () => pup.ears(-5)); on(f, 'labas', () => { st.lookUp.t = .5; later(1.3, () => { st.lookUp.t = 0; }); }, -.2); on(f, 'dundul', () => { st.cfl = { t: 0, s: 1.1, d: .7 }; jump(pup); }); await say1(f, .4);
}
