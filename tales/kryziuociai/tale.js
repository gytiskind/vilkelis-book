import { toScreen } from '../../world.js'; import * as S from '../../sound.js'; import { wait, say } from '../../director.js'; import { walk } from '../../stagecraft.js'; import { still } from '../../engine.js';
import { stage } from '../../stage.js'; import * as mine from './data.js';

export const VID = [['kr-film', 'https://youtu.be/LLs8Fs4Oyb0', 'Kas tie kryžiuočiai?'], ['kr-s1', 'https://www.youtube.com/shorts/2BXRk7HIxUY', 'Keturiasdešimt pilių'], ['kr-s2', 'https://www.youtube.com/shorts/DakNjBDxCS4', 'Kas yra riteris?'], ['kr-s3', 'https://www.youtube.com/shorts/zJW2EAWgJKI', 'Vytauto gudrybė']];

const SHOTS = {
  wide: [{ tx: 0, ty: 3.45, tz: 1, el: .24, az: 0, w: 15, h: 11.2 }, { tx: 0, ty: 4.2, tz: 1, el: .3, az: 0, w: 9.2, h: 14.6 }],
  near: [{ tx: .6, ty: 2.3, tz: 1, el: .22, az: 0, w: 11, h: 7.4 }, { tx: .5, ty: 2.7, tz: 1, el: .26, az: 0, w: 7.4, h: 11 }]
};

const T = stage({
  id: 'kryziuociai', url: import.meta.url, mine, films: VID, shots: SHOTS, shared: ['a1'], late: ['kr2'], ground: { name: 'kr-ground', around: '#a9cf7c' }, ridges: ['kr-ridge1', 'kr-ridge2'], pup: { x: -2.3, z: 4.6, s: .62 },
  build({ st, add, hang }) {
    for (const [i, x, z, s] of [[0, -5.2, -1.4, 1], [1, 5.4, -1.7, 1.1], [2, 6.4, .4, .9], [3, -6.4, .5, 1.1]]) add('tree' + i, i % 2 ? 'fir-green' : 'birch', x, z, { s, tree: true, early: true });
    hang('cloud', 'cloud1', 2.4, 7.2, -1.6, { early: true, glow: .2 });
    add('castle', 'castle', .2, -1.1, { s: .9, k: 44 }); add('liet', 'kr-liet', -1.9, .2, { s: .95, glow: .3 }); add('knight', 'kr-knight', 2.5, .4, { s: .95, glow: .3 });
  },
  arrive() { T.st.came = 0; },
  progress: () => T.st.came,
  tap(x, y) { const { st } = T; if (st.game !== 'castle') return; const [a, b] = toScreen(st.by.castle.g, 0, 1, 0); if (Math.hypot(a - x, b - y) < 95) { st.came = 1; return true; } },
  key() { const { st } = T; if (st.game === 'castle') { st.came = 1; return true; } }
});
export const { st, SH, fetchAll, build, step, arrive, unfold, leave, gone, tap, grab, key, sounds, tex } = T; const { later, pop, put, look } = T;

export async function tell(from = 1) {
  S.loop('m-kr', .3); sounds(); const b = st.by, pup = st.pup;
  if (from <= 1) {
    later(.5, () => walk(pup, -1.4, 3.4, 1.2, .3)); later(1.0, () => { pop('castle'); S.play('thud', { gain: .5 }); }); later(2.2, () => { pop('liet'); S.play('pop2', { gain: .6 }); });
    await say('kr01', 'Lietuviai gynė savo kraštą. Jų pilys stovėjo Veliuonoje ir Kaune.'); await wait(.4);
  } else { pop('castle'); pop('liet'); put(pup, -1.4, 3.4); }
  if (from <= 2) {
    if (!still) look('near'); await wait(.6);
    await T.game('castle', { text: 'Paliesk pilį!', point: c => { const [x, y] = toScreen(b.castle.g, 0, 1, .1); return [x, y + Math.sin(c * 12.57) * 6]; }, done: () => st.came, auto: () => { st.came = 1; } });
    S.play('chime3'); b.castle.push(1); await wait(.4); pop('knight'); S.play('unfold', { gain: .6 }); await wait(1.0);
    await say('kr02', 'O kas tas riteris?', 'pup'); await wait(.3);
    await say('kr03', 'Riteris – tai senų laikų karys. Jis kovoja ir saugo.'); await wait(1);
  } else pop('knight');
  await T.ending();
}
