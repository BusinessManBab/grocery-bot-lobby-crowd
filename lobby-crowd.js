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
// The lineup slots stand 0.3 m right of the platform centre; the heap shares that centre line.
const CENTRE_X = 0.3;
// The front row of the heap stands just behind the front lineup row (y = -1.35).
const FRONT_Y = -1.45;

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

const onPlatform = (x, y) => Math.hypot(x, y) < PLATFORM.radius - 0.12;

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

// Free space on the plate (meta px) the heap may fill.
export const DEFAULT_BOUNDS = { left: 720, right: 2160, top: 300 };

function frontX(target) {
  let lo = -6, hi = 6;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (project([mid, FRONT_Y, PLATFORM.top]).x < target) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

// Rows of a heap on a hex lattice: odd rows sit half a bot over, so every bot peeks out between
// the two in front of it, and each row climbs `peek` of a bot height (onto the baskets in front).
function heap(n, size, tune, m, centre) {
  const dx = m.w * size * tune.overlap;
  const dy = dx * 0.8;
  const base = project([centre, FRONT_Y, PLATFORM.top]);
  const k0 = scaleAt([centre, FRONT_Y, PLATFORM.top]);
  const step = m.hPx * k0 * size * tune.peek;
  const ppm = project([centre + 1, FRONT_Y, PLATFORM.top]).x - base.x;
  const botW = m.w * ppm * size * 1.05, botH = m.hPx * k0 * size;
  // Keep the silhouette about 0.42 as tall as it is wide.
  const fit = halfWidth => {
    const rows = Math.max(1, Math.round((2 * halfWidth * ppm * 0.42) / step));
    const lanes = [];
    for (let r = 0; r < rows; r++) {
      const t = rows > 1 ? r / rows : 0;
      const reach = halfWidth * Math.sqrt(1 - t * t), shift = r % 2 ? 0.5 : 0;
      const lane = [];
      for (let j = Math.ceil(-reach / dx - shift); j + shift <= reach / dx + 1e-9; j++) lane.push((j + shift) * dx);
      if (!lane.length) lane.push(shift * dx);
      lanes.push(lane);
    }
    return { rows, lanes, total: lanes.reduce((a, l) => a + l.length, 0) };
  };
  let lo = 0, hi = 12;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (fit(mid).total >= n) hi = mid; else lo = mid;
  }
  const shape = fit(hi);
  return { ...shape, dx, dy, step, base, width: 2 * hi * ppm + botW, height: (shape.rows - 1) * step + botH };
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
// meta px, k the sprite scale relative to the hero bot, depth sorts drawing (far first).
export function crowdLayout(n, meta, bounds = DEFAULT_BOUNDS) {
  if (n <= 0) return { spots: [], size: 0 };
  const m = botMetres(meta);
  const tune = crowdTuning(n);
  const centre = clamp(frontX((bounds.left + bounds.right) / 2), CENTRE_X - 1, CENTRE_X + 1);
  const maxW = bounds.right - bounds.left;
  // Largest bot size that still fits the free space.
  const fits = s => s.width <= maxW && s.height <= s.base.y - bounds.top;
  let size = tune.cap, shape = heap(n, size, tune, m, centre);
  if (!fits(shape)) {
    let lo = 0.05, hi = tune.cap;
    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2;
      if (fits(heap(n, mid, tune, m, centre))) lo = mid; else hi = mid;
    }
    size = lo;
    shape = heap(n, size, tune, m, centre);
  }
  const { lanes, dx, dy, step } = shape;
  const spots = [];
  lanes.forEach((lane, r) => {
    const y = FRONT_Y + r * dy;
    for (const offset of lane) {
      const i = spots.length;
      const x = centre + offset + (noise(i, 1) - 0.5) * dx * 0.16;
      const wy = y + (noise(i, 2) - 0.5) * dy * 0.3;
      const floor = onPlatform(x, wy) ? PLATFORM.top : 0;
      // Row 0 stands on the deck; the rows behind climb onto the bots in front.
      const front = project([x, FRONT_Y, onPlatform(x, FRONT_Y) ? PLATFORM.top : 0]).y;
      const z = r === 0 ? floor : liftTo(x, wy, front - r * step + (noise(i, 3) - 0.5) * step * 0.16, floor);
      const p = project([x, wy, z]);
      spots.push({
        x: p.x, y: p.y, depth: p.depth, row: r,
        k: scaleAt([x, wy, z]) * size * (0.95 + noise(i, 4) * 0.1),
        tilt: (noise(i, 5) - 0.5) * (r ? 14 : 8),
        grounded: z - floor < 0.04,
        rank: r * 1000 + Math.abs(offset),
      });
    }
  });
  spots.sort((a, b) => a.rank - b.rank);
  spots.length = n;
  return { spots, size, rows: lanes.length };
}
