// Act IV: where people stand outside Nyvik Tidende. Positions are given relative to the house
// (side = metres along the front from the door; out = metres in front
// of the wall), so nobody ends up inside the wall whichever way the house is turned.
export function byNewspaper(G, id, side, out) {
  const b = G.village.buildings.avis, n = G.cast.get(id);
  const doorX = -7 * 0.22, front = 5.5 / 2;            // as in town.js: house({ w: 7, d: 5.5 }), door at -w * 0.22
  const p = b.loc(doorX + side, front + out), f = b.loc(doorX, front + 4);
  n.place(p.x, p.z); n.face(f.x, f.z);
  return n;
}
