// PLACEHOLDER. This picture only stands in for how the big screens will really look. It is NOT the
// match: it is drawn here from the town's static data, not from the game, so it shows no trucks, no
// players and none of the match's own state, and its colours and markers only roughly follow the game
// view. The real screen should show the match itself at its start (a frame from the game's own
// renderer or replay, or a still the server makes when the match starts); replace matchStart() then.
//
// What it draws: the town's game map before the first order (water, parks, the roads, the homes
// waiting for their groceries and the shops) from game-map.json and shop-sites.json (coordinates in
// degrees times 1e5), once per town, into a picture (an object URL); null if the town's data is
// missing.

const cache = new Map();

export function matchStart(base, town, { width = 960, height = 540 } = {}) {
  if (!town || typeof fetch !== 'function') return Promise.resolve(null);
  const key = `${base}${town}`;
  if (!cache.has(key)) cache.set(key, draw(base, town, width, height).catch(() => null));
  return cache.get(key);
}

const json = url => fetch(url).then(res => (res.ok ? res.json() : null)).catch(() => null);

// PLACEHOLDER drawing (see the top of this file): an approximation from static town data.
async function draw(base, town, W, H) {
  const [map, shops] = await Promise.all([json(`${base}${town}/game-map.json`), json(`${base}${town}/shop-sites.json`)]);
  if (!map?.bounds) return null;
  // The whole playing area in the picture: every home and every shop, with a margin round them.
  const spots = [...(map.homes || []), ...(shops?.sites || []).map(site => site.coordinates).filter(c => typeof c?.[0] === 'number').map(([lon, lat]) => [lon * 1e5, lat * 1e5])];
  const [b0, b1, b2, b3] = map.focus || map.bounds;
  const xs = spots.length ? spots.map(p => p[0]) : [b0, b2], ys = spots.length ? spots.map(p => p[1]) : [b1, b3];
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  // Degrees east shrink with the latitude: scale them to match degrees north.
  const kx = Math.cos((y0 + y1) / 2 / 1e5 * Math.PI / 180);
  const scale = Math.min(W / ((x1 - x0) * kx || 1), H / ((y1 - y0) || 1)) / 1.18;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const X = x => W / 2 + (x - cx) * kx * scale, Y = y => H / 2 - (y - cy) * scale;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#efece3';
  g.fillRect(0, 0, W, H);
  const shape = flat => { g.beginPath(); for (let i = 0; i + 1 < flat.length; i += 2) (i ? g.lineTo : g.moveTo).call(g, X(flat[i]), Y(flat[i + 1])); };
  g.fillStyle = '#d6e2c4';
  for (const area of map.green || []) { shape(area); g.closePath(); g.fill(); }
  g.fillStyle = '#8fc4cf';
  for (const area of map.water || []) { shape(area); g.closePath(); g.fill(); }
  // Roads: a casing, then the road; the main roads wider and warmer.
  g.lineCap = g.lineJoin = 'round';
  const u = W / 960;
  for (const [kind, casing, fill, width] of [['lane', '#d9d3c5', '#ffffff', 1.4], ['street', '#d9d3c5', '#ffffff', 1.8], ['major', '#cfae74', '#ffe7a8', 3.4]]) {
    const lines = map.roads?.[kind] || [];
    for (const [colour, w] of [[casing, width + 1.6], [fill, width]]) {
      g.strokeStyle = colour;
      g.lineWidth = w * u;
      for (const line of lines) { shape(line); g.stroke(); }
    }
  }
  // The homes waiting for their groceries, and the shops.
  g.fillStyle = '#7a6a5c';
  for (const [x, y] of map.homes || []) g.fillRect(X(x) - 2.5 * u, Y(y) - 2.5 * u, 5 * u, 5 * u);
  for (const site of shops?.sites || []) {
    const [lon, lat] = site.coordinates || [];
    if (typeof lon !== 'number') continue;
    const sx = X(lon * 1e5), sy = Y(lat * 1e5), r = 7 * u;
    g.fillStyle = '#ffffff';
    g.beginPath(); g.roundRect(sx - r - 2 * u, sy - r - 2 * u, 2 * r + 4 * u, 2 * r + 4 * u, 4 * u); g.fill();
    g.fillStyle = '#c8102e';
    g.beginPath(); g.roundRect(sx - r, sy - r, 2 * r, 2 * r, 3 * u); g.fill();
  }
  const blob = await new Promise(done => c.toBlob(done, 'image/png'));
  return blob ? URL.createObjectURL(blob) : null;
}
