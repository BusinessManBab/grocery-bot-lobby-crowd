// The lobby as a march. Your bot stands in front on a road that runs to the horizon, everyone else
// who checked in marches behind it in a swarm that opens into a staggered column, and every newcomer
// is dropped in by a portal at the back. When the round starts the camera swings round behind your
// bot, which walks up the road to the HQ, where every game of the round is on a screen.
// Pure maths only: lobby-march-view.js draws it.

// World: x across the road, y along it (away from the lobby camera), z up, metres. A bot at size 1
// is BOT.h tall; your bot is BOT.me times bigger.
export const BOT = { h: 1, me: 1.12 };
// Players pick a character shape, and shapes differ in size (public/static/grocery-bot.js SHAPES,
// width x height): the sprite (a bean) is stretched to each shape's width and height.
const SHAPE_SIZE = { bean: [23, 19.5], round: [21, 21], box: [22, 18.5], tall: [17, 24.5], dome: [25, 16.5] };
export const shapeScale = shape => {
  const [w, h] = SHAPE_SIZE[shape] || SHAPE_SIZE.bean;
  return { x: w / SHAPE_SIZE.bean[0], y: h / SHAPE_SIZE.bean[1] };
};
export const SHAPES = Object.keys(SHAPE_SIZE);
export const ROAD = { half: 5.2, row: 1.5, space: 1.5, max: 6, phases: 2, jitter: [0.12, 0.16] };
// The lobby camera: level (no tilt, so lamp posts and the HQ stay upright), MARCH.height above the
// road and MARCH.dist in front of your bot. Behind your bot for the HQ it is lower and closer.
export const MARCH = { height: 2.75, dist: 6, lead: 0.3, feet: 0.95 };
export const HQ = { height: 0.95, dist: 1.9, lead: 0.55, feet: 1.08, far: 26, inside: -1.2, width: 64, tall: 12, wall: [3.6, 10.8] };
// A portal: the rift opens RIFT metres above the spot, the bot drops out of it and lands.
export const SPAWN = 1.5, LEAVE = 0.9, RIFT = 4.2, RIFT_ME = 3.3;

const sub = (a, b) => a.map((v, i) => v - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = t => t * t * t * (t * (t * 6 - 15) + 10);

// Small deterministic noise, so the swarm looks the same on every refresh.
export function noise(i, salt) {
  let h = Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(salt + 7, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

// The hero sprite in hero-meta.json: its height in sprite px is BOT.h metres.
export function botSprite(meta) {
  const b = meta.bot, hPx = b.base[1] - b.head[1];
  return { hPx, w: (b.baseRight[0] - b.baseLeft[0]) / hPx * BOT.h };
}

// --- Cameras ------------------------------------------------------------------------------------
// A camera projects world points to CSS px: { loc, target, f (px), cx, cy }.
export function camera({ loc, target, f, cx, cy }) {
  const forward = unit(sub(target, loc));
  const right = unit(cross(forward, [0, 0, 1]));
  const up = cross(right, forward);
  return {
    loc, target, f, cx, cy,
    project(p) {
      const d = sub(p, loc);
      const z = Math.max(0.05, dot(d, forward));
      return { x: cx + f * dot(d, right) / z, y: cy - f * dot(d, up) / z, depth: z };
    },
  };
}

// A level camera on a circle round your bot: yaw 0 stands in front of it looking up the road (+y),
// yaw pi behind it looking down the road to the HQ. Lerping these numbers swings the camera round.
export function orbit({ yaw, dist, height, f, cx, cy }) {
  const s = Math.sin(yaw), c = Math.cos(yaw);
  const loc = [dist * s, -dist * c, height];
  return { ...camera({ loc, target: [loc[0] - s * 1000, loc[1] + c * 1000, height], f, cx, cy }), view: { yaw, dist, height, f, cx, cy } };
}
export const lerpView = (a, b, t) => Object.fromEntries(Object.keys(a).map(k => [k, k === 'f' ? Math.exp(lerp(Math.log(a.f), Math.log(b.f), t)) : lerp(a[k], b[k], t)]));

// The level camera that draws your bot `lead` of the region tall with its feet at `feet` of the
// region: feet sit f*height/dist below the horizon and the bot is f*size/dist tall.
function frame(region, { height, dist, lead, feet }, yaw) {
  const H = region.height, size = BOT.h * BOT.me;
  const f = lead * H * dist / size;
  return { yaw, dist, height, f, cx: region.left + region.width / 2, cy: region.top + H * (feet - lead * height / size) };
}
export const marchView = region => frame(region, MARCH, 0);
export const hqView = region => frame(region, HQ, Math.PI);

// --- The march ----------------------------------------------------------------------------------
// Row 0 is your bot alone. Row r holds min(ROAD.max, r + 1) bots, so the swarm opens up behind you
// like a wedge. Every row sits half a place sideways from the row in front (rowShift: places
// fall on (r mod 2) halves of ROAD.space), so a bot only lines up with the bot two rows ahead,
// which the hill has lifted well clear of its face.
export const rowSize = r => (r === 0 ? 1 : Math.min(ROAD.max, r + 1));
export function rowShift(r) {
  const S = ROAD.space, centred = ((rowSize(r) - 1) / 2 % 1) * S, want = (r % ROAD.phases) / ROAD.phases * S;
  let shift = want - centred;
  while (shift > S / 2) shift -= S;
  while (shift <= -S / 2) shift += S;
  return shift;
}

const slotCache = [{ k: 0, row: 0, x: 0, y: 0 }];
// Slot k (0 = your place), front rows first, and inside a row the middle first, with a little jitter.
export function slot(k) {
  for (let r = slotCache.at(-1).row + 1; slotCache.length <= k; r++) {
    const n = rowSize(r), row = [];
    const shift = rowShift(r);
    for (let j = 0; j < n; j++) row.push((j - (n - 1) / 2) * ROAD.space + shift);
    row.sort((a, b) => Math.abs(a) - Math.abs(b) || a - b);
    for (const x of row) {
      const i = slotCache.length;
      slotCache.push({ k: i, row: r, x: x + (noise(i, 1) - 0.5) * 2 * ROAD.jitter[0], y: r * ROAD.row + (noise(i, 2) - 0.5) * 2 * ROAD.jitter[1] });
    }
  }
  return slotCache[k];
}
// Behind you the road climbs a steady incline, steeper for the first rows, so every row stands a
// little higher than the row in front and shows its face over it, all the way to the back (a slope
// that levelled out would pile the far rows up behind the near ones). Towards the HQ it is flat.
export const HILL = { slope: 0.09, rise: 3, length: 25 };
export const ground = y => (y > 0 ? HILL.slope * y + HILL.rise * (1 - Math.exp(-y / HILL.length)) : 0);
export const world = s => [s.x, s.y, ground(s.y)];

// How many places the march has for n bots behind you: every row that any of them needs, in full.
export function capacity(n) {
  if (n <= 0) return 0;
  const last = slot(n).row;
  let k = n;
  while (slot(k + 1).row === last) k++;
  return k;
}

// The best-rated bots stand closest to you: the first FRONT_ROWS rows behind you go to the best
// ratings, best first (bots with no rating yet only fill them when there are too few rated ones).
export const FRONT_ROWS = 3;
export const frontPlaces = () => Array.from({ length: FRONT_ROWS }, (_, r) => rowSize(r + 1)).reduce((a, b) => a + b, 0);

// Places for the bots behind you (`keys`, in roster order, `ratings` alongside): the front rows by
// rating; everyone else keeps their place (`held`) while it is inside the march for this crowd, and
// newcomers, bots pushed out of the front rows and anyone past the end of a shrinking march take the
// front-most free places. So a join or a leave only moves bots into or out of the front rows.
export function assignPlaces(held, keys, ratings = []) {
  const cap = capacity(keys.length), F = Math.min(frontPlaces(), keys.length);
  const score = i => (typeof ratings[i] === 'number' && Number.isFinite(ratings[i]) ? ratings[i] : -Infinity);
  const best = keys.map((key, i) => i).sort((a, b) => score(b) - score(a) || a - b).slice(0, F);
  const places = new Map(), taken = new Set();
  best.forEach((i, k) => { places.set(keys[i], k + 1); taken.add(k + 1); });
  for (const key of keys) {
    if (places.has(key)) continue;
    const p = held.get(key);
    if (p !== undefined && p > F && p <= cap && !taken.has(p)) { places.set(key, p); taken.add(p); }
  }
  let free = F + 1;
  for (const key of keys) {
    if (places.has(key)) continue;
    while (taken.has(free)) free++;
    places.set(key, free);
    taken.add(free);
  }
  return places;
}

// Medals for the three best-rated bots (0 for everyone else and for bots with no rating yet; ties go
// to the roster order).
export function honours(ratings) {
  const ranks = ratings.map(() => 0);
  ratings.map((r, i) => [r, i]).filter(([r]) => typeof r === 'number' && Number.isFinite(r))
    .sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, 3)
    .forEach(([, i], k) => { ranks[i] = k + 1; });
  return ranks;
}

// --- Motion -------------------------------------------------------------------------------------
// The walk: a step every STEP seconds, a little bounce, a sway from foot to foot.
export const STEP = 0.52, PACE = 1.25; // seconds per step, metres per second along the road
export function walk(t, phase = 0) {
  const s = (t / STEP + phase) * Math.PI;
  return { bounce: Math.abs(Math.sin(s)), sway: Math.sin(s), squash: 1 - 0.05 * Math.abs(Math.cos(s)) };
}

// A portal dropping a bot onto its spot, t seconds after it opens: how open the rift is (0-1), how
// bright the beam is, how far above the ground the bot is (null while still inside the rift; 0 once
// landed), the landing squash and the shockwave ring on the ground (0-1, null when gone).
export function portal(t, height = RIFT) {
  const k = clamp(t / SPAWN, 0, 1);
  const ease = x => smooth(clamp(x, 0, 1));
  const fall = clamp((k - 0.28) / 0.34, 0, 1);
  return {
    rift: k < 0.2 ? ease(k / 0.2) : k > 0.72 ? 1 - ease((k - 0.72) / 0.26) : 1,
    beam: k < 0.12 || k > 0.82 ? 0 : Math.sin(clamp((k - 0.12) / 0.7, 0, 1) * Math.PI),
    lift: k < 0.28 ? null : (1 - fall * fall) * height,
    squash: k < 0.62 || k > 0.74 ? 0 : Math.sin((k - 0.62) / 0.12 * Math.PI),
    ring: k < 0.62 ? null : (k - 0.62) / 0.38,
    done: k >= 1,
  };
}

// The same backwards for a bot leaving: it lifts off into a rift that closes behind it.
export function beamOut(t, height = RIFT) {
  const k = clamp(t / LEAVE, 0, 1);
  const rise = smooth(clamp((k - 0.15) / 0.6, 0, 1));
  return {
    rift: k < 0.2 ? smooth(k / 0.2) : k > 0.75 ? 1 - smooth((k - 0.75) / 0.25) : 1,
    beam: Math.sin(clamp(k / 0.85, 0, 1) * Math.PI),
    lift: rise * height,
    alpha: 1 - clamp((k - 0.55) / 0.2, 0, 1),
    done: k >= 1,
  };
}

// --- The start of the round -----------------------------------------------------------------------
// Seconds: everyone else beams off to their games and the camera swings round behind your bot, which
// walks up the road at a steady pace, closing in on the HQ the whole way, and in through its door. A
// warm flash, and it is inside: it hops into its chair in the bottom left and the screens light up.
export const START = { beam: 1.4, swing: 2.2, walk: 7, enter: 0.8, sit: 0.9 };
const WALK0 = 0.5 + START.swing * 0.8, WALK1 = WALK0 + START.walk;
export const START_END = WALK1 + 0.25 + START.sit + 0.1;
export function startAt(t) {
  const swing = clamp((t - 0.5) / START.swing, 0, 1);
  const w = clamp((t - WALK0) / START.walk, 0, 1);
  // A gentle start, then a steady pace: distance covered grows linearly once under way.
  const covered = (w < 0.12 ? w * w / 0.24 : w - 0.06) / 0.94;
  const inside = smooth(clamp((t - (WALK1 - 0.35)) / START.enter, 0, 1));
  return {
    swing: smooth(swing),
    hq: lerp(HQ.far, HQ.inside, covered),
    walking: w > 0 && w < 1,
    pace: (HQ.far - HQ.inside) / START.walk / 0.94,
    inside,
    flash: Math.sin(inside * Math.PI),
    sit: smooth(clamp((t - (WALK1 + 0.25)) / START.sit, 0, 1)),
    screens: clamp((t - (WALK1 + 0.45)) / 0.6, 0, 1),
    done: t >= START_END,
  };
}

// Inside the HQ: your bot sits in its chair in the bottom left of the region, seen from behind, and
// the screens fill the band above it. `height` is the whole scene's height (the chair stands on its
// bottom edge). Sizes are for a bean; shapes scale with shapeScale.
export const ROOM = { lead: 0.42, x: 0.15, band: [0.05, 0.62], back: 0.26 };
export function room(region, height) {
  const tall = ROOM.lead * region.height * BOT.me;
  return {
    chair: { x: region.left + region.width * ROOM.x, y: height + 0.02 * region.height, tall },
    band: { top: region.top + region.height * ROOM.band[0], bottom: region.top + region.height * ROOM.band[1], left: region.left, width: region.width },
  };
}
