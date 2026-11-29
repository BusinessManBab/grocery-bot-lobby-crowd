// Layout for a crowded lobby: past MAX_SHOWN bots the lineup turns into a heap of bots on the
// platform. Every position is solved in the world of the rendered lobby plate
// (tools/hero-render/render.py, bay_camera + mode=lobby), so bots stand on the deck in perspective.
// Pure functions only: lobby-crowd-view.js draws the result.

// bay_camera(): lens 46 mm on a 36 mm sensor, shift (-0.2, -0.02), looking from LOC at TARGET.
const LOC = [4.4, -13.6, 1.85];
const TARGET = [1.3, 0, 1.3];
const FOCAL = 46 / 36;
const SHIFT = [-0.2, -0.02];
// The hero bot of hero-meta.json (bot.*) was rendered standing here.
const HERO_AT = [0.55, -2.05, 0.13];
export const PLATFORM = { radius: 2.85, top: 0.13 };
// How far forward / back on the deck the heap may reach, as a share of the usable radius.
const MAX_FRONT = 0.82;
const MAX_BACK = 0.9;

const sub = (a, b) => a.map((v, i) => v - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const FORWARD = unit(sub(TARGET, LOC));
const RIGHT = unit(cross(FORWARD, [0, 0, 1]));
const UP = cross(RIGHT, FORWARD);

// World point -> pixel on the plate (meta.size, 2400 x 1350) plus its distance along the view axis.
export function project(p, size = [2400, 1350]) {
  const d = sub(p, LOC);
  const x = dot(d, RIGHT), y = dot(d, UP), z = dot(d, FORWARD);
  const [W, H] = size, aspect = W / H;
  return {
    x: (0.5 + FOCAL * x / z - SHIFT[0]) * W,
    y: (1 - (0.5 + FOCAL * y / z * aspect - SHIFT[1] * aspect)) * H,
    depth: z,
  };
}

const HERO_DEPTH = project(HERO_AT).depth;
// Sprite scale of a bot standing at p, relative to the hero sprite in hero-meta.json.
export const scaleAt = p => HERO_DEPTH / project(p).depth;

// Bot size in metres, measured from the hero sprite (base corners and head top).
function botMetres(meta) {
  const b = meta.bot;
  const ppm = project([HERO_AT[0] + 1, HERO_AT[1], HERO_AT[2]]).x - project(HERO_AT).x;
  return { w: (b.baseRight[0] - b.baseLeft[0]) / ppm, h: (b.base[1] - b.head[1]) / ppm, hPx: b.base[1] - b.head[1] };
}

// Small deterministic noise so a crowd looks the same on every refresh.
export function noise(i, salt) {
  let h = Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(salt + 7, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

// The more bots, the smaller and the tighter they huddle.
export function crowdTuning(n) {
  const crowd = Math.log10(Math.max(1, n / 11));
  return {
    cap: clamp(0.72 * (12 / Math.max(12, n)) ** 0.2, 0.2, 0.72),
    overlap: clamp(0.95 - 0.1 * crowd, 0.75, 0.95), // neighbour spacing as a share of a bot's width
    peek: clamp(0.66 - 0.04 * crowd, 0.58, 0.66), // share of a bot's height left showing above the row in front
  };
}

// Highest point on the plate (meta px) a bot's basket may reach.
export const DEFAULT_BOUNDS = { top: 300 };

// Rows of a heap on the podium, on a hex lattice: odd rows sit half a bot over, so every bot peeks
// out between the two in front of it, and each row climbs `peek` of a bot height onto the baskets
// in front. Every row is cut to the podium's chord at its depth, so all feet stay on the deck.
function podiumRows(n, size, tune, m, top) {
  const dx = m.w * size * tune.overlap, dy = dx * 0.8;
  const reach = PLATFORM.radius - m.w * size * 0.35 - 0.06;
  const chord = y => Math.sqrt(Math.max(0, reach * reach - y * y));
  const lane = (r, y) => {
    const shift = r % 2 ? 0.5 : 0, half = chord(y), list = [];
    for (let j = Math.ceil(-half / dx - shift); (j + shift) * dx <= half + 1e-9; j++) list.push((j + shift) * dx);
    return list;
  };
  for (let rows = 1; ; rows++) {
    // Centre the rows in use on the podium, so a small heap stands in the middle of the deck.
    const y0 = Math.max(-reach * MAX_FRONT, -(rows - 1) * dy / 2);
    if (y0 + (rows - 1) * dy > reach * MAX_BACK) return null;
    const lanes = Array.from({ length: rows }, (_, r) => lane(r, y0 + r * dy));
    if (lanes.reduce((a, l) => a + l.length, 0) < n) continue;
    const k0 = scaleAt([0, y0, PLATFORM.top]);
    const step = m.hPx * k0 * size * tune.peek;
    if (project([0, y0, PLATFORM.top]).y - (rows - 1) * step - m.hPx * k0 * size < top) return null;
    return { lanes, dx, dy, y0, step, chord };
  }
}

// World z at which a bot at (x, y) shows its base at screen height `target`.
function liftTo(x, y, target, floor) {
  let lo = floor, hi = floor + 12;
  if (project([x, y, lo]).y <= target) return lo;
  for (let i = 0; i < 32; i++) {
    const mid = (lo + hi) / 2;
    if (project([x, y, mid]).y > target) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

// Spots for n bots, best spot first (front and centre). x/y are the bot's base on the plate in
// meta px, k the sprite scale relative to the hero bot, depth sorts drawing (far first);
// world holds the base in metres (podium centre at 0, 0).
export function crowdLayout(n, meta, bounds = DEFAULT_BOUNDS) {
  if (n <= 0) return { spots: [], size: 0 };
  const m = botMetres(meta);
  const tune = crowdTuning(n);
  // Largest bot size whose heap fits on the podium and under the top of the free space.
  let size = tune.cap, shape = podiumRows(n, size, tune, m, bounds.top);
  if (!shape) {
    let lo = 0.03, hi = tune.cap;
    for (let i = 0; i < 20; i++) {
      const mid = (lo + hi) / 2;
      if (podiumRows(n, mid, tune, m, bounds.top)) lo = mid; else hi = mid;
    }
    size = lo;
    shape = podiumRows(n, size, tune, m, bounds.top) || podiumRows(n, size, tune, m, -Infinity);
  }
  const { lanes, dx, dy, y0, step, chord } = shape;
  const spots = [];
  lanes.forEach((lane, r) => {
    for (const offset of lane) {
      const i = spots.length;
      const wy = y0 + r * dy + (noise(i, 2) - 0.5) * dy * 0.3;
      const half = chord(wy);
      const wx = clamp(offset + (noise(i, 1) - 0.5) * dx * 0.16, -half, half);
      // Row 0 stands on the deck; the rows behind climb onto the bots in front.
      const front = project([wx, y0, PLATFORM.top]).y;
      const wz = r === 0 ? PLATFORM.top : liftTo(wx, wy, front - r * step + (noise(i, 3) - 0.5) * step * 0.16, PLATFORM.top);
      const p = project([wx, wy, wz]);
      spots.push({
        x: p.x, y: p.y, depth: p.depth, row: r,
        k: scaleAt([wx, wy, wz]) * size * (0.95 + noise(i, 4) * 0.1),
        tilt: (noise(i, 5) - 0.5) * (r ? 14 : 8),
        grounded: wz - PLATFORM.top < 0.04,
        world: [wx, wy, wz],
        rank: r * 1000 + Math.abs(offset),
      });
    }
  });
  spots.sort((a, b) => a.rank - b.rank);
  spots.length = n;
  return { spots, size, rows: Math.max(...spots.map(s => s.row)) + 1 };
}
