// The lobby as a march. Your bot stands in front on a road that runs to the horizon, everyone else
// who checked in marches behind it in a swarm that opens into a staggered column, and every newcomer
// is dropped in by a portal at the back. When the round starts the camera swings round behind your
// bot, which walks up the road to the HQ, where every game of the round is on a screen.
// Pure maths only: lobby-march-view.js draws it.

// World: x across the road, y along it (away from the lobby camera), z up, metres. A bot at size 1
// is BOT.h tall; your bot is BOT.me times bigger.
export const BOT = { h: 1, me: 1.12 };
// Bots are drawn in the game's own character design (public/static/grocery-bot.js markup): the body
// of the shape the player picked, standing on y = 0, with its basket on top, in design units. A bean
// with its basket is 31 units: 1 m. Shapes differ in size; SHAPE_DESIGN copies their width, the top
// of the body and the eye line from that file's SHAPES, and the basket handle rises HANDLE above it.
export const DESIGN = { unit: 1 / 31, view: [-14, -38, 28, 40], handle: 11.9, gap: 4.2, eye: [4.7, 7], basket: 8.2 };
const SHAPE_DESIGN = { bean: { w: 23, top: -19, eyes: -9 }, round: { w: 21, top: -20.5, eyes: -10 }, box: { w: 22, top: -18, eyes: -9 }, tall: { w: 17, top: -24, eyes: -12.5 }, dome: { w: 25, top: -16, eyes: -8 } };
export const SHAPES = Object.keys(SHAPE_DESIGN);
// A shape in design units: width, height to the top of the handle, the eye line and the body top.
export function shapeOf(shape) {
  const s = SHAPE_DESIGN[shape] || SHAPE_DESIGN.bean;
  return { name: SHAPE_DESIGN[shape] ? shape : 'bean', w: s.w, h: -s.top + DESIGN.handle, eyes: -s.eyes, body: -s.top };
}
export const ROAD = { half: 6.4, row: 1.5, space: 1.5, max: 6, phases: 2, jitter: [0.12, 0.16] };
// The lobby camera: level (no tilt, so lamp posts and the HQ stay upright), MARCH.height above the
// road and MARCH.dist in front of your bot. Behind your bot for the HQ it is lower and closer.
export const MARCH = { height: 2.75, dist: 6, lead: 0.3, feet: 0.95 };
// Walking to the stands the camera follows your bot, low and close behind it.
export const HQ = { height: 0.95, dist: 1.9, lead: 0.55, feet: 1.08 };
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
    // How far in front of the camera a point is (negative behind it), unclamped.
    depth: p => dot(sub(p, loc), forward),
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
// `focus` (a share of the region's width, the middle by default) is where your bot stands across.
function frame(region, { height, dist, lead, feet }, yaw, focus = .5) {
  const H = region.height, size = BOT.h * BOT.me;
  const f = lead * H * dist / size;
  return { yaw, dist, height, f, cx: region.left + region.width * focus, cy: region.top + H * (feet - lead * height / size) };
}
// The waiting room stands where the region says (`region.focus`: on desktop right of the lobby copy).
export const marchView = region => frame(region, MARCH, 0, region.focus ?? .5);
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

// Moving within the march (a newcomer from the back to its place, a bot moving up or down the
// order) a bot never walks through anybody: it steps back into the gap behind its row, walks along
// the gap out to a lane along the edge of the road, along the lane, along the gap behind its new row
// and steps forward into its place. Forwards (towards you) up the left lane, backwards down the right, so
// two bots never meet head on. LANE is clear of every place in the march.
export const LANE = 5.6;
export function laneRoute([x0, y0], [x1, y1]) {
  // Sideways only in the gap behind a row (half a row back), never along a row through its bots.
  const gap = y => Math.max(0, Math.round(y / ROAD.row)) * ROAD.row + ROAD.row / 2; // midway to the next row
  const pts = [[x0, y0], [x0, gap(y0)]];
  if (Math.abs(y1 - y0) > 1) {
    const side = y1 < y0 ? -1 : 1;
    pts.push([side * LANE, gap(y0)], [side * LANE, gap(y1)]);
  }
  pts.push([x1, gap(y1)], [x1, y1]);
  const legs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const length = legs.reduce((a, b) => a + b, 0);
  return {
    length,
    at(d) {
      let left = clamp(d, 0, length);
      for (let i = 0; i < legs.length; i++) {
        if (left <= legs[i] || i === legs.length - 1) {
          const t = legs[i] ? clamp(left / legs[i], 0, 1) : 1;
          return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)];
        }
        left -= legs[i];
      }
      return pts.at(-1);
    },
  };
}
// Walking pace along a lane, metres a second, and where a newcomer rated into the front rows appears:
// just behind the last row, at one of BACK_XS across the road (each newcomer of a batch at its own),
// before it walks up the lane. Everyone else joining late drops straight into their place at the back.
export const WALKER = 7;
export const BACK_XS = [-3.75, 3.75, -2.25, 2.25, -.75, .75];
export const spawnBack = (lastRow, x = 0) => [x, lastRow * ROAD.row + 1.2];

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

// Places for the bots behind you (`keys`, in roster order, `ratings` alongside). The front rows (the
// podium spots) go to the best ratings, best first. Everyone else keeps their place (`held`): a bot
// that checks in late takes a place at the very back and stays there (only a bot rated into the front
// rows walks up), and a bot pushed out of the front rows takes the first free place behind them.
// Places left empty by bots that leave stay empty: nobody is moved up to fill them.
export function assignPlaces(held, keys, ratings = []) {
  const F = Math.min(frontPlaces(), keys.length);
  const score = i => (typeof ratings[i] === 'number' && Number.isFinite(ratings[i]) ? ratings[i] : -Infinity);
  const best = keys.map((key, i) => i).sort((a, b) => score(b) - score(a) || a - b).slice(0, F);
  const places = new Map(), taken = new Set();
  best.forEach((i, k) => { places.set(keys[i], k + 1); taken.add(k + 1); });
  for (const key of keys) {
    if (places.has(key)) continue;
    const p = held.get(key);
    if (p !== undefined && p > F && !taken.has(p)) { places.set(key, p); taken.add(p); }
  }
  let free = F + 1;
  for (const key of keys) {
    if (places.has(key) || !held.has(key)) continue;
    while (taken.has(free)) free++;
    places.set(key, free);
    taken.add(free);
  }
  let back = Math.max(F, ...taken);
  for (const key of keys) {
    if (places.has(key)) continue;
    places.set(key, ++back);
    taken.add(back);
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

// --- The stands ----------------------------------------------------------------------------------
// Every game of the round has a stand: a small grandstand of three stepped rows facing a big screen
// where that game is shown. Stands stand side by side along x, STAND.gap apart, yours first. Seats
// are in stand coordinates (x across, y back from the front row, z up): you in the middle of the top
// row, nearest the camera; the column in front of you stays empty so nobody hides the screen.
export const STAND = {
  gap: 40,
  // Rows are staggered so nobody sits right behind anybody, and clear of you in the middle (searched
  // so each bot clears every bot nearer the camera by 0.9 of their widths).
  seats: [[0, 2.8, 1], [-1.2, 0, 0], [1.2, 0, 0], [-3, 0, 0], [3, 0, 0], [-1.7, 1.4, .5], [1.7, 1.4, .5], [-3.2, 1.4, .5], [3.2, 1.4, .5], [-3.2, 2.8, 1], [3.2, 2.8, 1]],
  rows: [[0, 0], [1.4, .5], [2.8, 1]], // y, z of each row's bench
  width: 7.6, // bench length
  screen: { y: -8, w: 11, h: 6.2, z: .6 },
  cam: { back: 8, height: 4.4, fill: .45, top: .04 },
  far: 18, // how far ahead of you the stand is when the walk begins
  final: 3.4, // ... and when you arrive: your seat is just ahead of and above you
};
// Where the bots of your game walk with you on the way (around you, ahead and to the sides, clear
// of the camera's view past you).
export const TEAM = [[-1.3, -.6], [1.3, -.6], [-2.4, -1.4], [2.4, -1.4], [-1.2, -2.4], [1.2, -2.4], [-2.6, -3], [2.6, -3], [-1.8, -4], [1.8, -4]];
// (Looking back down the road world -x is screen right: the next stand is to the right.)
export const standOrigin = (k, dist = STAND.final) => [-k * STAND.gap, -dist, 0];
export const seatAt = (k, i, dist = STAND.final) => {
  const [x, y, z] = STAND.seats[Math.min(i, STAND.seats.length - 1)], o = standOrigin(k, dist);
  return [o[0] + x, o[1] + y, o[2] + z];
};

// The camera at stand k (a fraction slides between stands): level, behind and above the top row,
// the screen across the top of the picture, your bot big at the bottom.
export function standCam(region, k = 0) {
  const { back, height, fill, top } = STAND.cam, sc = STAND.screen, o = standOrigin(0);
  const D = back - sc.y, f = fill * region.width * D / sc.w;
  const cy = region.top + region.height * top + f * (sc.z + sc.h - height) / D;
  const loc = [-k * STAND.gap, o[1] + back, height];
  return camera({ loc, target: [loc[0], loc[1] - 1000, height], f, cx: region.left + region.width / 2, cy });
}
// Any two cameras, part way: the walk's camera behind your bot easing into the stand's.
export function lerpCam(a, b, t) {
  return camera({
    loc: a.loc.map((v, i) => lerp(v, b.loc[i], t)), target: a.target.map((v, i) => lerp(v, b.target[i], t)),
    f: Math.exp(lerp(Math.log(a.f), Math.log(b.f), t)), cx: lerp(a.cx, b.cx, t), cy: lerp(a.cy, b.cy, t),
  });
}
// Stand k's big screen on screen (CSS px), for the game shown on it.
export function screenRect(cam, k, dist = STAND.final) {
  const sc = STAND.screen, o = standOrigin(k, dist);
  const a = cam.project([o[0] - sc.w / 2, o[1] + sc.y, sc.z + sc.h]), b = cam.project([o[0] + sc.w / 2, o[1] + sc.y, sc.z]);
  return { left: Math.min(a.x, b.x), top: Math.min(a.y, b.y), width: Math.abs(b.x - a.x), height: Math.abs(b.y - a.y), depth: a.depth };
}

// Stands go round in a loop: where stand i is, in stands from the one the camera is at (`pos`), for
// n stands. Five or more wrap round (a stand leaves one side out of sight and comes back on the
// other); fewer stand in a row and the loop runs back along it.
export function loopOffset(i, pos, n) {
  if (n < 5) return i - pos;
  let d = (i - pos) % n;
  if (d > n / 2) d -= n;
  if (d <= -n / 2) d += n;
  return d + 0; // never -0
}

// --- The start of the round -----------------------------------------------------------------------
// Seconds: everyone in other games beams off to their stands, the bots of your game beam in around
// you while the camera swings round behind you, you all walk up the road to your stand, closing in
// at a steady pace, and hop into your seats as the camera rises behind the stand; then the screen
// lights up.
export const START = { beam: 1.1, swing: 2, walk: 2.2, seat: 1.25, settle: 1.3 };
// Into the seats one after another: each hop HOP_TIME long, HOP_GAP after the one before.
export const HOP_TIME = .55, HOP_GAP = .07;
const WALK0 = 0.5 + START.swing * 0.8, WALK1 = WALK0 + START.walk;
export const START_END = WALK1 + Math.max(START.settle, START.seat) + 0.5;
// Your game's bots appear beside you once the camera is round behind you, as the walk begins. They
// are close to the camera then, so they fade in softly (a ring on the ground, no rift or beam of
// light, which would flash across the whole picture that close).
export const teamArrives = i => 2.3 + i * 0.08, TEAM_FADE = .4;
// Bot i's hop into its seat, `since` seconds after the walk ended: how far along (0-1, eased), how
// high it is above the straight line (a share of the arc) and its squash (crouch before, landing after).
export function hopAt(since, i) {
  const t = (since - i * HOP_GAP) / HOP_TIME;
  if (t < -.25) return { e: 0, up: 0, squash: 1 };
  if (t < 0) return { e: 0, up: 0, squash: 1 - .14 * Math.sin((t + .25) / .25 * Math.PI / 2) };
  if (t >= 1.25) return { e: 1, up: 0, squash: 1 };
  if (t >= 1) return { e: 1, up: 0, squash: 1 - .12 * Math.sin((t - 1) / .25 * Math.PI) };
  return { e: smooth(t), up: 4 * t * (1 - t), squash: 1.06 };
}
export function startAt(t) {
  const swing = clamp((t - 0.5) / START.swing, 0, 1);
  const w = clamp((t - WALK0) / START.walk, 0, 1);
  // A gentle start, then a steady pace: distance covered grows linearly once under way.
  const covered = (w < 0.12 ? w * w / 0.24 : w - 0.06) / 0.94;
  const settle = smooth(clamp((t - (WALK1 - .1)) / START.settle, 0, 1));
  return {
    // A gentle ease (its fastest turn half again the average, not nearly twice): a fast swing of the
    // whole picture strobes.
    swing: swing * swing * (3 - 2 * swing),
    dist: lerp(STAND.far, STAND.final, covered),
    walking: w > 0 && w < 1,
    pace: (STAND.far - STAND.final) / START.walk / 0.94,
    seat: clamp((t - WALK1) / START.seat, 0, 1),
    // Seconds since the walk ended: bot i hops at i * HOP_GAP (hopAt).
    since: t - WALK1,
    settle,
    screens: clamp((t - (WALK1 + .6)) / .5, 0, 1),
    done: t >= START_END,
  };
}
