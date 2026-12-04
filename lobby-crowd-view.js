import { COLORS } from './looks.js';
import { PLATFORM, PODIUM, STADIUM, botMetres, frontWallAngles, lerpCamera, noise, podiumBlock, stadiumPoint, wallRadius } from './lobby-crowd.js?v=6';

// Draws the drone view of a crowded lobby: the stadium on one canvas (redrawn only while the camera
// moves) and the bots on another (in the stands, and the best-rated three on a 1-2-3 podium), from
// one baked sprite per colour and one small face sprite per expression. One throttled animation loop
// that sleeps off screen, and DOM name tags only for your bot, the podium and the one under the
// pointer, keep a thousand bots cheap. Bots hop between places, so nothing ever jumps.

const INK = '#171412';
const EYE = { w: 4.7, h: 7 };
const FPS = 60;
const HOP = 0.55;
const DROP = 0.5;
const LEAVE = 0.35;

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
  // The lineup hands its bots over to this canvas mid-frame: have every sprite ready before that.
  for (const colour of Object.keys(COLORS)) image(sprite('body', colour));
  image(sprite('basket'));
  image(sprite('shadow'));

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

  // A gold star, drawn over the head of a bot on a star seat.
  let starSprite = null;
  function star() {
    if (starSprite) return starSprite;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    g.translate(32, 33);
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 12.5 : 27, a = -Math.PI / 2 + i * Math.PI / 5;
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
    const fill = g.createLinearGradient(0, -27, 0, 22);
    fill.addColorStop(0, '#fff1b0'); fill.addColorStop(.45, '#f6c945'); fill.addColorStop(1, '#c98a12');
    g.shadowColor = 'rgba(255, 196, 64, .9)';
    g.shadowBlur = 6;
    g.fillStyle = fill;
    g.fill();
    g.shadowColor = 'transparent';
    g.lineWidth = 3;
    g.lineJoin = 'round';
    g.strokeStyle = '#6b4300';
    g.stroke();
    starSprite = c;
    return c;
  }

  let size = null; // { width, height, dpr }
  let stadium = null, standsDpr = 1;
  let fromCam = null, toCam = null, cam = null, flyStart = 0, flyLength = 0, intro = false;
  let landing = null; // { done } while the drone flies back down to the lobby photo
  let standsAlpha = 1, fade = null; // the stands fade in on take-off and out on landing
  let camVersion = 0, drawnVersion = -1, stadiumVersion = 0, drawnStadium = -1, drawnDpr = 0;
  let bots = []; // in roster order, then bots on their way out
  let order = []; // drawn back to front
  let occupied = new Set(), stars = new Set(), podium = new Set(), placesKey = '';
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
    camVersion++;
    request();
  }

  // The stands are soft scenery: drawn at a lower resolution while the drone flies (every frame),
  // and sharp once it holds still (drawn once).
  function fitStands(flying) {
    standsDpr = flying ? Math.min(size.dpr, 1.25) : Math.min(size.dpr, 2);
    const sw = Math.max(1, Math.round(size.width * standsDpr)), sh = Math.max(1, Math.round(size.height * standsDpr));
    if (stands.width !== sw || stands.height !== sh) { stands.width = sw; stands.height = sh; }
  }

  function setAlpha(a) {
    if (Math.abs(a - standsAlpha) < 1e-3 && stands.style.opacity !== '') return;
    standsAlpha = a;
    stands.style.opacity = String(Math.round(a * 1000) / 1000);
  }
  // Fade the stands from where they are now to `to`, after `delay` seconds, over `seconds`.
  function fadeStands(to, delay, seconds) {
    if (reduced || seconds <= 0) { fade = null; setAlpha(to); return; }
    fade = { from: standsAlpha, to, t0: clock() + delay, len: seconds };
  }

  // Fly from `from` (or wherever the camera is now) to `to` over `seconds`.
  function fly(from, to, seconds, { entering = false } = {}) {
    const now = clock();
    fromCam = from || cam || to;
    toCam = to;
    flyStart = now;
    flyLength = reduced ? 0 : seconds;
    intro = entering && flyLength > 0;
    landing = null;
    cam = flyLength ? fromCam : toCam;
    // Taking off from the photo the stands fade in from nothing; taking off again during a landing
    // they fade back in from where they are.
    if (entering) {
      if (from) setAlpha(0);
      fadeStands(1, 0, flyLength * 0.4);
    } else if (!fade && standsAlpha < 1) fadeStands(1, 0, .4);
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

  const samePlace = (a, b) => a.size === b.size && a.world.every((v, i) => Math.abs(v - b.world[i]) < 1e-6);

  // Where a bot is now: its place, or part way along a hop to a new one (world metres + bot size).
  function spot(bot, now) {
    const m = bot.move;
    if (!m) return { world: bot.place.world, size: bot.place.size, air: 0, u: 1 };
    const u = clamp((now - m.t0) / m.len, 0, 1);
    const e = u < .5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2;
    const air = m.arc * 4 * u * (1 - u);
    const world = m.from.world.map((v, i) => lerp(v, bot.place.world[i], e));
    return { world, ground: world[2], air, size: lerp(m.from.size, bot.place.size, e), u };
  }

  // Send a bot to a new place: it hops there, starting at `start`, in about `seconds`.
  function go(bot, place, now, start = now, seconds = null) {
    const from = bot.place ? spot(bot, now) : null;
    bot.place = place;
    bot.version = -1;
    if (!from || reduced) { bot.move = null; return; }
    const distance = Math.hypot(...place.world.map((v, i) => v - from.world[i]));
    bot.move = {
      from: { world: from.world.map((v, i) => i === 2 ? v + from.air : v), size: from.size },
      t0: start, len: seconds ?? clamp(.5 + distance * .05, .55, 1.3),
      arc: .3 + Math.min(1.6, distance * .12),
    };
  }

  function newBot(key, now) {
    const bot = { key, phase: Math.random() * Math.PI * 2, blinkAt: now + 1 + Math.random() * 4, blinkT: -1, hopT: -1, state: 'open', stateUntil: 0, tilt: (Math.random() - .5) * 8, place: null, move: null, leaving: 0, version: -1 };
    byKey.set(key, bot);
    return bot;
  }

  // Seat everyone: entry.target says where (lobby-crowd.js crowdTargets). Newcomers drop into their
  // places; bots handed over from the lineup (entry.from) start where they stood on the photo and hop
  // to their seats while the drone climbs; a bot whose place changes hops over; leavers fade out.
  function update(entries, st) {
    const now = clock();
    if (st !== stadium) { stadium = st; stadiumVersion++; }
    if (landing) landing = null;
    const keep = new Set(entries.map(e => e.key));
    for (const bot of bots) if (!keep.has(bot.key) && !bot.leaving) bot.leaving = now;
    let fresh = 0, moved = 0;
    const count = Math.max(1, entries.length);
    const seated = entries.map((entry, i) => {
      let bot = byKey.get(entry.key);
      if (bot?.leaving) bot.leaving = 0;
      if (!bot) {
        bot = newBot(entry.key, now);
        if (entry.from && !reduced) {
          bot.appear = now - DROP;
          bot.place = { world: entry.from.world, size: entry.from.size };
        } else {
          bot.appear = reduced ? now
            : intro ? flyStart + flyLength * 0.55 + (i / count) * Math.min(1.2, flyLength * 0.4)
              : now + Math.min(0.6, fresh++ * 0.04);
        }
      }
      bot.entry = entry;
      const place = { world: entry.target.world, size: entry.target.size };
      if (!bot.place) bot.place = place;
      else if (!samePlace(bot.place, place)) {
        // During the take-off the lineup hops up from the podium, a few at a time.
        const start = intro ? Math.max(now, flyStart + flyLength * 0.14 + Math.min(1, moved++ * 0.07)) : now + Math.min(.5, moved++ * .025);
        go(bot, place, now, start, intro ? clamp(flyLength * 0.42, .8, 1.3) : null);
      }
      bot.rank = entry.target.rank || 0;
      bot.podium = Boolean(entry.target.podium);
      return bot;
    });
    bots = [...seated, ...bots.filter(bot => bot.leaving && !keep.has(bot.key))];
    // The stands show empty seats, star seats and podium blocks: redraw them when those change.
    occupied = new Set(entries.filter(e => !e.target.podium).map(e => e.target.seat));
    stars = new Set(entries.filter(e => e.target.rank && !e.target.podium).map(e => e.target.seat));
    podium = new Set(entries.filter(e => e.target.podium).map(e => e.target.rank));
    const key = `${[...occupied].sort((a, b) => a - b).join(',')}|${[...stars].sort((a, b) => a - b).join(',')}|${[...podium].sort().join(',')}`;
    if (key !== placesKey) { placesKey = key; stadiumVersion++; }
    camVersion++;
    request();
  }

  // Fewer than eleven again: fly back down to the photo (`to`), each bot hopping back to its place in
  // the lineup (`places`, key -> { world, size }) while the stands fade out; then `done()`.
  function land(to, places, seconds, done) {
    const now = clock();
    const left = landing ? Math.max(.8, flyStart + flyLength - now) : seconds;
    fly(null, to, left);
    landing = { done };
    fadeStands(0, left * .45, left * .5);
    let k = 0;
    const count = Math.max(1, places.size);
    for (const bot of bots) {
      const place = places.get(bot.key);
      if (!place) { if (!bot.leaving) bot.leaving = now; continue; }
      const start = now + left * .25 * (k++ / count);
      if (!samePlace(bot.place, place)) go(bot, { world: place.world, size: place.size }, now, start, left * .6);
      bot.rank = 0;
      bot.podium = false;
    }
    if (!flyLength) finishLanding();
    request();
  }

  function finishLanding() {
    const done = landing?.done;
    landing = null;
    if (done) setTimeout(done, 0);
  }

  // Bot pose this frame, in CSS px: position, scale per sprite px, squash, tilt, hop or drop height.
  function pose(bot, now) {
    let x, y, depth, K, lift = 0, shadow = null;
    if (!bot.move && bot.version === camVersion) ({ x, y, depth, K } = bot.at);
    else {
      const s = spot(bot, now);
      const p = cam.project(s.air ? [s.world[0], s.world[1], s.world[2] + s.air] : s.world);
      K = cam.f * metres.h * s.size / p.depth / heroPx;
      ({ x, y, depth } = p);
      if (s.air) {
        const q = cam.project(s.world);
        shadow = { x: q.x, y: q.y, K: cam.f * metres.h * s.size / q.depth / heroPx, air: s.air };
      }
      if (bot.move && s.u >= 1) bot.move = null;
      if (!bot.move) { bot.at = { x, y, depth, K }; bot.version = camVersion; }
    }
    const tall = heroPx * K;
    let sy = 1, tilt = bot.tilt, alpha = 1;
    const dropped = (now - bot.appear) / DROP;
    if (dropped < 1) {
      lift = (1 - dropped) ** 2 * tall * 1.8;
      alpha = clamp(dropped * 3, 0, 1);
      if (dropped > .85) sy = 1 - .14 * Math.sin((dropped - .85) / .15 * Math.PI);
    }
    if (bot.leaving) {
      const gone = (now - bot.leaving) / LEAVE;
      alpha *= clamp(1 - gone, 0, 1);
      sy *= 1 - .3 * clamp(gone, 0, 1);
    }
    if (bot.move) {
      // Crouch before a hop between places and squash on landing.
      const u = clamp((now - bot.move.t0) / bot.move.len, 0, 1);
      if (u > 0 && u < .1) sy *= 1 - .12 * Math.sin(u / .1 * Math.PI);
      else if (u > .9) sy *= 1 - .1 * Math.sin((u - .9) / .1 * Math.PI);
      else if (u > 0) sy *= 1.05;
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
    return { x, y, depth, K, sy, sx: 1 / Math.sqrt(Math.max(.6, sy)), tilt, lift, alpha, shadow };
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
    if (reduced || bot.hopT >= 0 || bot.move || bot.leaving || now < bot.appear + DROP) return;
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
  const ring = (r, z, cx = 0, cy = 0, steps = 72) => Array.from({ length: steps + 1 }, (_, i) => P([cx + r * Math.cos(i / steps * Math.PI * 2), cy + r * Math.sin(i / steps * Math.PI * 2), z]));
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
  // A vertical gradient between two screen heights.
  function vertical(g, y0, y1, stops) {
    const grad = g.createLinearGradient(0, y0, 0, y1 === y0 ? y0 + 1 : y1);
    stops.forEach(([o, c]) => grad.addColorStop(o, c));
    return grad;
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

  // Light: additive, so it brightens whatever is below it.
  function light(g, draw) {
    g.save();
    g.globalCompositeOperation = 'lighter';
    draw();
    g.restore();
  }

  // The sky behind the stands: a dusk gradient, the last of the sun, stars and two mountain ranges.
  function drawSky(g, w, h) {
    const ahead = [cam.target[0] - cam.loc[0], cam.target[1] - cam.loc[1]], len = Math.hypot(...ahead) || 1;
    const horizon = clamp(P([cam.loc[0] + ahead[0] / len * 5000, cam.loc[1] + ahead[1] / len * 5000, 0]).y, -h, 2 * h);
    g.fillStyle = vertical(g, horizon - Math.max(h, 400), horizon, [[0, '#2a1638'], [.38, '#5b2a4a'], [.78, '#c25b57'], [1, '#f0a25e']]);
    g.fillRect(0, 0, w, Math.max(0, horizon));
    const far = d => [cam.loc[0] + d[0] * 4000, cam.loc[1] + d[1] * 4000, cam.loc[2] + d[2] * 4000];
    // The sun has just set behind the mountains, a little right of the stands.
    const sun = P(far(stadiumPoint(Math.cos(.03), .5, Math.sin(.03))));
    if (sun.depth > 1) {
      const r = Math.max(w, h) * .55, glow = g.createRadialGradient(sun.x, sun.y, 0, sun.x, sun.y, r);
      glow.addColorStop(0, 'rgba(255, 196, 120, .42)'); glow.addColorStop(.35, 'rgba(255, 150, 96, .14)'); glow.addColorStop(1, 'rgba(255, 150, 96, 0)');
      g.fillStyle = glow;
      g.fillRect(0, 0, w, Math.max(0, horizon));
    }
    // Stars, fading out towards the horizon.
    g.fillStyle = '#fff6e8';
    for (let i = 0; i < 90; i++) {
      const up = .06 + noise(i, 2) ** 1.4 * .62, theta = (noise(i, 1) - .5) * 3.2;
      const p = P(far(stadiumPoint(Math.cos(up), theta, Math.sin(up))));
      if (p.depth < 1 || p.x < 0 || p.x > w || p.y < 0) continue;
      const fade = clamp((horizon - p.y) / (h * .35), 0, 1);
      if (fade <= 0) continue;
      g.globalAlpha = fade * (.25 + .6 * noise(i, 3));
      const s = .7 + noise(i, 4) * 1.1;
      g.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
    g.globalAlpha = 1;
    for (const [dist, colour, peaks] of [[420, '#5b2445', [0, 34, 58, 40, 75, 52, 30, 62, 44, 20, 0]], [300, '#3a1534', [0, 22, 40, 28, 46, 33, 18, 38, 24, 0]]]) {
      const pts = peaks.map((z, i) => P(stadiumPoint(dist, -1.25 + 2.5 * i / (peaks.length - 1), z)));
      pts.push(P(stadiumPoint(dist, 1.25, -2)), P(stadiumPoint(dist, -1.25, -2)));
      g.fillStyle = colour;
      polygon(g, pts);
      g.fill();
    }
    // Haze where the mountains meet the plain.
    g.fillStyle = vertical(g, horizon - h * .08, horizon + 2, [[0, 'rgba(236, 155, 92, 0)'], [1, 'rgba(236, 155, 92, .2)']]);
    g.fillRect(0, horizon - h * .08, w, h * .08 + 2);
    const ground = vertical(g, horizon, h, [[0, '#231b2a'], [1, '#3a3340']]);
    g.fillStyle = ground;
    g.fillRect(0, Math.max(0, horizon), w, h);
  }

  // The 1-2-3 podium for the best-rated bots: pools of light, the blocks with their numbers, and a
  // spotlight beam on each. Only blocks with a bot on them are drawn.
  const BLOCK = { 1: ['#ffe08a', '#e2ad2c', '#a87a14'], 2: ['#f2f5f8', '#bcc5d0', '#7f8a98'], 3: ['#f0b48a', '#c27a45', '#83502c'] };
  function drawPodium(g) {
    const blocks = [...podium].map(podiumBlock).map(b => ({ ...b, depth: P([...b.spot.slice(0, 2), b.top / 2]).depth })).sort((a, b) => b.depth - a.depth);
    if (!blocks.length) return;
    light(g, () => {
      for (const b of blocks) {
        const c = P([b.spot[0], b.spot[1], PLATFORM.top]), r = metresToPx(1.1, [b.spot[0], b.spot[1], PLATFORM.top]);
        const pool = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, r);
        pool.addColorStop(0, b.rank === 1 ? 'rgba(255, 214, 120, .35)' : 'rgba(255, 236, 210, .22)');
        pool.addColorStop(1, 'rgba(255, 236, 210, 0)');
        g.fillStyle = pool;
        polygon(g, ring(1.1, PLATFORM.top, b.spot[0], b.spot[1], 32));
        g.fill();
      }
    });
    for (const b of blocks) {
      const [top, front, side] = BLOCK[b.rank];
      const low = b.corners.map(([x, y]) => P([x, y, b.base])), high = b.corners.map(([x, y]) => P([x, y, b.top]));
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4, [ax, ay] = b.corners[i], [bx, by] = b.corners[j];
        const mid = [(ax + bx) / 2, (ay + by) / 2];
        const normal = [mid[0] - b.spot[0], mid[1] - b.spot[1]];
        if (normal[0] * (cam.loc[0] - mid[0]) + normal[1] * (cam.loc[1] - mid[1]) <= 0) continue;
        g.fillStyle = vertical(g, Math.min(high[i].y, high[j].y), Math.max(low[i].y, low[j].y), [[0, i === 0 ? front : side], [1, i === 0 ? side : '#2a2028']]);
        polygon(g, [low[i], low[j], high[j], high[i]]);
        g.fill();
        if (i === 0) {
          // The rank on the front of the block.
          const cx = (low[0].x + low[1].x + high[0].x + high[1].x) / 4, cy = (low[0].y + low[1].y + high[0].y + high[1].y) / 4;
          const px = Math.min(Math.abs(low[0].y - high[0].y), Math.abs(high[1].x - high[0].x) * .9) * .62;
          if (px >= 6) {
            g.save();
            g.font = `900 ${px.toFixed(1)}px Mulish, Arial, sans-serif`;
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillStyle = 'rgba(40, 20, 0, .35)';
            g.fillText(String(b.rank), cx, cy + px * .06);
            g.fillStyle = 'rgba(255, 255, 255, .95)';
            g.fillText(String(b.rank), cx, cy);
            g.restore();
          }
        }
      }
      g.fillStyle = top;
      polygon(g, high);
      g.fill();
      g.strokeStyle = 'rgba(255, 255, 255, .55)';
      g.lineWidth = 1;
      g.stroke();
    }
    // A spotlight from high above on each block.
    light(g, () => {
      for (const b of blocks) {
        const [x, y] = b.spot, across = [b.corners[1][0] - b.corners[0][0], b.corners[1][1] - b.corners[0][1]].map(v => v / PODIUM.width);
        const side = (k, z) => P([x + across[0] * k, y + across[1] * k, z]);
        const pts = [side(-.12, b.top + 7), side(.12, b.top + 7), side(.62, b.top), side(-.62, b.top)];
        const beam = g.createLinearGradient(0, pts[0].y, 0, pts[2].y);
        const warm = b.rank === 1 ? '255, 220, 140' : '255, 240, 220';
        beam.addColorStop(0, `rgba(${warm}, 0)`); beam.addColorStop(1, `rgba(${warm}, ${b.rank === 1 ? .26 : .18})`);
        g.fillStyle = beam;
        polygon(g, pts);
        g.fill();
      }
    });
  }

  function drawStands() {
    const g = sg, st = stadium, w = size.width, h = size.height;
    g.setTransform(standsDpr, 0, 0, standsDpr, 0, 0);
    g.clearRect(0, 0, w, h);
    if (!st) return;
    const span = st.span, top = st.tiers.at(-1);
    drawSky(g, w, h);
    // A soft shadow round the outside of the stadium, then the concourse floor inside its walls.
    g.fillStyle = 'rgba(8, 4, 12, .32)';
    polygon(g, outline(st, 1.4));
    g.fill();
    g.fillStyle = '#2d2634';
    polygon(g, outline(st, 0));
    g.fill();
    // The pitch round the podium, lit from the middle, with two painted rings.
    const centre = P([0, 0, 0]);
    const lit = g.createRadialGradient(centre.x, centre.y, 0, centre.x, centre.y, Math.max(1, metresToPx(STADIUM.front * 1.3, [0, 0, 0])));
    lit.addColorStop(0, '#4c4456'); lit.addColorStop(1, '#2f2937');
    g.fillStyle = lit;
    polygon(g, ring(STADIUM.front, 0));
    g.fill();
    g.lineWidth = Math.max(1, metresToPx(0.06, [0, 0, 0]));
    g.strokeStyle = 'rgba(244, 236, 226, .35)';
    polygon(g, ring(STADIUM.front - 0.55, 0));
    g.stroke();
    g.strokeStyle = 'rgba(244, 236, 226, .14)';
    polygon(g, ring(PLATFORM.radius + 0.4, 0));
    g.stroke();
    // Back wall behind the top tier: its inside face, a red band, bunting and its thick top.
    const wallTop = top.z + STADIUM.wall, T = STADIUM.thick;
    g.fillStyle = vertical(g, at(st.outer, 0, wallTop).y, at(st.outer, 0, top.z).y, [[0, '#2c2433'], [1, '#17121c']]);
    polygon(g, [...arc(st.outer, wallTop, span), ...arc(st.outer, top.z, span).reverse()]);
    g.fill();
    g.fillStyle = '#c8102e';
    polygon(g, [...arc(st.outer, wallTop - 0.12, span), ...arc(st.outer, wallTop - 0.42, span).reverse()]);
    g.fill();
    const flags = ['#f4ece2', '#f2b33d', '#c8102e', '#3f8f4f'], step = 0.62 / st.outer, count = Math.floor(2 * span / step);
    const string = arc(st.outer - 0.02, wallTop - 0.55, span);
    g.strokeStyle = 'rgba(244, 236, 226, .3)';
    g.lineWidth = Math.max(.6, metresToPx(0.02, stadiumPoint(st.outer, 0, wallTop)));
    g.beginPath();
    string.forEach((p, j) => (j ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
    g.stroke();
    for (let i = 0; i < count; i++) {
      const a = -span + (i + .5) * step + (2 * span - count * step) / 2;
      g.fillStyle = flags[i % flags.length];
      polygon(g, [at(st.outer - 0.02, a - step * .4, wallTop - 0.55), at(st.outer - 0.02, a + step * .4, wallTop - 0.55), at(st.outer - 0.02, a, wallTop - 0.9)]);
      g.fill();
    }
    g.fillStyle = '#564b62';
    polygon(g, [...arc(st.outer, wallTop, span), ...arc(st.outer + T, wallTop, span).reverse()]);
    g.fill();
    // The far stretches of the low front wall, seen from inside.
    frontWall(g, st, false);
    // Tiers from the back row to the front: the step, its riser with a red lip, empty seats, and the
    // gold seats of the star bots (their seat back and a glow round their feet).
    const empty = new Map(), gold = new Map();
    for (let k = 0; k < st.seats.length; k++) {
      const seat = st.seats[k];
      if (Math.abs(seat.theta) > span) continue;
      const list = stars.has(k) ? gold : occupied.has(k) ? null : empty;
      if (list) (list.get(seat.tier) || list.set(seat.tier, []).get(seat.tier)).push(seat);
    }
    const tiers = st.tiers.length;
    const seatBack = (seat, z) => {
      const half = STADIUM.seat * 0.3 / seat.r, r = seat.r + STADIUM.depth * 0.2;
      return [P(stadiumPoint(r, seat.theta - half, z)), P(stadiumPoint(r, seat.theta + half, z)),
        P(stadiumPoint(r, seat.theta + half * .8, z + 0.3)), P(stadiumPoint(r, seat.theta - half * .8, z + 0.3))];
    };
    for (let i = tiers - 1; i >= 0; i--) {
      const tier = st.tiers[i];
      // Higher tiers catch a little more of the evening light.
      const lift = tiers > 1 ? i / (tiers - 1) : 0;
      g.fillStyle = `rgb(${Math.round(51 + 14 * lift + (i % 2) * 6)}, ${Math.round(41 + 10 * lift + (i % 2) * 5)}, ${Math.round(63 + 14 * lift + (i % 2) * 7)})`;
      polygon(g, [...arc(tier.r0, tier.z, span), ...arc(tier.r1, tier.z, span).reverse()]);
      g.fill();
      g.fillStyle = vertical(g, at(tier.r0, 0, tier.z).y, at(tier.r0, 0, tier.below).y, [[0, '#231a2b'], [1, '#120d17']]);
      polygon(g, [...arc(tier.r0, tier.z, span), ...arc(tier.r0, tier.below, span).reverse()]);
      g.fill();
      g.strokeStyle = 'rgba(200, 16, 46, .85)';
      g.lineWidth = Math.max(1, metresToPx(0.05, stadiumPoint(tier.r0, 0, tier.z)));
      g.beginPath();
      arc(tier.r0, tier.z, span).forEach((p, j) => (j ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
      g.stroke();
      const emptySeats = empty.get(i) || [];
      if (emptySeats.length) {
        g.fillStyle = '#a60d26';
        for (const seat of emptySeats) { polygon(g, seatBack(seat, tier.z)); g.fill(); }
        g.strokeStyle = 'rgba(255, 128, 146, .45)';
        g.lineWidth = Math.max(.5, metresToPx(0.03, emptySeats[0].world));
        g.beginPath();
        for (const seat of emptySeats) { const [, , c, d] = seatBack(seat, tier.z); g.moveTo(d.x, d.y); g.lineTo(c.x, c.y); }
        g.stroke();
      }
      for (const seat of gold.get(i) || []) {
        const c = P(seat.world), r = metresToPx(0.5, seat.world);
        light(g, () => {
          const glow = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, Math.max(2, r));
          glow.addColorStop(0, 'rgba(255, 200, 80, .5)'); glow.addColorStop(1, 'rgba(255, 200, 80, 0)');
          g.fillStyle = glow;
          polygon(g, ring(0.5, tier.z, seat.world[0], seat.world[1], 20));
          g.fill();
        });
        g.fillStyle = '#e8b030';
        polygon(g, seatBack(seat, tier.z));
        g.fill();
      }
    }
    // Solid end walls where the stands stop: the stepped side of the stands, a lit edge along the
    // steps, and the end of the thick back wall.
    for (const side of [-1, 1]) {
      const theta = side * span, steps = [at(STADIUM.front, theta, 0)];
      for (const tier of st.tiers) steps.push(at(tier.r0, theta, tier.z), at(tier.r1, theta, tier.z));
      g.fillStyle = vertical(g, at(st.outer, theta, wallTop).y, at(STADIUM.front, theta, 0).y, [[0, '#382e43'], [1, '#221b29']]);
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
    // Floodlights at both ends, with soft beams down onto the pitch.
    const lamps = [];
    for (const side of [-1, 1]) {
      const theta = side * (span + 0.1), foot = stadiumPoint(st.outer + 0.8, theta, 0), headZ = wallTop + 5;
      const a = P(foot), b = P(stadiumPoint(st.outer + 0.8, theta, headZ));
      g.strokeStyle = '#15111a';
      g.lineWidth = Math.max(1.5, metresToPx(0.25, foot));
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      const lamp = [[-1, 0.5], [1, 0.5], [1, -0.5], [-1, -0.5]].map(([q, v]) => P(stadiumPoint(st.outer + 0.8, theta + q * 1.1 / st.outer, headZ + v)));
      lamps.push({ head: stadiumPoint(st.outer + 0.8, theta, headZ), foot });
      g.save();
      g.shadowColor = 'rgba(255, 214, 140, .9)';
      g.shadowBlur = 24;
      g.fillStyle = '#fff4d6';
      polygon(g, lamp);
      g.fill();
      g.restore();
    }
    light(g, () => {
      for (const { head, foot } of lamps) {
        const d = Math.hypot(foot[0], foot[1]) || 1, perp = [-foot[1] / d, foot[0] / d];
        const l = P(head), a = P([perp[0] * 2.6, perp[1] * 2.6, 0]), b = P([-perp[0] * 2.6, -perp[1] * 2.6, 0]);
        const beam = g.createLinearGradient(l.x, l.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
        beam.addColorStop(0, 'rgba(255, 236, 200, .2)'); beam.addColorStop(1, 'rgba(255, 236, 200, .02)');
        g.fillStyle = beam;
        polygon(g, [l, a, b]);
        g.fill();
      }
    });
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
    drawPodium(g);
    // The low front wall last: it stands between the drone and the pitch.
    frontWall(g, st, true);
    // A soft vignette pulls the eye to the middle.
    const r = Math.hypot(w, h) / 2, vignette = g.createRadialGradient(w / 2, h / 2, r * .55, w / 2, h / 2, r);
    vignette.addColorStop(0, 'rgba(12, 6, 18, 0)'); vignette.addColorStop(1, 'rgba(12, 6, 18, .38)');
    g.fillStyle = vignette;
    g.fillRect(0, 0, w, h);
  }

  function draw(stamp) {
    raf = 0;
    if (dead || !size || !cam) return;
    const now = (stamp - t0) / 1000;
    const flying = flyLength > 0 && now - flyStart < flyLength;
    const busyMoving = bots.some(bot => bot.move || bot.leaving || now < bot.appear + DROP);
    if (!reduced && !flying && !busyMoving && stamp - lastDraw < interval - 2) { request(); return; }
    const dt = lastDraw ? Math.min(.1, (stamp - lastDraw) / 1000) : 0;
    lastDraw = stamp;
    const started = performance.now();
    if (flyLength > 0) {
      const t = clamp((now - flyStart) / flyLength, 0, 1);
      cam = lerpCamera(fromCam, toCam, smooth(t));
      camVersion++;
      if (t >= 1) {
        flyLength = 0;
        intro = false;
        cam = toCam;
        if (landing) finishLanding();
      }
    }
    if (fade) {
      const t = clamp((now - fade.t0) / fade.len, 0, 1);
      setAlpha(lerp(fade.from, fade.to, smooth(t)));
      if (t >= 1) fade = null;
    }
    // Bots that have faded out leave for good.
    if (bots.some(bot => bot.leaving && now - bot.leaving > LEAVE)) {
      bots = bots.filter(bot => {
        if (!bot.leaving || now - bot.leaving <= LEAVE) return true;
        bot.tag?.remove();
        byKey.delete(bot.key);
        return false;
      });
    }
    const still = flyLength === 0;
    if (drawnVersion !== camVersion || drawnStadium !== stadiumVersion || (still && drawnDpr !== Math.min(size.dpr, 2))) {
      fitStands(!still);
      drawStands();
      drawnVersion = camVersion;
      drawnStadium = stadiumVersion;
      drawnDpr = standsDpr;
    }
    // A few random hops keep the stands alive: about one a second for 10 bots, four for a big crowd.
    if (!reduced && bots.length && !landing) {
      hopClock += dt * Math.min(4, .1 * bots.length) * 2 * Math.random();
      while (hopClock >= 1) { hopClock -= 1; hop(bots[Math.floor(Math.random() * bots.length)], now, .6 + Math.random() * .5); }
    }
    gaze = pointer ? (gaze ? [lerp(gaze[0], pointer[0], .25), lerp(gaze[1], pointer[1], .25)] : [...pointer]) : null;
    const d = size.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const poses = [];
    for (const bot of bots) if (now >= bot.appear) poses.push([bot, pose(bot, now)]);
    poses.sort((a, b) => b[1].depth - a[1].depth);
    order = poses.map(([bot]) => bot);
    setRes(Math.max(0, ...poses.map(([, p]) => p.K)));
    const shadow = image(sprite('shadow'));
    if (shadow) {
      for (const [, p] of poses) {
        const s = p.shadow || p;
        const air = p.shadow ? Math.min(1, s.air / 1.2) : Math.min(1, p.lift / Math.max(1, heroPx * p.K * .3));
        ctx.globalAlpha = .45 * (1 - air * .7) * p.alpha;
        ctx.setTransform(s.K * d, 0, 0, s.K * d, s.x * d, s.y * d);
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
      // A star over the head of a star-seat bot.
      if (bot.rank && !bot.podium) {
        const tall = heroPx * p.K * p.sy, px = Math.max(9, tall * .34);
        const bob = reduced ? 0 : Math.sin(now * 2.2 + bot.phase) * tall * .04;
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.drawImage(star(), p.x - px / 2, p.y - p.lift - tall - px * 1.05 + bob, px, px);
      }
    }
    ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    placeTags(poses);
    // Slow devices get fewer frames rather than a janky page.
    const cost = performance.now() - started;
    interval = cost > 12 ? 1000 / 20 : cost > 7 ? 1000 / 30 : cost < 4 ? 1000 / FPS : interval;
    if (!reduced || busy || flyLength > 0 || busyMoving || fade) request();
  }

  function request() {
    if (raf || dead || !visible || document.hidden || !shown) return;
    raf = requestAnimationFrame(draw);
  }

  // Name tags: always for your bot and the three on the podium (with their medal and rating), and for
  // the bot under the pointer.
  const tags = new Map();
  function tagFor(bot, kind) {
    let tag = tags.get(bot.key);
    if (!tag) {
      tag = document.createElement('div');
      tag.className = 'lobby-crowd-tag';
      const medal = document.createElement('i');
      medal.className = 'lobby-crowd-medal';
      const name = document.createElement('strong');
      const line = document.createElement('small');
      name.append(medal, document.createElement('span'));
      tag.append(name, line);
      tagLayer.append(tag);
      tags.set(bot.key, tag);
      tag.parts = { medal, name: name.lastChild, line };
      bot.tag = tag;
    }
    const label = bot.entry.label();
    const rank = bot.podium ? bot.rank : 0;
    tag.classList.toggle('is-me', Boolean(bot.entry.me));
    tag.classList.toggle('is-peek', kind === 'peek');
    tag.classList.toggle('is-star', Boolean(rank));
    tag.dataset.rank = String(rank || bot.rank || '');
    const { medal, name, line } = tag.parts;
    medal.hidden = !rank;
    if (medal.textContent !== String(rank)) medal.textContent = rank ? String(rank) : '';
    if (name.textContent !== label.name) name.textContent = label.name;
    const rating = Number.isFinite(bot.entry.rating) && (rank || kind === 'peek' || bot.rank) ? `${bot.entry.rating} rating` : '';
    const text = [label.owner, rating].filter(Boolean).join(' · ');
    if (line.textContent !== text) line.textContent = text;
    line.hidden = !text;
    return tag;
  }

  let podiumWidth = 0;
  function placeTags(poses) {
    const now = clock();
    if (pinned && now > pinnedUntil) pinned = null;
    const show = new Map();
    for (const bot of bots) if (bot.podium && !bot.leaving) show.set(bot, 'star');
    for (const bot of bots) if (bot.entry.me && !bot.leaving) show.set(bot, 'me');
    for (const bot of [pinned, hovered]) if (bot && byKey.get(bot.key) === bot && !bot.leaving) show.set(bot, 'peek');
    for (const [key, tag] of tags) {
      const bot = byKey.get(key);
      if (!bot || !show.has(bot)) { tag.remove(); tags.delete(key); if (bot) bot.tag = null; }
    }
    // Podium tags are kept narrower than the gap between two blocks.
    const a = cam.project(podiumBlock(1).spot), b = cam.project(podiumBlock(2).spot), width = Math.round(Math.max(64, Math.abs(a.x - b.x) - 6));
    if (width !== podiumWidth) { podiumWidth = width; tagLayer.style.setProperty('--podium-w', `${width}px`); }
    const byBot = new Map(poses);
    for (const [bot, kind] of show) {
      const p = byBot.get(bot);
      if (!p) continue;
      const tag = tagFor(bot, kind);
      const top = p.y - p.lift - (base[1] - headY) * p.K * p.sy;
      tag.style.transform = `translate(${p.x.toFixed(1)}px, ${top.toFixed(1)}px) translate(-50%, -100%)`;
      tag.style.zIndex = kind === 'peek' ? 3 : kind === 'me' ? 2 : 1;
      tag.style.opacity = p.alpha < 1 ? String(p.alpha) : '';
    }
  }

  function hit(x, y) {
    if (!cam) return null;
    const now = clock();
    for (let i = order.length - 1; i >= 0; i--) {
      const bot = order[i];
      if (now < bot.appear || bot.leaving) continue;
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

  function reset() {
    for (const el of [stands, canvas, tagLayer]) el.hidden = true;
    for (const bot of byKey.values()) bot.tag?.remove();
    tags.clear();
    byKey.clear();
    bots = [];
    order = [];
    cam = null;
    landing = null;
    fade = null;
    hovered = pinned = null;
    stands.style.opacity = '';
    standsAlpha = 1;
  }

  return {
    update,
    setSize,
    fly,
    land,
    get flying() { return flyLength > 0; },
    get landing() { return Boolean(landing); },
    show(on, { instant = false } = {}) {
      if (on === shown) return;
      shown = on;
      clearTimeout(hideTimer);
      if (on) {
        for (const el of [stands, canvas, tagLayer]) { el.hidden = false; el.classList.remove('is-out'); }
        request();
        return;
      }
      cancelAnimationFrame(raf);
      raf = 0;
      landing = null;
      // After a landing the garage bots take over exactly where the canvas bots stand: swap without a
      // fade, a moment later, so the garage bots have painted before the canvas goes.
      if (instant) { hideTimer = setTimeout(reset, 120); return; }
      for (const el of [stands, canvas, tagLayer]) el.classList.add('is-out');
      hideTimer = setTimeout(reset, 450);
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
