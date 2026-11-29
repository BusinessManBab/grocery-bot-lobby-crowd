import { COLORS } from './looks.js';
import { PLATFORM, STADIUM, botMetres, frontWallAngles, lerpCamera, stadiumPoint, wallRadius } from './lobby-crowd.js?v=5';

// Draws the drone view of a crowded lobby: the stadium on one canvas (redrawn only while the camera
// moves) and the seated bots on another, from one baked sprite per colour and one small face sprite
// per expression. One throttled animation loop that sleeps off screen, and DOM name tags only for
// your bot and the one under the pointer, keep a thousand bots cheap.

const INK = '#171412';
const EYE = { w: 4.7, h: 7 };
const FPS = 30;
const HOP = 0.55;
const DROP = 0.5;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * t * (t * (t * 6 - 15) + 10);

function lightColour(colour) {
  const hex = COLORS[colour] || colour;
  if (typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) return false;
  const n = parseInt(hex.slice(1), 16);
  return (.299 * (n >> 16) + .587 * ((n >> 8) & 255) + .114 * (n & 255)) / 255 > .62;
}

// Eye shapes per expression, matching garage-bot.js (kindDefaults + MOODS) at rest.
function eyeSpec(kind, state) {
  const rest = { x: 0, y: 0, w: EYE.w, h: EYE.h, arc: 0, top: 0, size: 1 };
  const sides = [{ ...rest }, { ...rest }];
  const both = patch => sides.forEach(s => Object.assign(s, patch));
  if (kind === 'happy') both({ arc: 1, y: -.4 });
  if (kind === 'sleepy') both({ top: .74, y: .4 });
  if (kind === 'wink') Object.assign(sides[1], { arc: 1, y: -.4 });
  if (state === 'happy') both({ arc: 1, y: -.7 });
  if (state === 'wink') { Object.assign(sides[1], { arc: 1, y: -.5 }); sides[0].size = 1.06; }
  if (kind === 'visor') {
    sides.forEach((s, i) => { s.w = i ? .01 : 15.5; s.h = Math.min(s.h, 5.2) * (s.arc ? .8 : 1); s.size = i ? 0 : s.size; s.arc = 0; });
  }
  const lid = state === 'blink' ? 1 : 0;
  sides.forEach(s => { s.top = Math.min(.9, s.top + lid * (1 - s.top) * .95); s.lid = lid; });
  return sides;
}

export function createCrowdView(scene, { meta, sprite, reduced = false }) {
  const B = meta.bot;
  const crop = B.crop;
  const cw = crop[2] - crop[0], ch = crop[3] - crop[1];
  const base = [B.base[0] - crop[0], B.base[1] - crop[1]];
  const headY = B.head[1] - crop[1];
  const heroPx = base[1] - headY;
  const metres = botMetres(meta);
  const centres = B.eyes.map(e => [e.c[0] - crop[0], e.c[1] - crop[1]]);
  const eyeH = Math.hypot(B.eyes[0].top[0] - B.eyes[0].bottom[0], B.eyes[0].top[1] - B.eyes[0].bottom[1]);
  const u = eyeH / EYE.h * .88;
  const mid = [(centres[0][0] + centres[1][0]) / 2, (centres[0][1] + centres[1][1]) / 2];
  const halfGap = Math.hypot(centres[1][0] - centres[0][0], centres[1][1] - centres[0][1]) / 2 / u;
  const face = { x: mid[0] - 10 * u, y: mid[1] - 6 * u, w: 20 * u, h: 12 * u };
  const shadowBox = [B.shadow[0] - B.base[0], B.shadow[1] - B.base[1], B.shadow[2] - B.shadow[0], B.shadow[3] - B.shadow[1]];

  const layer = className => {
    const c = document.createElement('canvas');
    c.className = className;
    c.setAttribute('aria-hidden', 'true');
    c.hidden = true;
    return c;
  };
  const stands = layer('lobby-crowd lobby-crowd-stands');
  const canvas = layer('lobby-crowd');
  const tagLayer = document.createElement('div');
  tagLayer.className = 'lobby-crowd-tags';
  tagLayer.setAttribute('aria-hidden', 'true');
  tagLayer.hidden = true;
  scene.append(stands, canvas, tagLayer);
  const ctx = canvas.getContext('2d');
  const sg = stands.getContext('2d');

  const images = new Map();
  function image(url) {
    let entry = images.get(url);
    if (!entry) {
      const img = new Image();
      img.decoding = 'async';
      entry = { img, ready: false };
      img.onload = () => { entry.ready = true; bodies.clear(); request(); };
      img.src = url;
      images.set(url, entry);
    }
    return entry.ready ? entry.img : null;
  }

  // Sprites are baked at the resolution the biggest bot is drawn at, rounded up to limit rebakes.
  let res = 0;
  const bodies = new Map();
  const faces = new Map();
  function bake(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w * res));
    c.height = Math.max(1, Math.ceil(h * res));
    return c;
  }
  function body(colour) {
    let c = bodies.get(colour);
    if (c) return c;
    const shell = image(sprite('body', colour)), basket = image(sprite('basket'));
    if (!shell || !basket) return null;
    c = bake(cw, ch);
    const g = c.getContext('2d');
    g.drawImage(shell, 0, 0, c.width, c.height);
    g.drawImage(basket, 0, 0, c.width, c.height);
    bodies.set(colour, c);
    return c;
  }
  function faceSprite(kind, ink, state) {
    const key = `${kind}|${ink}|${state}`;
    let c = faces.get(key);
    if (c) return c;
    c = bake(face.w, face.h);
    const g = c.getContext('2d');
    g.scale(res, res);
    g.translate(mid[0] - face.x, mid[1] - face.y);
    g.scale(u, u);
    g.shadowColor = 'rgba(42, 0, 8, .35)';
    g.shadowOffsetY = .35 * u * res;
    g.shadowBlur = .9 * u * res;
    eyeSpec(kind, state).forEach((s, i) => {
      if (!s.size) return;
      const side = i ? 1 : -1;
      g.save();
      g.translate(kind === 'visor' ? s.x : side * halfGap + s.x, s.y);
      g.scale(s.size, s.size);
      const { w, h } = s;
      const yT = -h / 2 + s.top * h, yB = h / 2;
      const capsule = 1 - s.arc;
      if (capsule > 0) {
        g.save();
        g.beginPath();
        g.rect(-w, yT, 2 * w, yB - yT);
        g.clip();
        const grad = g.createLinearGradient(0, -h / 2, 0, h / 2);
        if (ink) { grad.addColorStop(0, '#3a3330'); grad.addColorStop(1, INK); }
        else { grad.addColorStop(0, '#ffffff'); grad.addColorStop(.62, '#f7f3ee'); grad.addColorStop(1, '#e2dbd3'); }
        g.globalAlpha = capsule;
        g.fillStyle = grad;
        g.beginPath();
        g.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) / 2);
        g.fill();
        const hv = yB - yT;
        if (capsule > .5 && hv > 2) {
          g.shadowColor = 'transparent';
          g.globalAlpha = ink ? .35 : .75;
          g.fillStyle = '#fff';
          g.beginPath();
          g.ellipse(-w * .18, yT + hv * .26, w * .13, Math.max(.01, hv * .16 - .2), 0, 0, Math.PI * 2);
          g.fill();
        }
        g.restore();
      }
      if (s.arc > 0) {
        const aw = 2.3, ah = 3.6 * (1 - s.lid * .6);
        g.globalAlpha = s.arc;
        g.strokeStyle = ink ? INK : '#fffdf9';
        g.lineWidth = 1.9;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(-aw, 1.2);
        g.quadraticCurveTo(0, 1.2 - ah, aw, 1.2);
        g.stroke();
      }
      g.restore();
    });
    faces.set(key, c);
    return c;
  }

  let size = null; // { width, height, dpr }
  let stadium = null, standsDpr = 1;
  let fromCam = null, toCam = null, cam = null, flyStart = 0, flyLength = 0, intro = false;
  let camVersion = 0, drawnVersion = -1, stadiumVersion = 0, drawnStadium = -1;
  let bots = [];
  let order = [];
  const byKey = new Map();
  let pointer = null, gaze = null;
  let hovered = null, pinned = null, pinnedUntil = 0;
  let raf = 0, lastDraw = 0, visible = true, dead = false, shown = false, hideTimer = 0;
  let interval = 1000 / FPS;
  let hopClock = 0;
  const t0 = performance.now();
  const clock = () => (performance.now() - t0) / 1000;

  function setSize(next) {
    size = next;
    const w = Math.max(1, Math.round(next.width * next.dpr)), h = Math.max(1, Math.round(next.height * next.dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    // The stands are soft scenery: a lower resolution keeps that canvas small.
    standsDpr = Math.min(next.dpr, 1.25);
    const sw = Math.max(1, Math.round(next.width * standsDpr)), sh = Math.max(1, Math.round(next.height * standsDpr));
    if (stands.width !== sw || stands.height !== sh) { stands.width = sw; stands.height = sh; }
    camVersion++;
    request();
  }

  // Fly from `from` (or wherever the camera is now) to `to` over `seconds`.
  function fly(from, to, seconds, { entering = false } = {}) {
    const now = clock();
    fromCam = from || cam || to;
    toCam = to;
    flyStart = now;
    flyLength = reduced ? 0 : seconds;
    intro = entering && flyLength > 0;
    cam = flyLength ? fromCam : toCam;
    stands.style.opacity = intro ? '0' : '1';
    camVersion++;
    request();
  }

  function setRes(maxK) {
    if (!size) return;
    const want = clamp(Math.ceil(maxK * 1.15 * size.dpr * 8) / 8, .125, 2);
    if (want > res || want < res / 2) {
      res = want;
      bodies.clear();
      faces.clear();
    }
  }

  // Seat everyone: bot k takes seat k. Newcomers drop into their seats; during the take-off they
  // drop in once the drone is high enough, from the front row back.
  function update(entries, st) {
    const now = clock();
    if (st !== stadium) { stadium = st; stadiumVersion++; }
    const keep = new Set(entries.map(e => e.key));
    for (const [key, bot] of byKey) if (!keep.has(key)) { bot.tag?.remove(); byKey.delete(key); }
    let fresh = 0;
    bots = entries.map((entry, i) => {
      let bot = byKey.get(entry.key);
      if (!bot) {
        const appear = reduced ? now
          : intro ? flyStart + flyLength * 0.55 + (i / Math.max(1, entries.length)) * Math.min(1.2, flyLength * 0.4)
            : now + Math.min(0.6, fresh++ * 0.04);
        bot = { key: entry.key, phase: Math.random() * Math.PI * 2, blinkAt: now + 1 + Math.random() * 4, blinkT: -1, hopT: -1, state: 'open', stateUntil: 0, appear, tilt: (Math.random() - .5) * 8 };
        byKey.set(entry.key, bot);
      }
      bot.seat = st.seats[i];
      bot.entry = entry;
      bot.version = -1;
      return bot;
    });
    camVersion++;
    request();
  }

  // Where a seated bot is on screen under the current camera (cached until the camera moves).
  function place(bot) {
    if (bot.version === camVersion) return bot.at;
    const p = cam.project(bot.seat.world);
    bot.at = { x: p.x, y: p.y, depth: p.depth, K: cam.f * metres.h * STADIUM.size / p.depth / heroPx };
    bot.version = camVersion;
    return bot.at;
  }

  // Bot pose this frame, in CSS px: position, scale per sprite px, squash, tilt, hop or drop height.
  function pose(bot, now) {
    const a = place(bot);
    const K = a.K;
    const tall = heroPx * K;
    let lift = 0, sy = 1, tilt = bot.tilt, alpha = 1;
    const dropped = (now - bot.appear) / DROP;
    if (dropped < 1) {
      lift = (1 - dropped) ** 2 * tall * 1.8;
      alpha = clamp(dropped * 3, 0, 1);
      if (dropped > .85) sy = 1 - .14 * Math.sin((dropped - .85) / .15 * Math.PI);
    }
    if (!reduced) {
      sy += .018 * Math.sin(now * Math.PI * 2 / 3.4 + bot.phase);
      tilt += 1.6 * Math.sin(now * 1.1 + bot.phase * 2);
      if (bot.hopT >= 0) {
        const h = (now - bot.hopT) / HOP;
        if (h >= 1) bot.hopT = -1;
        else {
          lift += Math.sin(h * Math.PI) * .45 * tall * (bot.hopPower || 1);
          sy *= h < .12 ? 1 - .12 * Math.sin(h / .12 * Math.PI) : h > .86 ? 1 - .1 * Math.sin((h - .86) / .14 * Math.PI) : 1.04;
        }
      }
    }
    return { x: a.x, y: a.y, K, sy, sx: 1 / Math.sqrt(Math.max(.6, sy)), tilt, lift, alpha };
  }

  function state(bot, now) {
    if (bot.stateUntil && now > bot.stateUntil) { bot.state = 'open'; bot.stateUntil = 0; }
    if (bot === hovered || bot === pinned) return bot.state === 'wink' ? 'wink' : 'happy';
    if (reduced) return 'open';
    if (bot.blinkT >= 0) {
      if (now - bot.blinkT > .16) { bot.blinkT = -1; bot.blinkAt = now + 1.8 + Math.random() * 4.5; }
      else return 'blink';
    } else if (now > bot.blinkAt) bot.blinkT = now;
    return bot.state;
  }

  function hop(bot, now, power = 1) {
    if (reduced || bot.hopT >= 0 || now < bot.appear + DROP) return;
    bot.hopT = now;
    bot.hopPower = power;
  }

  // --- The stadium -------------------------------------------------------------------------------
  function polygon(g, points) {
    g.beginPath();
    points.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
    g.closePath();
  }
  const P = p => cam.project(p);
  const arc = (r, z, span, from = -span, to = span) => {
    const steps = Math.max(8, Math.ceil(Math.abs(to - from) * r / 0.7));
    return Array.from({ length: steps + 1 }, (_, i) => P(stadiumPoint(r, from + (to - from) * i / steps, z)));
  };
  const ring = (r, z) => Array.from({ length: 73 }, (_, i) => P([r * Math.cos(i / 72 * Math.PI * 2), r * Math.sin(i / 72 * Math.PI * 2), z]));
  const metresToPx = (m, at) => cam.f * m / P(at).depth;
  const at = (r, theta, z) => P(stadiumPoint(r, theta, z));
  // Fill a quad and stroke it in the same colour, so neighbouring quads meet without hairline gaps.
  function quad(g, points, colour) {
    g.fillStyle = colour;
    g.strokeStyle = colour;
    g.lineWidth = 0.75;
    polygon(g, points);
    g.fill();
    g.stroke();
  }
  // The whole perimeter at ground level, `extra` metres outside the walls.
  const outline = (st, extra, z = 0) => Array.from({ length: 97 }, (_, i) => {
    const theta = -Math.PI + (i / 96) * 2 * Math.PI;
    return at(wallRadius(st, theta) + STADIUM.thick + extra, theta, z);
  });

  // The low wall round the open side, in segments: `near` draws the ones whose outside faces the
  // camera (drawn last, in front of everything), otherwise the far ones whose inside shows.
  function frontWall(g, st, near) {
    const T = STADIUM.thick, h = STADIUM.frontWall, angles = frontWallAngles(st, 48), parts = [];
    for (let i = 0; i < angles.length - 1; i++) {
      const a = angles[i], b = angles[i + 1], m = (a + b) / 2;
      const normal = stadiumPoint(1, m, 0), mid = stadiumPoint(wallRadius(st, m) + T / 2, m, h / 2);
      const facing = normal[0] * (cam.loc[0] - mid[0]) + normal[1] * (cam.loc[1] - mid[1]) > 0;
      if (facing === near) parts.push({ a, b, depth: P(mid).depth });
    }
    parts.sort((x, y) => y.depth - x.depth);
    for (const { a, b } of parts) {
      const ra = wallRadius(st, a), rb = wallRadius(st, b), face = near ? T : 0;
      quad(g, [at(ra + face, a, 0), at(rb + face, b, 0), at(rb + face, b, h), at(ra + face, a, h)], near ? '#2c2434' : '#231c2a');
      if (near) quad(g, [at(ra + T, a, h - 0.26), at(rb + T, b, h - 0.26), at(rb + T, b, h - 0.06), at(ra + T, a, h - 0.06)], '#c8102e');
      quad(g, [at(ra, a, h), at(rb, b, h), at(rb + T, b, h), at(ra + T, a, h)], '#564b62');
    }
  }

  function drawStands() {
    const g = sg, st = stadium, w = size.width, h = size.height;
    g.setTransform(standsDpr, 0, 0, standsDpr, 0, 0);
    g.clearRect(0, 0, w, h);
    if (!st) return;
    const span = st.span, top = st.tiers.at(-1);
    // Sky and ground meet at the horizon straight ahead of the camera.
    const ahead = [cam.target[0] - cam.loc[0], cam.target[1] - cam.loc[1]], len = Math.hypot(...ahead) || 1;
    const horizon = clamp(P([cam.loc[0] + ahead[0] / len * 5000, cam.loc[1] + ahead[1] / len * 5000, 0]).y, -h, 2 * h);
    const sky = g.createLinearGradient(0, horizon - Math.max(h, 400), 0, horizon);
    sky.addColorStop(0, '#5b2a4a'); sky.addColorStop(.55, '#c25b57'); sky.addColorStop(1, '#ec9b5c');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, Math.max(0, horizon));
    const ground = g.createLinearGradient(0, horizon, 0, h);
    ground.addColorStop(0, '#231b2a'); ground.addColorStop(1, '#3a3340');
    g.fillStyle = ground;
    g.fillRect(0, Math.max(0, horizon), w, h);
    // Two mountain ranges far behind the stands, as on the lobby plate.
    for (const [dist, colour, peaks] of [[420, '#5b2445', [0, 34, 58, 40, 75, 52, 30, 62, 44, 20, 0]], [300, '#3a1534', [0, 22, 40, 28, 46, 33, 18, 38, 24, 0]]]) {
      const pts = peaks.map((z, i) => P(stadiumPoint(dist, -1.25 + 2.5 * i / (peaks.length - 1), z)));
      pts.push(P(stadiumPoint(dist, 1.25, -2)), P(stadiumPoint(dist, -1.25, -2)));
      g.fillStyle = colour;
      polygon(g, pts);
      g.fill();
    }
    // A soft shadow round the outside of the stadium, then the concourse floor inside its walls.
    g.fillStyle = 'rgba(8, 4, 12, .32)';
    polygon(g, outline(st, 1.4));
    g.fill();
    g.fillStyle = '#2d2634';
    polygon(g, outline(st, 0));
    g.fill();
    // The pitch round the podium, with a painted ring.
    g.fillStyle = '#3b3442';
    polygon(g, ring(STADIUM.front, 0));
    g.fill();
    g.strokeStyle = 'rgba(244, 236, 226, .35)';
    g.lineWidth = Math.max(1, metresToPx(0.06, [0, 0, 0]));
    polygon(g, ring(STADIUM.front - 0.55, 0));
    g.stroke();
    // Back wall behind the top tier: its inside face, a red band and its thick top.
    const wallTop = top.z + STADIUM.wall, T = STADIUM.thick;
    const inner = g.createLinearGradient(0, at(st.outer, 0, wallTop).y, 0, at(st.outer, 0, top.z).y);
    inner.addColorStop(0, '#2c2433'); inner.addColorStop(1, '#17121c');
    g.fillStyle = inner;
    polygon(g, [...arc(st.outer, wallTop, span), ...arc(st.outer, top.z, span).reverse()]);
    g.fill();
    g.fillStyle = '#c8102e';
    polygon(g, [...arc(st.outer, wallTop - 0.12, span), ...arc(st.outer, wallTop - 0.42, span).reverse()]);
    g.fill();
    g.fillStyle = '#564b62';
    polygon(g, [...arc(st.outer, wallTop, span), ...arc(st.outer + T, wallTop, span).reverse()]);
    g.fill();
    // The far stretches of the low front wall, seen from inside.
    frontWall(g, st, false);
    // Tiers from the back row to the front: the step, its riser with a red lip, and empty seats.
    const empty = new Map();
    for (let k = Math.max(st.n, 0); k < st.seats.length; k++) {
      const seat = st.seats[k];
      if (Math.abs(seat.theta) <= span) (empty.get(seat.tier) || empty.set(seat.tier, []).get(seat.tier)).push(seat);
    }
    const tiers = st.tiers.length;
    for (let i = tiers - 1; i >= 0; i--) {
      const tier = st.tiers[i];
      // Higher tiers catch a little more of the evening light.
      const lift = tiers > 1 ? i / (tiers - 1) : 0;
      g.fillStyle = `rgb(${Math.round(51 + 14 * lift + (i % 2) * 6)}, ${Math.round(41 + 10 * lift + (i % 2) * 5)}, ${Math.round(63 + 14 * lift + (i % 2) * 7)})`;
      polygon(g, [...arc(tier.r0, tier.z, span), ...arc(tier.r1, tier.z, span).reverse()]);
      g.fill();
      g.fillStyle = '#1d1624';
      polygon(g, [...arc(tier.r0, tier.z, span), ...arc(tier.r0, tier.below, span).reverse()]);
      g.fill();
      g.strokeStyle = 'rgba(200, 16, 46, .85)';
      g.lineWidth = Math.max(1, metresToPx(0.05, stadiumPoint(tier.r0, 0, tier.z)));
      g.beginPath();
      arc(tier.r0, tier.z, span).forEach((p, j) => (j ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
      g.stroke();
      g.fillStyle = '#a60d26';
      for (const seat of empty.get(i) || []) {
        const half = STADIUM.seat * 0.3 / seat.r, r = seat.r + STADIUM.depth * 0.2;
        polygon(g, [P(stadiumPoint(r, seat.theta - half, tier.z)), P(stadiumPoint(r, seat.theta + half, tier.z)),
          P(stadiumPoint(r, seat.theta + half, tier.z + 0.3)), P(stadiumPoint(r, seat.theta - half, tier.z + 0.3))]);
        g.fill();
      }
    }
    // Solid end walls where the stands stop: the stepped side of the stands, a lit edge along the
    // steps, and the end of the thick back wall.
    for (const side of [-1, 1]) {
      const theta = side * span, steps = [at(STADIUM.front, theta, 0)];
      for (const tier of st.tiers) steps.push(at(tier.r0, theta, tier.z), at(tier.r1, theta, tier.z));
      const shade = g.createLinearGradient(0, at(st.outer, theta, wallTop).y, 0, at(STADIUM.front, theta, 0).y);
      shade.addColorStop(0, '#382e43'); shade.addColorStop(1, '#221b29');
      g.fillStyle = shade;
      polygon(g, [...steps, at(st.outer, theta, top.z), at(st.outer, theta, 0)]);
      g.fill();
      g.strokeStyle = 'rgba(255, 238, 230, .18)';
      g.lineWidth = Math.max(1, metresToPx(0.08, stadiumPoint(st.outer, theta, top.z)));
      g.beginPath();
      steps.forEach((p, j) => (j ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
      g.stroke();
      quad(g, [at(st.outer, theta, 0), at(st.outer + T, theta, 0), at(st.outer + T, theta, wallTop), at(st.outer, theta, wallTop)], '#2f2738');
      quad(g, [at(st.outer, theta, wallTop - 0.12), at(st.outer + T, theta, wallTop - 0.12), at(st.outer + T, theta, wallTop - 0.42), at(st.outer, theta, wallTop - 0.42)], '#c8102e');
    }
    // Floodlights at both ends.
    for (const side of [-1, 1]) {
      const theta = side * (span + 0.1), foot = stadiumPoint(st.outer + 0.8, theta, 0), headZ = wallTop + 5;
      const a = P(foot), b = P(stadiumPoint(st.outer + 0.8, theta, headZ));
      g.strokeStyle = '#15111a';
      g.lineWidth = Math.max(1.5, metresToPx(0.25, foot));
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      const lamp = [[-1, 0.5], [1, 0.5], [1, -0.5], [-1, -0.5]].map(([q, v]) => P(stadiumPoint(st.outer + 0.8, theta + q * 1.1 / st.outer, headZ + v)));
      g.save();
      g.shadowColor = 'rgba(255, 214, 140, .9)';
      g.shadowBlur = 24;
      g.fillStyle = '#fff4d6';
      polygon(g, lamp);
      g.fill();
      g.restore();
    }
    // The podium: a red glow, the dark drum with its glowing rim, then the deck.
    g.fillStyle = 'rgba(200, 16, 46, .2)';
    polygon(g, ring(PLATFORM.radius + 0.6, 0));
    g.fill();
    g.fillStyle = '#141012';
    polygon(g, ring(PLATFORM.radius, 0));
    g.fill();
    g.save();
    g.shadowColor = '#ff1f45';
    g.shadowBlur = 14;
    g.strokeStyle = '#ff3b5c';
    g.lineWidth = Math.max(1.5, metresToPx(0.05, [0, 0, 0]));
    polygon(g, ring(PLATFORM.radius, PLATFORM.top * 0.5));
    g.stroke();
    g.restore();
    const deck = ring(PLATFORM.radius, PLATFORM.top);
    const xs = deck.map(p => p.x), ys = deck.map(p => p.y);
    const shine = g.createLinearGradient(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
    shine.addColorStop(0, '#4a4244'); shine.addColorStop(.5, '#2a2425'); shine.addColorStop(1, '#3a3234');
    g.fillStyle = shine;
    polygon(g, deck);
    g.fill();
    g.strokeStyle = 'rgba(255, 255, 255, .22)';
    g.lineWidth = 1;
    g.stroke();
    // The low front wall last: it stands between the drone and the pitch.
    frontWall(g, st, true);
  }

  function draw(stamp) {
    raf = 0;
    if (dead || !size || !cam) return;
    const now = (stamp - t0) / 1000;
    const flying = flyLength > 0 && now - flyStart < flyLength;
    if (!reduced && !flying && stamp - lastDraw < interval - 2) { request(); return; }
    const dt = lastDraw ? Math.min(.1, (stamp - lastDraw) / 1000) : 0;
    lastDraw = stamp;
    const started = performance.now();
    if (flyLength > 0) {
      const t = clamp((now - flyStart) / flyLength, 0, 1);
      cam = lerpCamera(fromCam, toCam, smooth(t));
      camVersion++;
      if (intro) stands.style.opacity = String(clamp(t / 0.4, 0, 1));
      if (t >= 1) { flyLength = 0; intro = false; cam = toCam; }
    }
    if (drawnVersion !== camVersion || drawnStadium !== stadiumVersion) {
      drawStands();
      drawnVersion = camVersion;
      drawnStadium = stadiumVersion;
      order = [...bots].sort((a, b) => place(b).depth - place(a).depth);
      setRes(Math.max(0, ...bots.map(b => place(b).K)));
    }
    // A few random hops keep the stands alive: about one a second for 10 bots, four for a big crowd.
    if (!reduced && bots.length) {
      hopClock += dt * Math.min(4, .1 * bots.length) * 2 * Math.random();
      while (hopClock >= 1) { hopClock -= 1; hop(bots[Math.floor(Math.random() * bots.length)], now, .6 + Math.random() * .5); }
    }
    gaze = pointer ? (gaze ? [lerp(gaze[0], pointer[0], .25), lerp(gaze[1], pointer[1], .25)] : [...pointer]) : null;
    const d = size.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const shadow = image(sprite('shadow'));
    const poses = new Map();
    for (const bot of order) if (now >= bot.appear) poses.set(bot, pose(bot, now));
    if (shadow) {
      for (const [bot, p] of poses) {
        const air = Math.min(1, p.lift / Math.max(1, heroPx * p.K * .3));
        ctx.globalAlpha = .45 * (1 - air * .7) * p.alpha;
        ctx.setTransform(p.K * d, 0, 0, p.K * d, p.x * d, p.y * d);
        ctx.drawImage(shadow, shadowBox[0], shadowBox[1], shadowBox[2], shadowBox[3]);
      }
    }
    let busy = false;
    for (const [bot, p] of poses) {
      const look = bot.entry.look;
      const sheet = body(look.color);
      if (!sheet) { busy = true; continue; }
      ctx.globalAlpha = p.alpha;
      const r = p.tilt * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r);
      const a = p.K * p.sx, e = p.K * p.sy;
      ctx.setTransform(cos * a * d, sin * a * d, -sin * e * d, cos * e * d, p.x * d, (p.y - p.lift) * d);
      ctx.drawImage(sheet, -base[0], -base[1], cw, ch);
      const f = faceSprite(look.eyes, lightColour(look.color), state(bot, now));
      let gx = 0, gy = 0;
      if (gaze) {
        gx = clamp((gaze[0] - p.x) / 380, -1, 1);
        gy = clamp((gaze[1] - (p.y - p.lift - (base[1] - mid[1]) * p.K)) / 300, -1, 1);
      } else if (!reduced) {
        gx = .55 * Math.sin(now * .37 + bot.phase * 5);
        gy = .3 * Math.sin(now * .23 + bot.phase * 3) - .1;
      }
      ctx.drawImage(f, face.x - base[0] + gx * 1.05 * u, face.y - base[1] + gy * .9 * u, face.w, face.h);
    }
    ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    placeTags(poses);
    // Slow devices get fewer frames rather than a janky page.
    const cost = performance.now() - started;
    interval = cost > 9 ? 1000 / 15 : cost < 4 ? 1000 / FPS : interval;
    const settling = bots.some(bot => now < bot.appear + DROP);
    if (!reduced || busy || flyLength > 0 || settling) request();
  }

  function request() {
    if (raf || dead || !visible || document.hidden || !shown) return;
    raf = requestAnimationFrame(draw);
  }

  const tags = new Map();
  function tagFor(bot, kind) {
    let tag = tags.get(bot.key);
    if (!tag) {
      tag = document.createElement('div');
      tag.className = 'lobby-crowd-tag';
      tag.append(document.createElement('strong'), document.createElement('small'));
      tagLayer.append(tag);
      tags.set(bot.key, tag);
      bot.tag = tag;
    }
    const label = bot.entry.label();
    tag.classList.toggle('is-me', Boolean(bot.entry.me));
    tag.classList.toggle('is-peek', kind === 'peek');
    if (tag.firstChild.textContent !== label.name) tag.firstChild.textContent = label.name;
    const owner = label.owner || '';
    if (tag.lastChild.textContent !== owner) tag.lastChild.textContent = owner;
    tag.lastChild.hidden = !owner;
    return tag;
  }

  function placeTags(poses) {
    const now = clock();
    if (pinned && now > pinnedUntil) pinned = null;
    const show = new Map();
    for (const bot of bots) if (bot.entry.me) show.set(bot, 'me');
    for (const bot of [pinned, hovered]) if (bot && byKey.get(bot.key) === bot) show.set(bot, 'peek');
    for (const [key, tag] of tags) {
      const bot = byKey.get(key);
      if (!bot || !show.has(bot)) { tag.remove(); tags.delete(key); if (bot) bot.tag = null; }
    }
    for (const [bot, kind] of show) {
      const p = poses.get(bot);
      if (!p) continue;
      const tag = tagFor(bot, kind);
      const top = p.y - p.lift - (base[1] - headY) * p.K * p.sy;
      tag.style.transform = `translate(${p.x.toFixed(1)}px, ${top.toFixed(1)}px) translate(-50%, -100%)`;
      tag.style.zIndex = kind === 'peek' ? 2 : 1;
    }
  }

  function hit(x, y) {
    if (!cam) return null;
    const now = clock();
    for (let i = order.length - 1; i >= 0; i--) {
      const bot = order[i];
      if (now < bot.appear) continue;
      const p = pose(bot, now);
      const top = p.y - p.lift - heroPx * p.K;
      if (y < top || y > p.y - p.lift + 2) continue;
      if (Math.abs(x - p.x) <= cw * .45 * p.K) return bot;
    }
    return null;
  }

  function local(e) {
    const box = canvas.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  }
  canvas.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const bot = hit(...local(e));
    if (bot !== hovered) {
      hovered = bot;
      if (bot) hop(bot, clock(), .7);
      canvas.classList.toggle('is-hover', Boolean(bot));
      request();
    }
  });
  canvas.addEventListener('pointerleave', () => { hovered = null; canvas.classList.remove('is-hover'); request(); });
  canvas.addEventListener('click', e => {
    const bot = hit(...local(e));
    if (!bot) return;
    const now = clock();
    pinned = bot;
    pinnedUntil = now + 2.5;
    bot.state = 'wink';
    bot.stateUntil = now + .65;
    bot.hopT = -1;
    hop(bot, now);
    request();
  });

  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; request(); });
  io.observe(scene);
  const onVisible = () => request();
  document.addEventListener('visibilitychange', onVisible);

  return {
    update,
    setSize,
    fly,
    get flying() { return flyLength > 0; },
    show(on) {
      if (on === shown) return;
      shown = on;
      clearTimeout(hideTimer);
      if (on) {
        for (const el of [stands, canvas, tagLayer]) { el.hidden = false; el.classList.remove('is-out'); }
        request();
        return;
      }
      stands.style.opacity = '';
      for (const el of [stands, canvas, tagLayer]) el.classList.add('is-out');
      cancelAnimationFrame(raf);
      raf = 0;
      hideTimer = setTimeout(() => {
        for (const el of [stands, canvas, tagLayer]) el.hidden = true;
        for (const bot of byKey.values()) bot.tag?.remove();
        byKey.clear();
        bots = [];
        order = [];
        cam = null;
      }, 450);
    },
    lookAt(clientX, clientY) {
      const box = canvas.getBoundingClientRect();
      pointer = [clientX - box.left, clientY - box.top];
    },
    release() { pointer = null; },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      clearTimeout(hideTimer);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisible);
      stands.remove();
      canvas.remove();
      tagLayer.remove();
    },
  };
}
