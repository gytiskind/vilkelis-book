let list;
const load = () => list ??= fetch('films.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null);
const own = u => /youtu\.be\/|[?&]v=|\/shorts\//.test(u || '');
export async function links(tale, door) {
  const V = tale?.VID; if (!V?.length || !door?.ep || V.fixed) return; const d = await load(); if (!d) return;
  const f = (d.films || []).find(x => x.ep === door.ep && x.youtube); V.fixed = 1;
  if (f) V[0] = [V[0][0], f.youtube, V[0][2] || f.title]; else if (!own(V[0][1])) V.splice(0, 1);
}
