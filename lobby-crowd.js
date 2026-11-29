// Layout for a crowded lobby: past MAX_SHOWN bots a drone takes off from the lobby camera and shows
// every checked-in bot seated in a horseshoe stadium around the podium, filled from the front row
// out. The stadium lives in the world of the rendered lobby plate (tools/hero-render/render.py,
// bay_camera + mode=lobby), so the flight starts exactly on the photo. Pure functions only:
// lobby-crowd-view.js draws the result.

// bay_camera(): lens 46 mm on a 36 mm sensor, shift (-0.2, -0.02), looking from LOC at TARGET.
const LOC = [4.4, -13.6, 1.85];
const TARGET = [1.3, 0, 1.3];
const FOCAL = 46 / 36;
const SHIFT = [-0.2, -0.02];
// The hero bot of hero-meta.json (bot.*) was rendered standing here.
const HERO_AT = [0.55, -2.05, 0.13];
export const PLATFORM = { radius: 2.85, top: 0.13 };

const sub = (a, b) => a.map((v, i) => v - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };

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
export function botMetres(meta) {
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

// The lobby plate's own camera, for a plate drawn at CSS scale s with offset (dx, dy) of view (vx, vy).
export function plateCamera({ s, dx, dy, vx = 0, vy = 0 }, size = [2400, 1350]) {
  const [W, H] = size;
  return camera({
    loc: LOC, target: TARGET, f: FOCAL * W * s,
    cx: dx + ((0.5 - SHIFT[0]) * W - vx) * s,
    cy: dy + (H * (0.5 + SHIFT[1] * W / H) - vy) * s,
  });
}

const lerp = (a, b, t) => a + (b - a) * t;
export function lerpCamera(a, b, t) {
  return camera({
    loc: a.loc.map((v, i) => lerp(v, b.loc[i], t)),
    target: a.target.map((v, i) => lerp(v, b.target[i], t)),
    f: Math.exp(lerp(Math.log(a.f), Math.log(b.f), t)),
    cx: lerp(a.cx, b.cx, t), cy: lerp(a.cy, b.cy, t),
  });
}

// --- Stadium -------------------------------------------------------------------------------------
// A horseshoe of stepped tiers behind the podium, open towards the lobby camera. Each tier is a step
// TIER_DEPTH deep and TIER_RISE higher than the one in front, so every row sees over the last.
const TO_CAMERA = unit([LOC[0], LOC[1], 0]);
const BACK = Math.atan2(-TO_CAMERA[1], -TO_CAMERA[0]);
export const STADIUM = {
  size: 0.6, // bot size in the stands (1 = the hero bot, about a metre tall)
  front: 4.2, // radius of the first tier's front edge (the podium is 2.85)
  depth: 0.56, // depth of one tier
  rise: 0.3, // height of one tier
  base: 0.3, // height of the first tier
  span: 92 * Math.PI / 180, // each side of the stadium's back, so the stands wrap round the podium
  seat: 0.66, // seat spacing along a tier
  wall: 2, // back wall above the top tier
  thick: 0.7, // thickness of the stadium walls
  frontWall: 1.4, // height of the low wall closing the stadium on the camera side
  frontReach: 2.6, // how far past the podium that front wall curves round
};

export const stadiumPoint = (r, theta, z) => [r * Math.cos(BACK + theta), r * Math.sin(BACK + theta), z];

function tierSeats(i) {
  const S = STADIUM, r = S.front + S.depth * (i + 0.55), step = S.seat / r;
  const shift = i % 2 ? 0.5 : 0, limit = S.span - step * 0.35;
  const seats = [];
  for (let j = Math.ceil(-limit / step - shift); (j + shift) * step <= limit + 1e-9; j++) seats.push((j + shift) * step);
  // Best seats first: the middle of the tier, then outwards.
  return seats.sort((a, b) => Math.abs(a) - Math.abs(b) || a - b).map(theta => ({ tier: i, theta, r }));
}

// The stadium for n bots: just enough tiers to seat everyone, seats best-first (front tier middle,
// then outwards, then the tier behind). Seat k always goes to the k-th bot, so a growing crowd only
// adds seats and nobody moves.
export function stadiumLayout(n) {
  const S = STADIUM, tiers = [], seats = [];
  for (let i = 0; seats.length < Math.max(1, n); i++) {
    const z = S.base + i * S.rise;
    tiers.push({ r0: S.front + i * S.depth, r1: S.front + (i + 1) * S.depth, z, below: i ? z - S.rise : 0 });
    for (const seat of tierSeats(i)) seats.push({ ...seat, world: stadiumPoint(seat.r, seat.theta, z) });
  }
  const top = tiers.at(-1);
  // A crowd that does not fill the first tier gets only as much stand as it sits on.
  const used = seats.slice(0, Math.max(1, n));
  const span = tiers.length > 1 ? S.span : Math.min(S.span, Math.max(...used.map(seat => Math.abs(seat.theta))) + 0.9 * S.seat / seats[0].r);
  return { tiers, seats, n, span, outer: top.r1, height: top.z + S.wall, size: S.size };
}

// Radius of the stadium's perimeter wall at angle theta: behind the stands it is the back wall; past
// the ends of the stands it curves round the open side, closer in, as a low wall.
export function wallRadius(st, theta) {
  const a = Math.abs(Math.atan2(Math.sin(theta), Math.cos(theta)));
  if (a <= st.span) return st.outer;
  const t = Math.min(1, (a - st.span) / (Math.PI - st.span)), ease = t * t * (3 - 2 * t);
  return st.outer + (PLATFORM.radius + STADIUM.frontReach - st.outer) * ease;
}

// The low front wall as a list of angles, from one end of the stands round to the other.
export function frontWallAngles(st, steps = 48) {
  const from = st.span, to = 2 * Math.PI - st.span;
  return Array.from({ length: steps + 1 }, (_, i) => from + (to - from) * i / steps);
}

// Points that must stay in frame: the podium front, the stands' front edge, the back wall and the
// low front wall.
function stadiumHull(st, botH) {
  const pts = [stadiumPoint(PLATFORM.radius, Math.PI, 0)];
  for (let k = -8; k <= 8; k++) {
    const theta = (k / 8) * st.span;
    pts.push(stadiumPoint(STADIUM.front, theta, 0), stadiumPoint(st.outer + STADIUM.thick, theta, Math.max(st.height, st.tiers.at(-1).z + botH)));
  }
  for (const theta of frontWallAngles(st, 16)) {
    const r = wallRadius(st, theta) + STADIUM.thick;
    pts.push(stadiumPoint(r, theta, 0), stadiumPoint(r, theta, STADIUM.frontWall));
  }
  return pts;
}

// The drone camera: it looks down on the stadium at `elevation` from the lobby camera's side and
// backs off until the whole stadium fits `region` ({ left, top, width, height } in CSS px).
export function droneCamera(st, region, meta, elevation = 30 * Math.PI / 180) {
  const botH = botMetres(meta).h * st.size;
  const hull = stadiumHull(st, botH);
  const target = stadiumPoint(st.outer * 0.32, 0, st.height * 0.35);
  const f = 1.25 * Math.max(region.width, region.height);
  const dir = [TO_CAMERA[0] * Math.cos(elevation), TO_CAMERA[1] * Math.cos(elevation), Math.sin(elevation)];
  const frame = d => {
    const cam = camera({ loc: target.map((v, i) => v + dir[i] * d), target, f, cx: 0, cy: 0 });
    const xs = [], ys = [];
    for (const p of hull) { const q = cam.project(p); xs.push(q.x); ys.push(q.y); }
    return { cam, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  };
  // Never closer than the lobby camera: the drone always zooms out.
  let lo = Math.hypot(LOC[0] - target[0], LOC[1] - target[1]) / Math.cos(elevation), hi = 600;
  if (lo > hi) lo = hi;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2, b = frame(mid);
    if (b.x1 - b.x0 <= region.width * 0.94 && b.y1 - b.y0 <= region.height * 0.9) hi = mid; else lo = mid;
  }
  if (frame(lo).x1 - frame(lo).x0 <= region.width * 0.94 && frame(lo).y1 - frame(lo).y0 <= region.height * 0.9) hi = lo;
  const b = frame(hi);
  return camera({
    loc: b.cam.loc, target, f,
    cx: region.left + region.width / 2 - (b.x0 + b.x1) / 2,
    cy: region.top + region.height / 2 - (b.y0 + b.y1) / 2,
  });
}

// Screen spots for the first n seats under a camera, in the shape the crowd view draws
// (base x/y in CSS px, k = sprite scale per hero px, depth for drawing order).
export function seatSpots(st, cam, meta, n = st.n) {
  const m = botMetres(meta);
  return st.seats.slice(0, n).map((seat, i) => {
    const p = cam.project(seat.world);
    return { x: p.x, y: p.y, depth: p.depth, k: cam.f * m.h * st.size / p.depth / m.hPx, tier: seat.tier, world: seat.world, i };
  });
}
