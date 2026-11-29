// Layout for a crowded lobby: past MAX_SHOWN bots the lineup turns into a parade that starts wide on
// the podium and marches back, thinner and thinner, into the dark behind it. Every position is
// solved in the world of the rendered lobby plate (tools/hero-render/render.py, bay_camera +
// mode=lobby), so bots stand on the deck or the floor in perspective. Pure functions only:
// lobby-crowd-view.js draws the result.

// bay_camera(): lens 46 mm on a 36 mm sensor, shift (-0.2, -0.02), looking from LOC at TARGET.
const LOC = [4.4, -13.6, 1.85];
const TARGET = [1.3, 0, 1.3];
const FOCAL = 46 / 36;
const SHIFT = [-0.2, -0.02];
// The hero bot of hero-meta.json (bot.*) was rendered standing here.
const HERO_AT = [0.55, -2.05, 0.13];
export const PLATFORM = { radius: 2.85, top: 0.13 };
// The parade starts on the front half of the podium and heads for this point on the horizon
// (plate px): the open dark ground left of the shop. Straight back (+y) would end behind the shop.
const START_Y = -1.25;
const VANISH_X = 1560;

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

// The more bots, the smaller they get. Each row stands far enough back to show its faces over the
// row in front and sits in the gaps of that row; each row is narrower than the one before.
export function crowdTuning(n) {
  return {
    cap: clamp(0.7 * (12 / Math.max(12, n)) ** 0.22, 0.12, 0.7),
    spacing: 1.4, // neighbour distance as a share of a bot's width: the gaps the next row looks through
    peek: 0.3, // each row's base rises this share of a bot height above the row in front, on screen
    split: 1.7, // two bots share a gap once it is this many spacings wide for the current bot size
    taper: -0.3, // row width on the ground follows distance ** -taper; on screen it still narrows
    minPx: 7, // smallest bot height on the plate (px) at the back of the parade
  };
}

// Highest point on the plate (meta px) a bot's basket may reach.
export const DEFAULT_BOUNDS = { top: 300 };

// Unit direction on the ground whose vanishing point lands on VANISH_X.
const AXIS = (() => {
  let lo = -1.2, hi = 0.6;
  for (let i = 0; i < 50; i++) {
    const a = (lo + hi) / 2;
    if (project([Math.sin(a) * 1e5, START_Y + Math.cos(a) * 1e5, 0]).x < VANISH_X) lo = a; else hi = a;
  }
  const a = (lo + hi) / 2;
  return { along: [Math.sin(a), Math.cos(a)], across: [Math.cos(a), -Math.sin(a)] };
})();
const at = (s, t) => [AXIS.along[0] * s + AXIS.across[0] * t, START_Y + AXIS.along[1] * s + AXIS.across[1] * t];

// Distance along the parade whose centre line shows its base at screen height `target`, standing
// at height z (the deck or the floor).
function stepTo(target, from, z) {
  let lo = from, hi = from + 400;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (project([...at(mid, 0), z]).y > target) lo = mid; else hi = mid;
  }
  return hi;
}

// Rows of the parade for bots of `size`, or null when n bots do not fit before they get too small.
// Rows are solved on screen: each row stands far enough back to rise `peek` of a bot height over
// the row in front, and each bot stands in a gap of that row. Where the gaps have grown wide for
// the smaller bots further back, two bots share a gap, so the tail stays a crowd.
function paradeRows(n, size, tune, m, top) {
  const dx = m.w * size * tune.spacing;
  const halfFoot = m.w * size * 0.5;
  const front = PLATFORM.radius - halfFoot - 0.05;
  const width0 = 2 * Math.sqrt(front * front - START_Y * START_Y);
  const d0 = project([...at(0, 0), PLATFORM.top]).depth;
  const ground = (s, t) => { const [x, y] = at(s, t); return Math.hypot(x, y) < PLATFORM.radius ? PLATFORM.top : 0; };
  const screenX = (s, t) => project([...at(s, t), ground(s, t)]).x;
  const rows = [];
  let placed = 0, prev = null, prev2 = null;
  while (placed < n) {
    let s = 0;
    if (prev) {
      // Stand on the deck if the whole row fits there; once any bot of the row is on the floor,
      // space the row for the floor so those bots still rise clear of the row in front.
      // Peek over the row in front, and over the baskets of the row two ahead (the same column).
      const target = Math.min(prev.base - tune.peek * prev.px, prev2 ? prev2.base - 0.7 * prev2.px : Infinity);
      s = stepTo(target, prev.s + 1e-3, PLATFORM.top);
      const deck = t => ground(s, t) > 0;
      if (!deck(0) || !deck(-prev.reach) || !deck(prev.reach)) s = Math.max(s, stepTo(target, prev.s + 1e-3, 0));
    }
    const [cx, cy] = at(s, 0);
    const z = ground(s, 0);
    const p = project([cx, cy, z]);
    const px = scaleAt([cx, cy, z]) * size * m.hPx;
    if (px < tune.minPx || p.y - px < top) return null;
    const half = Math.max(0, width0 * (d0 / p.depth) ** tune.taper / 2 - halfFoot);
    const x0 = screenX(s, 0), slope = screenX(s, 1) - x0;
    let lane;
    if (!prev) {
      // The front row runs across the podium at an angle: centre it on the deck's chord along that line.
      const [px0, py0] = at(s, 0), b = px0 * AXIS.across[0] + py0 * AXIS.across[1];
      const root = Math.sqrt(Math.max(0, b * b - (px0 * px0 + py0 * py0 - front * front)));
      const lo = -b - root, hi = -b + root, mid = (lo + hi) / 2, reach = (hi - lo) / 2;
      lane = [];
      for (let j = Math.ceil(-reach / dx); j * dx <= reach + 1e-9; j++) lane.push(mid + j * dx);
    } else {
      const xs = prev.xs, gap = xs.length > 1 ? (xs.at(-1) - xs[0]) / (xs.length - 1) : dx * slope;
      const split = gap > tune.split * tune.spacing * px * (m.w / m.h) ? 2 : 1;
      const marks = [xs[0] - gap / 2];
      for (let i = 0; i < xs.length; i++) {
        const next = i + 1 < xs.length ? xs[i + 1] : xs[i] + gap;
        for (let q = 1; q <= split; q++) marks.push(xs[i] + (next - xs[i]) * q / (split + 1));
      }
      lane = marks.map(x => (x - x0) / slope).filter(t => Math.abs(t) <= half + 1e-9);
      if (!lane.length) lane = [marks.map(x => (x - x0) / slope).reduce((a, t) => (Math.abs(t) < Math.abs(a) ? t : a))];
    }
    // Never wider than the row in front: drop the outermost spots.
    while (prev && lane.length > prev.lane.length) lane.splice(Math.abs(lane[0]) > Math.abs(lane.at(-1)) ? 0 : lane.length - 1, 1);
    const reach = Math.max(...lane.map(Math.abs));
    prev2 = prev;
    prev = { s, px, lane, reach, base: Math.max(...lane.map(t => project([...at(s, t), ground(s, t)]).y)), xs: lane.map(t => screenX(s, t)) };
    rows.push({ s, lane });
    placed += lane.length;
  }
  return { rows, dx, halfFoot };
}

// Spots for n bots, best spot first (front and centre). x/y are the bot's base on the plate in
// meta px, k the sprite scale relative to the hero bot, depth sorts drawing (far first);
// world holds the base in metres (podium centre at 0, 0).
export function crowdLayout(n, meta, bounds = DEFAULT_BOUNDS, tuning = {}) {
  if (n <= 0) return { spots: [], size: 0 };
  const m = botMetres(meta);
  const tune = { ...crowdTuning(n), ...tuning };
  // Largest bot size whose parade fits before the far end gets too small to read.
  let size = tune.cap, shape = paradeRows(n, size, tune, m, bounds.top);
  if (!shape) {
    let lo = 0.02, hi = tune.cap;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (paradeRows(n, mid, tune, m, bounds.top)) lo = mid; else hi = mid;
    }
    size = lo;
    shape = paradeRows(n, size, tune, m, bounds.top) || paradeRows(n, size, { ...tune, minPx: 0 }, m, -Infinity);
  }
  const { rows, dx, halfFoot } = shape;
  const spots = [];
  rows.forEach(({ s, lane }, r) => {
    const middle = (lane[0] + lane.at(-1)) / 2;
    for (const offset of lane) {
      const i = spots.length;
      let [wx, wy] = at(s + (noise(i, 2) - 0.5) * dx * 0.08, offset + (noise(i, 1) - 0.5) * dx * 0.06);
      // Stand on the deck or on the floor, never on the rim.
      let reach = Math.hypot(wx, wy);
      if (reach > PLATFORM.radius - halfFoot && reach < PLATFORM.radius + halfFoot) {
        const push = (PLATFORM.radius + halfFoot) / reach;
        wx *= push; wy *= push; reach *= push;
      }
      const wz = reach < PLATFORM.radius ? PLATFORM.top : 0;
      const p = project([wx, wy, wz]);
      spots.push({
        x: p.x, y: p.y, depth: p.depth, row: r,
        k: scaleAt([wx, wy, wz]) * size * (0.95 + noise(i, 4) * 0.1),
        tilt: (noise(i, 5) - 0.5) * 8,
        grounded: true,
        world: [wx, wy, wz],
        rank: r * 1000 + Math.abs(offset - middle),
      });
    }
  });
  spots.sort((a, b) => a.rank - b.rank);
  spots.length = n;
  return { spots, size, rows: Math.max(...spots.map(s => s.row)) + 1 };
}
