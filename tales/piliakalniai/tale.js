import { THREE, PIECES, piece, Spring, ss, mix, still } from '../../engine.js'; import { W, toScreen } from '../../world.js'; import * as S from '../../sound.js'; import { wait, until, say } from '../../director.js'; import { walk } from '../../stagecraft.js';
import { stage } from '../../stage.js'; import * as mine from './data.js';

export const VID = [['pk-film', 'https://www.youtube.com/@smalsusisvilkelis', 'Piliakalniai']];

const SHOTS = {
  wide: [{ tx: 0, ty: 3.45, tz: 1, el: .24, az: 0, w: 15, h: 11.2 }, { tx: 0, ty: 4.2, tz: 1, el: .3, az: 0, w: 9.2, h: 14.6 }],
  hill: [{ tx: 0, ty: 2.9, tz: -1.2, el: .17, az: 0, w: 9.6, h: 5.4 }, { tx: 0, ty: 1.9, tz: -1.1, el: .17, az: 0, w: 5.9, h: 6 }],
  ditch: [{ tx: -.3, ty: 2.8, tz: -1.3, el: .22, az: 0, w: 7.4, h: 4.4 }, { tx: .1, ty: 1.8, tz: -1.1, el: .22, az: 0, w: 4.4, h: 6 }],
  yard: [{ tx: 0, ty: 1.7, tz: .3, el: .2, az: 0, w: 8.4, h: 5.6 }, { tx: .1, ty: 2.7, tz: .8, el: .18, az: 0, w: 5.0, h: 8.6 }],
  top: [{ tx: .4, ty: 1.6, tz: -1.0, el: .46, az: 0, w: 12, h: 6.6 }, { tx: .3, ty: 2.4, tz: -.6, el: .42, az: 0, w: 6.2, h: 10 }],
  kern: [{ tx: 0, ty: 1.3, tz: 0, el: .26, az: 0, w: 8.8, h: 5.4 }, { tx: 0, ty: 2.4, tz: .8, el: .22, az: 0, w: 5.2, h: 8.6 }],
  dig: [{ tx: 0, ty: 1.0, tz: .8, el: .36, az: 0, w: 8.0, h: 5.0 }, { tx: 0, ty: 2.0, tz: 1.2, el: .32, az: 0, w: 5.0, h: 8.4 }],
  home: [{ tx: -.6, ty: .9, tz: 2.2, el: .2, az: 0, w: 6.0, h: 3.8 }, { tx: -.5, ty: 1.8, tz: 2.2, el: .2, az: 0, w: 3.8, h: 6.6 }]
};
const Wd = (a, b) => W.wide ? a : b, F0 = .35, MZ = -1.4, DZ = MZ + .07;
const flatOf = (name, at, z) => { const m = piece(name, { rows: 1, at, cast: false }); m.rotation.x = -Math.PI / 2; m.position.set(0, .015, z); m.visible = false; return m; };
const OPT = {
  id: 'piliakalniai', url: import.meta.url, mine, films: VID, shots: SHOTS, late: ['pk2'] /* every other sheet comes with the door and is on the graphics card before the story starts */, ground: { name: 'pk-ground', around: '#a9cf7c' }, ridges: ['pk-ridge1', 'pk-ridge2'], pup: { x: -2.3, z: 2.4, s: .62 },
  build({ st, add, hang }) {
    for (const [i, x, z, s, n] of [[0, -6.6, -1.6, 1.1, 'birch'], [1, 6.4, -1.8, 1.2, 'fir-green'], [2, -9.4, -.4, 1.2, 'lolly'], [3, 9.2, -.2, 1.1, 'birch'], [4, -5.6, 1.6, .8, 'bush'], [5, 5.8, 1.4, .8, 'bush']]) add('tree' + i, n, x, z, { s, tree: i < 4, early: true });
    for (const [i, x, z, s, n] of [[0, -2.5, 4.4, 1.0, 'bush'], [1, -1.4, 4.9, .85, 'daisy'], [2, 1.6, 4.8, .9, 'tulip'], [3, 2.6, 4.2, 1.0, 'bush'], [4, .2, 5.2, .75, 'daisy']]) add('fg' + i, n, x, z, { s, early: true, tree: true });
    hang('cloud', 'cloud1', -3.2, 7.4, -1.8, { early: true, glow: .1 }); hang('cloud2', 'cloud2', 4.0, 7.9, -2.2, { early: true, glow: .1 });
    add('mound', 'pk-mound', 0, MZ, { k: 36, glow: .2 }); add('bank', 'pk-bank', 0, MZ - .1, { k: 45, glow: .2 });
    add('fort', 'pk-fort', 0, MZ - .2, { k: 40, glow: .25 }); add('tower', 'pk-tower', 0, .2, { k: 50, glow: .25 });
    st.hills = [0, 1, 2, 3].map(i => add('h' + i, 'pk-hill', 0, 0, { k: 55, glow: .2 })); st.walls = [0, 1, 2, 3].map(i => add('w' + i, 'pk-wall', 0, 0, { k: 70, glow: .25 }));
    add('arch', 'pk-arch', 0, 0, { glow: .3 }); add('coin', 'pk-coin', 0, 0, { s: 1.3, k: 80, glow: .3 }); add('toy', 'pk-toy', 0, 0, { s: .95, k: 70, glow: .3 });
    st.ditch = piece('pk-ditch', { rows: 1, at: [0, 0], cast: false }); st.ditchOn = false; st.g.add(st.ditch); /* the ditch: a dark groove along the hill's top edge, in front of the bank */ st.river = flatOf('pk-river', [PIECES['pk-river'].w / 2, PIECES['pk-river'].h / 2], -1.6); st.g.add(st.river);
    st.earth = flatOf('pk-earth', [PIECES['pk-earth'].w / 2, PIECES['pk-earth'].h / 2], 1.15); st.earth.material.transparent = true; st.g.add(st.earth);
    st.ditchS = new Spring(0, 30, 8); st.climbS = new Spring(0, 30, 8);
  },
}; const T = stage(OPT);
const O = {
  arrive() {
    const { st } = T; st.prog = 0; st.raise = 0; st.span = 0; st.ditchS.set(0); st.open = 0; st.climb = 0; st.climbS.set(0); st.climbing = false; st.up = 0; st.upd = [0, 0, 0, 0]; st.brush = 0; st.at = 0; st.room = null;
    st.by.fort.o.keep = false; st.ditchOn = st.river.visible = st.earth.visible = false; st.earth.material.opacity = 1; st.pup.g.position.y = 0; S.hush(1);
  },
  step(dt) {
    const { st } = T; if (!st.ditch) return; const e = st.ditchS.step(dt); st.ditch.visible = !!st.ditchOn && e > .01; st.ditch.scale.set(Math.max(.001, e) * dLen() / PIECES['pk-ditch'].w, .42, 1); st.ditch.position.set(dX(), hillH() - .3, DZ);
    const c = st.climbS.step(dt); if (st.climbing) { const p = st.pup.g.position; p.y = Math.max(0, c) * topY(); p.x = st.by.tower.g.position.x + Math.sin(c * 40) * .03; }
    st.earth.material.opacity = 1 - ss(0, 1, st.brush) * .92;
  },
  progress: () => T.st.prog,
  tap(x, y) {
    const { st } = T, g = st.game;
    if (g === 'gate') { const [a, b] = gateAt(); if (Math.hypot(a - x, b - y) < Math.max(95, W.vw * .14)) { st.open = 1; return true; } }
    if (g === 'hills') { let k = -1, d = Math.max(90, W.vw * .2); for (let i = 0; i < 4; i++) { if (st.upd[i]) continue; const [a, b] = toScreen(st.g, HX(i), .4, HZ(i)), e = Math.hypot(a - x, b - y); if (e < d) { d = e; k = i; } } if (k >= 0) { hillUp(k); return true; } }
  },
  grab(x, y) { const h = O.grab1(x, y), g = T.st.game; return h && { move: (X, Y) => { if (T.st.game === g) h.move(X, Y); }, up: () => { if (T.st.game === g) h.up(); } }; },
  grab1(x, y) {
    const { st } = T, g = st.game, f = st.by.fort; if (!g) return null;
    if (g === 'raise') { const [a, b] = toScreen(f.g, 0, .5, 0); if (Math.abs(a - x) > Math.max(170, W.vw * .4) || Math.abs(b - y) > Math.max(150, W.vh * .2)) return null; const r0 = st.raise, y0 = y; let n0 = Math.floor(r0 * 4); return { move(X, Y) { st.raise = Math.min(1, Math.max(0, r0 + (y0 - Y) / (W.vh * .28))); f.t = -1; f.goal = 1; f.a.set(mix(F0, 1, st.raise)); st.prog = Math.round(st.raise * 10); const n = Math.floor(st.raise * 4); if (n > n0) S.play('knock', { gain: .35, rate: .8 + n * .12 }); n0 = n; }, up() { if (st.raise < .8) { st.raise = 0; f.goal = 1; f.a.t = F0; } else { st.raise = 1; f.goal = 1; f.a.t = 1; } } }; }
    if (g === 'ditch') { const s0 = st.span, x0 = x, len = Math.abs(toScreen(st.g, dX() + dLen(), hillH(), DZ)[0] - toScreen(st.g, dX(), hillH(), DZ)[0]); return { move(X) { const n = Math.min(1, Math.max(s0, s0 + (X - x0) / len)); if (Math.floor(n * 6) !== Math.floor(st.span * 6)) S.play('thud', { gain: .3, rate: 1.2 + n * .4 }); st.span = n; st.ditchS.set(n); st.prog = Math.round(n * 10); }, up() { if (st.span < .9) { st.span = Math.max(0, st.span - .25); st.ditchS.t = st.span; } else { st.span = 1; st.ditchS.t = 1; } } }; }
    if (g === 'climb') { const [a, b] = toScreen(st.pup.g, 0, .5, 0); if (Math.hypot(a - x, b - y) > Math.max(150, W.vw * .3)) return null; const c0 = st.climb, y0 = y, t = st.by.tower.g, len = Math.abs(toScreen(t, 0, 0, 0)[1] - toScreen(t, 0, 2.55, 0)[1]); let n0 = Math.floor(c0 * 8); return { move(X, Y) { st.climb = Math.min(1, Math.max(0, c0 + (y0 - Y) / len)); st.climbS.set(st.climb); st.prog = Math.round(st.climb * 10); const n = Math.floor(st.climb * 8); if (n > n0) S.play('knock', { gain: .3, rate: 1 + n * .08 }); n0 = n; }, up() { if (st.climb < .9) { st.climb = Math.max(0, st.climb - .3); st.climbS.t = st.climb; } else { st.climb = 1; st.climbS.t = 1; } } }; }
    if (g === 'brush') { const [a, b] = toScreen(st.g, EX(), 0, 1.15); if (Math.hypot(a - x, b - y) > Math.max(170, W.vw * .32)) return null; let px = x, py = y; return { move(X, Y) { brushBy(Math.hypot(X - px, Y - py) / (W.vw * 1.6)); px = X; py = Y; }, up() { } }; }
    return null;
  },
  key() { const { st } = T, g = st.game, f = st.by.fort; if (g === 'raise') { st.raise = 1; f.t = -1; f.goal = 1; f.a.t = 1; return true; } if (g === 'ditch') { st.span = 1; st.ditchS.t = 1; return true; } if (g === 'gate') { st.open = 1; return true; } if (g === 'climb') { st.climb = 1; st.climbS.t = 1; return true; } if (g === 'hills') { hillUp(); return true; } if (g === 'brush') { brushBy(.34); return true; } },
  leave() { const { st } = T; st.climbing = false; st.ditchOn = st.river.visible = st.earth.visible = false; st.by.fort.o.keep = false; }
}; Object.assign(OPT, O);
export const { st, SH, fetchAll, step, arrive, unfold, leave, gone, tap, grab, key, sounds, tex } = T; const { later, put, look, hop } = T;
const BK = { bkYard: 'pk-bk-yard', bkOld: 'pk-bk-old', bkToday: 'pk-bk-today', bkDig: 'pk-bk-dig' };
export async function build(parent, stripes) { await T.build(parent, stripes); if (st.by.bkYard) return; for (const [k, name] of Object.entries(BK)) T.add(k, name, 0, -2.7, { k: 36, glow: .2 }); }
function room(k) { st.room = k; for (const n in BK) { const f = st.by[n]; if (n === k) f.g.scale.setScalar(Wd(1.2, 1)); /* the wide table sees more of the sides */ f.pop(n === k ? .15 : 0, n === k ? 1 : 0); } if (k) S.play('unfold', { rate: 1.1, gain: .6 }); }
const MS = () => Wd(1, .6), hillH = () => 2.27 * MS(), FS = () => Wd(1, .55), FX = () => Wd(0, .3), PX = () => Wd(-2.7, -1.45);
const dX = () => Wd(-2.15, -1.05), dLen = () => Wd(4.6, 2.75), topY = () => 2.55 * st.by.tower.g.scale.x - .05;
const HX = i => Wd([-3.0, -1.0, 1.0, 3.0][i], [-1.75, -.6, .6, 1.75][i]), HZ = i => [.1, -.5, -.1, -.6][i], HS = () => Wd(1.0, .74), EX = () => Wd(.2, .1);
const gateAt = () => toScreen(st.by.fort.g, -.04, 2.25, .05);
Object.assign(st, { dX, dLen, gateAt, HX, HZ, EX, hillH, DZ });

const nextHill = () => Math.max(0, st.upd.indexOf(0));
function hillUp(i = nextHill()) { const { st } = T; if (st.up >= 4 || st.game !== 'hills' || st.upd[i]) return; st.upd[i] = 1; st.up++; const h = st.hills[i], w = st.walls[i]; st.prog = st.up; h.pop(); w.pop(.25); S.play('pop' + (1 + i % 3), { gain: .6, rate: .9 + i * .07 }); later(.25, () => S.play('knock', { gain: .3, rate: 1.3 })); S.play('chime' + (1 + i % 4), { gain: .35 }); }
function brushBy(d) { const { st } = T, b0 = st.brush; st.brush = Math.min(1, st.brush + d); st.prog = Math.round(st.brush * 12); if (Math.floor(st.brush * 6) > Math.floor(b0 * 6)) S.play('straw', { gain: .4, rate: 1 + st.brush * .3 }); }
function hillsAt(s = HS()) { st.hills.forEach((h, i) => { put(h, HX(i), HZ(i)); h.g.scale.setScalar(s); put(st.walls[i], HX(i) + .06 * s, HZ(i) - .04, .95 * s); /* behind its hill, its foot hidden by the hill's top */ st.walls[i].g.scale.setScalar(s); }); }

export async function tell(from = 1) {
  S.loop('m-day', 0, 1.2); S.loop('m-pk', .3); sounds(); const b = st.by, pup = st.pup, f = b.fort;
  b.fg1.pop(0, W.wide ? 1 : 0);
  const hillUp_ = () => { put(b.mound, 0, MZ); b.mound.g.scale.setScalar(MS()); b.mound.pop(); }, fortAt = () => { put(f, FX(), MZ - .2, hillH() - .35); f.g.scale.setScalar(FS()); put(b.bank, FX(), MZ - .1, hillH() - .12); b.bank.g.scale.setScalar(Wd(.95, .5)); },
    pupHome = () => { put(pup, PX(), MZ - .05, hillH() - .02); pup.g.scale.x = .62; };
  if (from <= 1) {
    look('hill', 1); room(null); hillUp_(); pupHome(); fortAt();
    await wait(.6); await say('pk01', 'Labas, Vilkeli! Šiandien esame ant aukšto žalio kalno prie upės.'); await wait(.3);
    pup.ears(6); await wait(.6); await say('pk02', 'Mmm, žole kvepia! O viršus lygus, kaip stalas.', 'pup');
    await wait(.3); for (const d of [0, .45]) later(d, () => { pup.push(.5); S.play('knock', { gain: .55, rate: .75 }); }); await wait(1.3);
    await say('pk03', 'Keliaukime į labai senus laikus!'); await wait(.2);
    f.o.keep = true; f.t = -1; f.goal = 1; f.a.t = F0; S.play('unfold', { rate: 1.3, gain: .4 });
    await T.game('raise', { text: 'Pakelk seną pilį!', point: c => { const [x, y] = toScreen(f.g, 0, 1.0, 0), e = ss(.1, .85, c); return [x, y - e * W.vh * .2]; }, done: () => f.a.x > .97 && st.raise >= 1, after: 7, auto: dt => { st.raise = Math.min(1, st.raise + dt * .4); f.t = -1; f.goal = 1; f.a.t = mix(F0, 1, st.raise); } });
    f.o.keep = false; W.shake = .2; S.play('thud', { gain: .5 }); S.play('chime4'); await wait(1.0); /* one quiet second after the big moment */
    later(3.6, () => f.push(.4)); await say('pk04', 'Štai tas pats kalnas, tik labai seniai. Ant jo stovi pilis.'); await wait(.3);
    pup.hop(); await wait(1.0);
  } else { hillUp_(); pupHome(); fortAt(); f.pop(); look('hill'); }
  if (from <= 2) {
    look('ditch', .8); await wait(.4);
    later(3.3, () => { f.push(.6); S.play('knock', { gain: .35 }); }); later(6.2, () => { b.bank.pop(); S.play('thud', { gain: .45, rate: .7 }); }); later(7.4, () => b.bank.push(.5)); await say('pk06', 'Aplink pilies kiemą stovi aukšta medinė siena. Prie sienos žmonės supylė pylimą. Pylimas – tai ilga aukšta žemių krūva.'); await wait(.2);
    st.ditchOn = true; await say('pk07', 'O prieš tą žemių krūvą jie iškasė gilų griovį.'); await wait(.2);
    await T.game('ditch', { text: 'Iškask griovį!', point: c => { const e = ss(.1, .85, c), [x, y] = toScreen(st.g, dX() + e * dLen(), hillH() - .1, DZ); return [x, y]; }, done: () => st.ditchS.x > .97 && st.span >= 1, after: 7, auto: dt => { st.span = Math.min(1, st.span + dt * .35); st.ditchS.t = st.span; } });
    S.play('chime3'); await wait(.8);
    { const p = pup.g.position, x0 = p.x; pup.ears(-3); await wait(.4); pup.hop(); const far = dX() + .2 - x0; let t = 0; await until(dt => { t = Math.min(1, t + dt / .5); p.x = x0 + Math.sin(t * Math.PI) * far; return t >= 1; }); /* he lands on the ditch's near end and falls back */ p.x = x0; pup.push(-.6); S.play('thud', { gain: .35, rate: .8 }); pup.ears(-7); await wait(.6);
      await say('pk08', 'Hop! Oi, per griovį neperšoksiu. Per platus!', 'pup'); await wait(.3); }
    pup.hop(); await wait(.8); await say('pk10', 'Pilis ir kalnas – piliakalnis!', 'pup'); await wait(.6);
  } else { st.span = 1; st.ditchS.set(1); st.ditchOn = true; b.bank.pop(); look('ditch'); }
  if (from <= 3) {
    await say('pk11', 'Užeikime pro vartus į pilies kiemą.'); await wait(.2);
    await T.game('gate', { text: 'Paliesk vartus!', point: c => { const [x, y] = gateAt(); return [x, y + Math.sin(c * 12.57) * 8]; }, done: () => st.open, after: 7, auto: () => { st.open = 1; } });
    f.push(.8); S.play('turn', { rate: 1.2 }); S.play('chime2', { gain: .5 }); await wait(.5);
  }
  if (from <= 4) {
    ['fort', 'bank', 'mound'].forEach((k, i) => b[k].pop(i * .06, 0)); pup.pop(0, 0); st.ditchOn = false; room('bkYard'); look('yard', .8); await wait(.6);
    const tw = b.tower; put(tw, Wd(1.6, 1.1), .2); tw.g.scale.setScalar(Wd(1, .9)); tw.pop(.3); later(.3, () => S.play('pop2')); put(pup, Wd(-1.8, -1.2), 2.2); pup.g.scale.x = .62; pup.pop(.2);
    later(1.2, () => walk(pup, tw.g.position.x, .45, 1.6, .15)); await say('pk15', 'O dabar užlipkime į bokštą. Iš jo žmonės žiūrėdavo toli aplink, ar neateina priešai.'); await wait(.2);
    st.climbing = true; st.climbS.set(0);
    await T.game('climb', { text: 'Padėk Vilkeliui užlipti!', point: c => { const e = ss(.1, .85, c), [x, y] = toScreen(tw.g, 0, .3 + e * 2.2, .3); return [x, y]; }, done: () => st.climbS.x > .97 && st.climb >= 1, after: 7, auto: dt => { st.climb = Math.min(1, st.climb + dt * .3); st.climbS.t = st.climb; } });
    S.play('chime4'); room(null); hillsAt(.5); st.hills.forEach((h, i) => { put(h, Wd([-4.2, -1.6, 2.6, 5.0][i], [-2.4, -.9, .9, 2.4][i]), -2.3 - (i % 2) * .3); h.pop(.4 + i * .15); }); st.river.visible = true; look('top', .7); await wait(1.6);
    await say('pk16', 'Matau upę! Ir dar daug kalnų toli toli!', 'pup'); await wait(.5); pup.hop(); await wait(1.2);
  }
  { st.climbing = false; pup.pop(0, 0); ['tower', 'bank', 'mound'].forEach(k => b[k].pop(0, 0)); st.hills.forEach((h, i) => h.pop(i * .05, 0)); st.river.visible = false; f.pop(0, 0); st.ditchOn = false; }
  if (from <= 5) {
    room('bkOld'); look('kern', .8); await wait(.5); put(pup, Wd(-3.4, -1.7), Wd(2.2, 2.6)); pup.g.scale.x = .62; pup.pop(.1); hillsAt();
    await say('pk17', 'Dabar esame Kernavėje, prie Neries upės. Tai vienas pirmųjų Lietuvos miestų.'); await wait(.2);
    await T.game('hills', { text: 'Iškelk kalnus!', point: c => { const [x, y] = toScreen(st.g, HX(nextHill()), .4, HZ(nextHill())); return [x, y - Math.abs(Math.sin(c * 12.57)) * 18]; }, done: () => st.up >= 4, after: 7, auto: dt => { st.at = (st.at || 0) + dt; if (st.at > .9) { st.at = 0; hillUp(); } } });
    await wait(1.0);
    for (const [d, i] of [[.14, 0], [.98, 1], [2.22, 2], [2.5, 3]]) later(d, () => { st.hills[i].a.v += 2.5; st.walls[i].a.v += 2; S.play('pop' + (1 + i % 3), { gain: .4, rate: 1.2 }); });
    await say('pk18', 'Kalnas, kalnas, dar kalnas! Kaip kupranugario kupros!', 'pup'); await wait(.3); pup.hop(); await wait(.9);
    later(1.9, () => room('bkToday')); later(4.6, () => { st.walls.forEach((w, i) => w.pop(i * .15, 0)); S.play('unfold', { rate: .8, gain: .5 }); }); later(6.1, () => hop(['h0', 'h1', 'h2', 'h3'], .2));
    await say('pk20', 'Liko piliakalniai. Štai Kernavė šiandien. Medinių pilių nebėra, o žali kalnai stovi iki šiol.'); await wait(1.0);
  }
  {
    st.hills.forEach((h, i) => h.pop(i * .05, 0)); st.walls.forEach(w => w.pop(0, 0)); room('bkDig'); look('dig', .8); await wait(.6);
    put(pup, Wd(-2.4, -1.5), Wd(2.4, 2.6)); pup.g.scale.x = .62; pup.pop(.1); put(b.arch, Wd(2.3, 1.5), -.1); b.arch.m.scale.x = -1; b.arch.pop(.2); later(.2, () => S.play('pop1'));
    st.earth.position.x = EX(); st.earth.scale.setScalar(Wd(1, .85)); st.earth.visible = true; st.brush = 0; put(b.coin, EX() - .5, 1.15); put(b.toy, EX() + .5, 1.1); b.toy.m.scale.x = -1;
    later(.6, () => b.arch.push(.4)); await say('pk22', 'Štai archeologė. Archeologai – tai žmonės, kurie kasa žemę ir ieško senų daiktų.'); await wait(.3);
    await T.game('brush', { text: 'Nuvalyk žemę!', point: c => { const [x, y] = toScreen(st.g, EX(), 0, 1.15), a = c * Math.PI * 4; return [x + Math.sin(a) * W.vw * .12, y + Math.cos(a * .5) * 10]; }, done: () => st.brush >= 1, after: 7, auto: dt => brushBy(dt * .3) });
    st.earth.visible = false; b.coin.pop(); b.toy.pop(.3); S.play('chime4'); S.play('star', { gain: .4 }); await wait(1.2);
    later(11.4, () => { b.coin.a.v += 3; S.play('chime1', { gain: .4 }); }); later(12.9, () => { b.toy.a.v += 3; S.play('chime3', { gain: .4 }); });
    await say('pk25', 'Visokių senų daiktų! Ten, kur seniau stovėjo pilys, jie randa strėlių ir molinių indų. O Vilniuje, senoje pilyje, rado senovinių monetų. Ir net žaislų!'); await wait(.4);
    await walk(b.toy, pup.g.position.x + .9, pup.g.position.z - .1, 1.4, .18); pup.hop(); await wait(.9);
    await say('pk26', 'Žaislų! Vadinasi, ir seniau vaikai žaidė!', 'pup'); await wait(.3); b.toy.a.v += 3; later(.2, () => pup.wag()); await wait(1.0);
  }
  { ['arch', 'coin', 'toy'].forEach((k, i) => b[k].pop(i * .06, 0)); pup.pop(0, 0); room(null); look('hill', .8); await wait(.4); hillUp_(); await wait(.5); put(pup, Wd(-.8, -.5), MZ - .05, hillH() - .02); pup.g.scale.x = .62; pup.pop(.1); await wait(.4); }
  pup.hop(); await wait(.9); later(2.2, () => pup.howl(1.0)); await say('pk28', 'Iki kito karto, smalsuoli! Auuu!', 'pup'); await wait(1.0);
  await T.ending();
}
