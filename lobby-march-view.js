import { COLORS } from './looks.js';
import { BOT, HQ, LEAVE, PACE, RIFT, RIFT_ME, ROAD, ROOM, SPAWN, START, START_END, STEP, beamOut, clamp, ground, hqView, lerp, lerpView, marchView, noise, orbit, portal, room, shapeScale, slot, smooth, startAt, walk, world } from './lobby-march.js?v=8';

// Draws the lobby (lobby-march.js): the world (sky, hills, the road and the HQ) on one canvas, the
// bots and their portals on another above the HQ's game screens, so your bot sits in front of them.
// Bots are drawn from one baked sprite per colour (front and back) and a face sprite per expression,
// stretched to each bot's shape, in one throttled loop that sleeps off screen; DOM name tags only for
// you, the best-rated three and the bot under the pointer. Nothing jumps: bots arrive and leave by
// portal and hop between places.

const INK = '#171412';
const EYE = { w: 4.7, h: 7 };
const FPS = 60;
const HOP = 0.55;
const TAU = Math.PI * 2;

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

export function createMarchView(scene, { meta, sprite, reduced = false }) {
  const B = meta.bot;
  const crop = B.crop;
  const cw = crop[2] - crop[0], ch = crop[3] - crop[1];
  const base = [B.base[0] - crop[0], B.base[1] - crop[1]];
  const headY = B.head[1] - crop[1];
  const heroPx = base[1] - headY;
  const centres = B.eyes.map(e => [e.c[0] - crop[0], e.c[1] - crop[1]]);
  const eyeH = Math.hypot(B.eyes[0].top[0] - B.eyes[0].bottom[0], B.eyes[0].top[1] - B.eyes[0].bottom[1]);
  const u = eyeH / EYE.h * .88;
  const mid = [(centres[0][0] + centres[1][0]) / 2, (centres[0][1] + centres[1][1]) / 2];
  const halfGap = Math.hypot(centres[1][0] - centres[0][0], centres[1][1] - centres[0][1]) / 2 / u;
  const face = { x: mid[0] - 10 * u, y: mid[1] - 6 * u, w: 20 * u, h: 12 * u };
  const shadowBox = [B.shadow[0] - B.base[0], B.shadow[1] - B.base[1], B.shadow[2] - B.shadow[0], B.shadow[3] - B.shadow[1]];

  // How wide the body is at the eyes, for the eye that peeks round the side of your bot seen from behind.
  const eyeY = (B.eyes[0].c[1] + B.eyes[1].c[1]) / 2 - crop[1];
  const sideAt = 0.4 * heroPx;

  // The world under the game screens of the HQ (the stage puts those between), the bots over them.
  const layer = className => {
    const c = document.createElement('canvas');
    c.className = className;
    c.setAttribute('aria-hidden', 'true');
    c.hidden = true;
    return c;
  };
  const bg = layer('lobby-march lobby-march-bg');
  const fg = layer('lobby-march lobby-march-fg');
  const tagLayer = document.createElement('div');
  tagLayer.className = 'lobby-march-tags';
  tagLayer.setAttribute('aria-hidden', 'true');
  tagLayer.hidden = true;
  scene.append(bg, fg, tagLayer);
  const g = bg.getContext('2d');
  const ctx = fg.getContext('2d');
  const canvas = fg;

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

  // Your bot seen from behind: the shell mirrored (the light comes from the other side) with its
  // lower half in shade, no face.
  const backs = new Map();
  function back(colour) {
    let c = backs.get(colour);
    if (c) return c;
    const front = body(colour);
    if (!front) return null;
    c = bake(cw, ch);
    const b = c.getContext('2d');
    b.translate(c.width, 0);
    b.scale(-1, 1);
    b.drawImage(front, 0, 0, c.width, c.height);
    b.setTransform(1, 0, 0, 1, 0, 0);
    b.globalCompositeOperation = 'source-atop';
    const shade = b.createLinearGradient(0, 0, 0, c.height);
    shade.addColorStop(0, 'rgba(20, 8, 24, 0)'); shade.addColorStop(.55, 'rgba(20, 8, 24, .12)'); shade.addColorStop(1, 'rgba(20, 8, 24, .38)');
    b.fillStyle = shade;
    b.fillRect(0, 0, c.width, c.height);
    backs.set(colour, c);
    return c;
  }

  let size = null, region = null;
  let mode = 'march', startT = 0; // 'march', 'start' (beam out, swing round, walk to the HQ) or 'hq'
  let cam = null, camKey = '';
  const bots = new Map();
  let order = [];
  let first = true; // bots already checked in when the lobby opens are marching; later ones come by portal
  let gazeX = null, look = 0; // HQ: where your game's screen is, and how far your bot has turned to it
  let pointer = null, gaze = null, hovered = null, pinned = null, pinnedUntil = 0;
  let raf = 0, lastDraw = 0, visible = true, dead = false, shown = false, hideTimer = 0;
  let interval = 1000 / FPS, hopClock = 0, travel = 0, lastHq = HQ.far, walkRate = 1, inside = null;
  const t0 = performance.now();
  const clock = () => (performance.now() - t0) / 1000;

  function setSize(next) {
    size = next;
    for (const c of [bg, fg]) {
      const w = Math.max(1, Math.round(next.width * next.dpr)), h = Math.max(1, Math.round(next.height * next.dpr));
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    }
    if (!region) region = { left: 0, top: 0, width: next.width, height: next.height };
    request();
  }
  function setRegion(next) { region = next; request(); }

  function setRes(maxK) {
    if (!size) return;
    const want = clamp(Math.ceil(maxK * 1.15 * size.dpr * 8) / 8, .125, 2);
    if (want > res || want < res / 2) {
      res = want;
      bodies.clear();
      backs.clear();
      faces.clear();
    }
  }

  // The roster: { key, look, me, place (0 = your spot in front, then lobby-march.js places), rank,
  // rating, label }. Newcomers come by portal (your bot too, the first time); leavers beam up.
  function update(entries) {
    const now = clock();
    const keep = new Set(entries.map(e => e.key));
    let gone = 0, fresh = 0;
    for (const bot of bots.values()) if (!keep.has(bot.key) && !bot.leaveT) bot.leaveT = now + Math.min(.6, gone++ * .04);
    for (const entry of entries) {
      let bot = bots.get(entry.key);
      if (bot?.leaveT) bot.leaveT = 0;
      if (!bot) {
        bot = { key: entry.key, phase: Math.random() * 2, blinkAt: now + 1 + Math.random() * 4, blinkT: -1, hopT: -1, state: 'open', stateUntil: 0, tilt: (Math.random() - .5) * 6, spawnT: null, leaveT: 0 };
        if (!reduced && mode === 'march' && (entry.me || !first)) bot.spawnT = now + (entry.me ? .25 : Math.min(2.4, fresh++ * .16));
        bots.set(entry.key, bot);
      } else if (bot.place !== entry.place && !reduced) bot.from = { place: bot.place, t: now };
      bot.place = entry.place;
      bot.entry = entry;
      bot.shape = shapeScale(entry.look?.shape);
      bot.me = Boolean(entry.me);
      bot.rank = entry.rank || 0;
    }
    first = false;
    request();
  }

  // The round has started: everyone else beams off to their game, the camera swings round behind your
  // bot and it walks up the road to the HQ. `direct` (the page opened mid-round) skips to the walk.
  function start({ direct = false } = {}) {
    if (mode !== 'march') return;
    const now = clock();
    mode = 'start';
    // Opened mid-round (or no motion): straight to your chair inside.
    startT = reduced || direct ? now - START_END : now;
    lastHq = HQ.far;
    const others = [...bots.values()].filter(bot => !bot.me && !bot.leaveT);
    others.forEach((bot, i) => { bot.leaveT = now + (direct || reduced ? 0 : (i / Math.max(1, others.length)) * START.beam); });
    request();
  }
  // Back to the waiting room (a new round opened).
  function march() {
    mode = 'march';
    request();
  }

  const placeOf = place => (place === 0 ? [0, 0, 0] : world(slot(place)));
  function botWorld(bot, now) {
    const p = placeOf(bot.place);
    if (!bot.from) return p;
    const u = (now - bot.from.t) / .7;
    if (u >= 1) { bot.from = null; return p; }
    const a = placeOf(bot.from.place), e = smooth(u);
    return [lerp(a[0], p[0], e), lerp(a[1], p[1], e), lerp(a[2], p[2], e) + 4 * u * (1 - u) * .8];
  }

  // Is this bot walking right now? Everyone marches in the waiting room; your bot keeps marching
  // while the camera swings round, walks to the HQ and then stands still in front of it.
  function walking(bot, now) {
    if (mode === 'march') return true;
    if (!bot.me) return true;
    const s = startAt(now - startT);
    return mode === 'start' && s.inside < .5 && !s.done;
  }

  // Bot pose this frame, in CSS px: base position, scale per sprite px, squash, tilt, bounce, its
  // ground point and portal, and how far round the camera has come (0 front, 1 back).
  function pose(bot, now) {
    const p = botWorld(bot, now);
    let lift = 0, alpha = 1, squash = 1, port = null;
    if (bot.spawnT !== null) {
      const pt = portal(now - bot.spawnT, bot.me ? RIFT_ME : RIFT);
      port = pt;
      if (pt.done) bot.spawnT = null;
      if (pt.lift === null) alpha = 0;
      else { lift = pt.lift; alpha = clamp((now - bot.spawnT - .28 * SPAWN) / .12, 0, 1); }
      squash = 1 - .16 * pt.squash;
    }
    if (bot.leaveT && now >= bot.leaveT) {
      const b = beamOut(now - bot.leaveT, bot.me ? RIFT_ME : RIFT);
      port = { ...b, ring: null, leaving: true };
      lift = b.lift;
      alpha *= b.alpha;
    }
    const size = bot.me ? BOT.me : 1;
    const q = cam.project([p[0], p[1], p[2] + lift]);
    const K = cam.f * BOT.h * size / q.depth / heroPx;
    const tall = heroPx * K;
    // Far bots fade into the evening haze rather than crowd the horizon.
    alpha *= 1 - clamp((q.depth - 40) / 150, 0, .82);
    let tilt = bot.tilt, sy = squash, bounce = 0;
    if (!reduced) {
      if (walking(bot, now) && lift === 0) {
        // On the way to the HQ your bot strides out to keep up with the steady pace.
        const w = walk(bot.me && mode !== 'march' ? now * walkRate : now, bot.phase);
        tilt += 4.5 * w.sway;
        bounce = w.bounce * .05 * tall * bot.shape.y;
        sy *= w.squash;
      } else sy *= 1 + .018 * Math.sin(now * TAU / 3.4 + bot.phase * 3);
      if (bot.hopT >= 0) {
        const h = (now - bot.hopT) / HOP;
        if (h >= 1) bot.hopT = -1;
        else {
          bounce += Math.sin(h * Math.PI) * .45 * tall * (bot.hopPower || 1);
          sy *= h < .12 ? 1 - .12 * Math.sin(h / .12 * Math.PI) : h > .86 ? 1 - .1 * Math.sin((h - .86) / .14 * Math.PI) : 1.04;
        }
      }
    }
    if (bot.me && mode !== 'march') tilt += look * 3;
    const turned = clamp((cam.view.yaw - .42 * Math.PI) / (.16 * Math.PI), 0, 1);
    return { x: q.x, y: q.y, depth: q.depth, K, lift: bounce, alpha, tilt, sy, sx: 1 / Math.sqrt(Math.max(.6, sy)), world: p, air: lift, port, turned, sxs: bot.shape.x, sys: bot.shape.y };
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
    if (reduced || bot.hopT >= 0 || bot.spawnT !== null || bot.leaveT || bot.from) return;
    bot.hopT = now;
    bot.hopPower = power;
  }

  // --- Drawing helpers -----------------------------------------------------------------------------
  const P = p => cam.project(p);
  const px = (m, at) => cam.f * m / Math.max(.05, P(at).depth);
  function polygon(c, points) {
    c.beginPath();
    points.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)));
    c.closePath();
  }
  const circle = (x, y, z, r, steps = 24) => Array.from({ length: steps }, (_, i) => P([x + r * Math.cos(i / steps * TAU), y + r * Math.sin(i / steps * TAU), z]));
  const inFront = (...pts) => pts.every(p => p.depth > .4);
  function vertical(c, y0, y1, stops) {
    const grad = c.createLinearGradient(0, y0, 0, y1 === y0 ? y0 + 1 : y1);
    stops.forEach(([o, col]) => grad.addColorStop(o, col));
    return grad;
  }
  function light(c, draw) {
    c.save();
    c.globalCompositeOperation = 'lighter';
    draw();
    c.restore();
  }
  // A strip of ground from y0 to y1 between x0 and x1, following the hill, cut into quads that are
  // all in front of the camera.
  function strip(c, x0, x1, y0, y1, fill, lift = 0) {
    const ys = [];
    for (let y = y0; y < y1;) { ys.push(y); y += clamp(Math.abs(y - cam.loc[1]) * .06, .5, 24); }
    ys.push(y1);
    c.fillStyle = fill;
    c.strokeStyle = fill;
    c.lineWidth = .75;
    for (let i = 0; i < ys.length - 1; i++) {
      const a = ys[i], b = ys[i + 1];
      const q = [P([x0, a, ground(a) + lift]), P([x1, a, ground(a) + lift]), P([x1, b, ground(b) + lift]), P([x0, b, ground(b) + lift])];
      if (!inFront(...q)) continue;
      polygon(c, q);
      c.fill();
      c.stroke();
    }
  }

  // --- The world: sky, hills, the road and the HQ ---------------------------------------------------
  function drawWorld(now, hq) {
    const w = size.width, h = size.height;
    g.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const ahead = [cam.target[0] - cam.loc[0], cam.target[1] - cam.loc[1]], len = Math.hypot(...ahead) || 1;
    const far = d => [cam.loc[0] + d[0] * 4000, cam.loc[1] + d[1] * 4000, cam.loc[2] + d[2] * 4000];
    const horizon = clamp(P(far([ahead[0] / len, ahead[1] / len, 0])).y, -h, 2 * h);
    g.fillStyle = vertical(g, horizon - Math.max(h, 400), horizon, [[0, '#1d1031'], [.4, '#4a2346'], [.8, '#b4565a'], [1, '#f2a15e']]);
    g.fillRect(0, 0, w, Math.max(0, horizon) + 2);
    // The sun has just set behind the HQ, down the road.
    const sun = P(far([0, -1, .02]));
    if (sun.depth > 1) {
      const r = Math.max(w, h) * .6, glow = g.createRadialGradient(sun.x, sun.y, 0, sun.x, sun.y, r);
      glow.addColorStop(0, 'rgba(255, 196, 120, .5)'); glow.addColorStop(.35, 'rgba(255, 150, 96, .16)'); glow.addColorStop(1, 'rgba(255, 150, 96, 0)');
      g.fillStyle = glow;
      g.fillRect(0, 0, w, Math.max(0, horizon));
    }
    g.fillStyle = '#fff6e8';
    for (let i = 0; i < 140; i++) {
      const up = .07 + noise(i, 2) ** 1.5 * .7, az = noise(i, 1) * TAU;
      const p = P(far([Math.cos(up) * Math.cos(az), Math.cos(up) * Math.sin(az), Math.sin(up)]));
      if (p.depth < 1 || p.x < 0 || p.x > w || p.y < 0) continue;
      const fade = clamp((horizon - p.y) / (h * .3), 0, 1);
      if (fade <= 0) continue;
      g.globalAlpha = fade * (.25 + .6 * noise(i, 3));
      const s = .7 + noise(i, 4) * 1.1;
      g.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
    g.globalAlpha = 1;
    // Two ranges of hills all round, far away.
    for (const [dist, colour, top, salt] of [[900, '#4f2142', 70, 5], [620, '#34142f', 45, 9]]) {
      const pts = [];
      for (let i = 0; i <= 96; i++) {
        const az = i / 96 * TAU, z = top * (.35 + .65 * noise(i % 96, salt));
        const p = P([Math.cos(az) * dist, Math.sin(az) * dist, z]);
        if (p.depth > 1) pts.push(p);
        else if (pts.length > 1) { fillRange(pts, colour, h); pts.length = 0; }
      }
      if (pts.length > 1) fillRange(pts, colour, h);
    }
    g.fillStyle = vertical(g, horizon - h * .06, horizon + 2, [[0, 'rgba(242, 161, 94, 0)'], [1, 'rgba(242, 161, 94, .22)']]);
    g.fillRect(0, horizon - h * .06, w, h * .06 + 2);
    g.fillStyle = vertical(g, horizon, h, [[0, '#2b2131'], [1, '#3d3244']]);
    g.fillRect(0, Math.max(0, horizon), w, h);
    // The hill behind the march, then the road on it: verges, surface, edge lines, centre dashes.
    const back = Math.max(cam.loc[1] - 140, -HQ.far - 40), end = 900;
    strip(g, -90, 90, Math.max(0, back), end, '#2e2536');
    strip(g, -ROAD.half - 1.2, ROAD.half + 1.2, back, end, '#352c3c', .005);
    strip(g, -ROAD.half, ROAD.half, back, end, '#423a49', .01);
    for (const side of [-1, 1]) strip(g, side * ROAD.half - .07, side * ROAD.half + .07, back, end, 'rgba(244, 236, 226, .45)', .015);
    const dash = 4, shift = ((travel % dash) + dash) % dash;
    for (let y = Math.floor(back / dash) * dash + shift; y < 260; y += dash) strip(g, -.08, .08, y, y + 1.8, 'rgba(244, 236, 226, .55)', .02);
    // The HQ at the end of the road, from the start of the round.
    if (hq !== null) drawHq(hq);
    // Street lamps both sides, moving past with the march.
    const gap = 16, lamps = [], lshift = ((travel % gap) + gap) % gap;
    for (let y = Math.floor(back / gap) * gap + lshift; y < 220; y += gap) {
      if (hq !== null && y < -hq + 2) continue;
      for (const side of [-1, 1]) lamps.push([side * (ROAD.half + 1.4), y]);
    }
    lamps.sort((a, b) => P([b[0], b[1], 0]).depth - P([a[0], a[1], 0]).depth);
    for (const [x, y] of lamps) {
      const z = ground(y), foot = P([x, y, z]), head = P([x, y, z + 4.6]);
      if (!inFront(foot, head)) continue;
      g.strokeStyle = '#17121d';
      g.lineWidth = Math.max(1, px(.16, [x, y, z]));
      g.beginPath(); g.moveTo(foot.x, foot.y); g.lineTo(head.x, head.y); g.stroke();
      const arm = P([x - Math.sign(x) * .9, y, z + 4.6]);
      g.beginPath(); g.moveTo(head.x, head.y); g.lineTo(arm.x, arm.y); g.stroke();
      const r = px(1.6, [x, y, z]);
      if (r < 1.5) continue;
      light(g, () => {
        const glow = g.createRadialGradient(arm.x, arm.y, 0, arm.x, arm.y, Math.max(2, r));
        glow.addColorStop(0, 'rgba(255, 226, 160, .55)'); glow.addColorStop(1, 'rgba(255, 226, 160, 0)');
        g.fillStyle = glow;
        g.fillRect(arm.x - r, arm.y - r, 2 * r, 2 * r);
        const pool = circle(x - Math.sign(x) * 1.4, y, z + .02, 2.4, 16);
        g.fillStyle = 'rgba(255, 214, 150, .07)';
        polygon(g, pool);
        g.fill();
      });
    }
    // Haze towards the horizon.
    g.fillStyle = vertical(g, horizon - h * .2, horizon + h * .08, [[0, 'rgba(120, 60, 90, 0)'], [.7, 'rgba(150, 80, 100, .18)'], [1, 'rgba(150, 80, 100, 0)']]);
    g.fillRect(0, horizon - h * .2, w, h * .28);
  }
  function fillRange(pts, colour, h) {
    g.fillStyle = colour;
    g.beginPath();
    g.moveTo(pts[0].x, h * 2);
    for (const p of pts) g.lineTo(p.x, p.y);
    g.lineTo(pts.at(-1).x, h * 2);
    g.closePath();
    g.fill();
  }

  // The HQ: a long low building across the end of the road with a dark screen wall (the stage puts
  // the game screens on it), lit windows, a glowing entrance and its sign on the roof.
  function drawHq(dist) {
    const y = -dist, W = HQ.width / 2, T = HQ.tall;
    const q = (x0, z0, x1, z1) => [P([x0, y, z0]), P([x1, y, z0]), P([x1, y, z1]), P([x0, y, z1])];
    const face = q(-W, 0, W, T);
    if (!inFront(...face)) return;
    g.fillStyle = vertical(g, face[3].y, face[0].y, [[0, '#2c2338'], [1, '#17111c']]);
    polygon(g, face);
    g.fill();
    g.fillStyle = '#c8102e';
    polygon(g, q(-W, T - .35, W, T));
    g.fill();
    for (let row = 0; row < 3; row++) for (let col = 0; col < 26; col++) {
      const x = -W + 1.4 + col * 2.4, z = 1 + row * 1.25;
      if (Math.abs(x) < 4) continue;
      const on = noise(row * 31 + col, 12) > .35;
      g.fillStyle = on ? 'rgba(255, 207, 122, .75)' : '#3a3046';
      polygon(g, q(x, z, x + 1.3, z + .75));
      g.fill();
    }
    // The screen wall over the entrance.
    g.fillStyle = '#0f0b14';
    polygon(g, q(-W + 1, HQ.wall[0], W - 1, HQ.wall[1]));
    g.fill();
    g.strokeStyle = 'rgba(126, 231, 255, .25)';
    g.lineWidth = 1;
    g.stroke();
    // The entrance, open and lit, with its light spilling down the road.
    const door = q(-2.2, 0, 2.2, 3.2);
    g.fillStyle = vertical(g, door[3].y, door[0].y, [[0, '#ffd99a'], [1, '#ff9f5a']]);
    polygon(g, door);
    g.fill();
    light(g, () => {
      g.fillStyle = 'rgba(255, 190, 120, .12)';
      polygon(g, [P([-2.2, y, .02]), P([2.2, y, .02]), P([4.5, y + 14, .02]), P([-4.5, y + 14, .02])]);
      g.fill();
    });
    // The sign on the roof.
    const sign = P([0, y, T + 1.1]), tall = px(1.5, [0, y, T + 1.1]);
    if (tall >= 5) {
      g.save();
      g.font = `900 ${tall.toFixed(1)}px Mulish, Arial, sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.shadowColor = 'rgba(255, 40, 70, .9)';
      g.shadowBlur = tall * .5;
      g.fillStyle = '#fff4ec';
      g.fillText('GROCERY BOT HQ', sign.x, sign.y);
      g.restore();
    }
  }

  // --- Inside the HQ ---------------------------------------------------------------------------
  // A dark screening room: the screen wall across the top (the game screens go on it), a carpeted
  // floor running back to it, light strips on the ceiling, the glow of the screens on everything.
  function drawRoom() {
    const w = size.width, h = size.height, { band } = room(region, h);
    g.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
    g.fillStyle = vertical(g, 0, h, [[0, '#120c1a'], [.55, '#1c1327'], [1, '#0d0912']]);
    g.fillRect(0, 0, w, h);
    const vx = band.left + band.width / 2, vy = band.top + (band.bottom - band.top) * .55, floor = band.bottom + (h - band.bottom) * .12;
    g.fillStyle = vertical(g, floor, h, [[0, '#2a1630'], [1, '#43172a']]);
    g.fillRect(0, floor, w, h - floor);
    // Carpet seams running back to the screens.
    g.strokeStyle = 'rgba(255, 255, 255, .05)';
    g.lineWidth = 1;
    for (let i = -10; i <= 10; i++) {
      const bx = vx + i * w * .11, t = (floor - vy) / (h - vy);
      g.beginPath(); g.moveTo(bx, h); g.lineTo(vx + (bx - vx) * t, floor); g.stroke();
    }
    // Light strips on the ceiling, closing in on the screens.
    for (let i = 0; i < 4; i++) {
      const t = .25 + i * .22, y = lerp(0, band.top * .7, 1 - t), half = w * .45 * (1 - t * .6);
      g.fillStyle = `rgba(255, 226, 190, ${(.06 + .05 * (1 - t)).toFixed(3)})`;
      g.fillRect(vx - half, y, 2 * half, Math.max(1.5, 6 * (1 - t)));
    }
    // The screen wall, and its glow on the room.
    g.fillStyle = '#07050b';
    g.fillRect(band.left - 18, band.top - 12, band.width + 36, band.bottom - band.top + 24);
    g.strokeStyle = 'rgba(126, 231, 255, .22)';
    g.strokeRect(band.left - 18, band.top - 12, band.width + 36, band.bottom - band.top + 24);
    light(g, () => {
      const glow = g.createRadialGradient(vx, band.bottom, 0, vx, band.bottom, Math.max(w, h) * .7);
      glow.addColorStop(0, 'rgba(90, 150, 255, .16)'); glow.addColorStop(1, 'rgba(90, 150, 255, 0)');
      g.fillStyle = glow;
      g.fillRect(0, 0, w, h);
    });
    const r = Math.hypot(w, h) / 2, vignette = g.createRadialGradient(w / 2, h / 2, r * .5, w / 2, h / 2, r);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)'); vignette.addColorStop(1, 'rgba(0, 0, 0, .45)');
    g.fillStyle = vignette;
    g.fillRect(0, 0, w, h);
  }

  // Your bot inside: it comes in where it walked through the door and hops into its chair in the
  // bottom left, then sits back and watches, its head turned to your game.
  function seated(bot, now, s) {
    const { chair } = room(region, size.height);
    const end = orbit(hqView(region)), q = end.project([0, 0, 0]);
    const K0 = end.f * BOT.h * BOT.me / q.depth / heroPx, K1 = chair.tall / heroPx, u = s.sit;
    const K = Math.exp(lerp(Math.log(K0), Math.log(K1), u));
    const hopUp = Math.sin(u * Math.PI) * .2 * region.height;
    let sy = 1, tilt = -2.5 * u + look * 3;
    if (!reduced) {
      if (u > .85 && u < 1) sy = 1 - .1 * Math.sin((u - .85) / .15 * Math.PI);
      if (u >= 1) sy = 1 + .015 * Math.sin(now * TAU / 3.6 + bot.phase * 3);
    }
    return { x: lerp(q.x, chair.x, u), y: lerp(q.y, chair.y, u), depth: 1, K, lift: hopUp, alpha: 1, tilt, sy, sx: 1 / Math.sqrt(Math.max(.6, sy)),
      world: [0, 0, 0], air: 0, port: null, turned: 1, sxs: bot.shape.x, sys: bot.shape.y, chair: u };
  }

  // A red gaming chair seen from behind: armrests either side and a low back over the lower part of
  // the bot, low enough for the eye that peeks round its side. Sized to the bot's shape.
  function drawChair(p, d) {
    // The chair stands in its place from the moment you are inside; the bot hops into it.
    const { chair } = room(region, size.height);
    const W = .86 * chair.tall * p.sxs, back = ROOM.back * chair.tall * p.sys, cx = chair.x, cy = chair.y;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.globalAlpha = 1;
    for (const side of [-1, 1]) {
      const ax = cx + side * W * .62;
      ctx.fillStyle = '#2a2230';
      ctx.beginPath();
      ctx.roundRect(ax - W * .08, cy - back * 1.05, W * .16, back * 1.4, W * .06);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, .12)';
      ctx.fillRect(ax - W * .06, cy - back * 1.02, W * .12, Math.max(1, W * .02));
    }
    const top = cy - back, left = cx - W * .56, width = W * 1.12;
    const fill = ctx.createLinearGradient(0, top, 0, cy + back * .4);
    fill.addColorStop(0, '#e0283f'); fill.addColorStop(.5, '#b30d28'); fill.addColorStop(1, '#6e0818');
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(left, top, width, back * 1.4, [W * .2, W * .2, 0, 0]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, .28)';
    ctx.lineWidth = Math.max(1, W * .015);
    ctx.beginPath();
    ctx.roundRect(left + W * .02, top + W * .02, width - W * .04, back * 1.4, [W * .18, W * .18, 0, 0]);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(40, 0, 10, .35)';
    for (const k of [-.18, .18]) { ctx.beginPath(); ctx.moveTo(cx + k * W, top + back * .25); ctx.lineTo(cx + k * W, cy + back * .4); ctx.stroke(); }
  }

  // --- Portals ------------------------------------------------------------------------------------
  // The rift: a swirling disc in the sky above the spot, the beam down to it and the shockwave ring
  // where the bot lands.
  function drawPortal(p, port, me, now) {
    const [x, y, z] = p.world, top = z + (me ? RIFT_ME : RIFT), r = me ? 1.35 : 1.05;
    light(ctx, () => {
      if (port.ring !== null && port.ring !== undefined && port.ring < 1) {
        ctx.strokeStyle = `rgba(140, 225, 255, ${(.85 * (1 - port.ring)).toFixed(3)})`;
        ctx.lineWidth = Math.max(1, px(.09, [x, y, z]));
        polygon(ctx, circle(x, y, z + .02, .35 + 1.6 * port.ring));
        ctx.stroke();
      }
      if (port.beam > 0) {
        const wide = .5 * port.beam;
        const a = P([x - wide, y, z]), b = P([x + wide, y, z]), c = P([x + wide * .6, y, top]), d = P([x - wide * .6, y, top]);
        const beam = ctx.createLinearGradient(0, d.y, 0, a.y);
        beam.addColorStop(0, `rgba(150, 120, 255, ${(.15 * port.beam).toFixed(3)})`); beam.addColorStop(1, `rgba(170, 240, 255, ${(.6 * port.beam).toFixed(3)})`);
        ctx.fillStyle = beam;
        polygon(ctx, [a, b, c, d]);
        ctx.fill();
      }
      if (port.rift > 0) {
        const c = P([x, y, top]), rr = r * port.rift, R = px(rr * 1.7, [x, y, top]);
        const glow = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, Math.max(1, R));
        glow.addColorStop(0, 'rgba(140, 110, 255, .45)'); glow.addColorStop(1, 'rgba(110, 220, 255, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(c.x - R, c.y - R, 2 * R, 2 * R);
      }
    });
    if (port.rift > 0) {
      const rr = r * port.rift, disc = circle(x, y, top, rr);
      const c = P([x, y, top]), R = px(rr, [x, y, top]);
      const fill = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, Math.max(1, R));
      fill.addColorStop(0, '#12052a'); fill.addColorStop(.6, '#3b1a86'); fill.addColorStop(1, '#8a5cff');
      ctx.fillStyle = fill;
      polygon(ctx, disc);
      ctx.fill();
      ctx.strokeStyle = '#9ff0ff';
      ctx.lineWidth = Math.max(1, px(.08, [x, y, top]));
      ctx.stroke();
      // Three arms swirling round.
      ctx.strokeStyle = 'rgba(200, 245, 255, .7)';
      ctx.lineWidth = Math.max(.75, px(.05, [x, y, top]));
      for (let arm = 0; arm < 3; arm++) {
        ctx.beginPath();
        for (let i = 0; i <= 10; i++) {
          const a = now * 3.2 + arm * TAU / 3 + i * .22, rad = rr * (.25 + i * .065);
          const q = P([x + rad * Math.cos(a), y + rad * Math.sin(a), top]);
          if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y);
        }
        ctx.stroke();
      }
    }
  }

  // --- Bots ---------------------------------------------------------------------------------------
  function drawFront(bot, p, alpha, now, d) {
    const look = bot.entry.look, sheet = body(look.color);
    if (!sheet) return false;
    ctx.globalAlpha = alpha;
    const r = p.tilt * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r), a = p.K * p.sx * p.sxs, e = p.K * p.sy * p.sys;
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
    // The face moves with the stretched body but keeps its own proportions.
    const mx = mid[0] - base[0], my = mid[1] - base[1], m = p.K * Math.sqrt(p.sx * p.sxs * p.sy * p.sys);
    const fx = p.x + cos * a * mx - sin * e * my, fy = p.y - p.lift + sin * a * mx + cos * e * my;
    ctx.setTransform(cos * m * d, sin * m * d, -sin * m * d, cos * m * d, fx * d, fy * d);
    ctx.drawImage(f, face.x - mid[0] + gx * 1.05 * u, face.y - mid[1] + gy * .9 * u, face.w, face.h);
    return true;
  }
  // Your bot from behind, its head turned `look` (-1 left .. 1 right) towards your game: one eye
  // peeks round the side it turns to.
  function drawBack(bot, p, alpha, d) {
    const colour = bot.entry.look.color, sheet = back(colour);
    if (!sheet) return false;
    ctx.globalAlpha = alpha;
    const r = p.tilt * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r), a = p.K * p.sx * p.sxs, e = p.K * p.sy * p.sys;
    ctx.setTransform(cos * a * d, sin * a * d, -sin * e * d, cos * e * d, p.x * d, (p.y - p.lift) * d);
    ctx.drawImage(sheet, -base[0], -base[1], cw, ch);
    const turn = Math.abs(look);
    if (turn > .06) {
      const side = Math.sign(look), ew = B.eyeWidth * (.25 + .35 * turn), eh = eyeH;
      const x = side * (sideAt - ew * .55), y = eyeY - base[1];
      ctx.globalAlpha = alpha * clamp((turn - .06) / .15, 0, 1);
      ctx.fillStyle = lightColour(colour) ? INK : '#fbf8f3';
      ctx.beginPath();
      ctx.ellipse(x, y, ew / 2, eh / 2, 0, 0, TAU);
      ctx.fill();
    }
    return true;
  }

  function draw(stamp) {
    raf = 0;
    if (dead || !size || !region) return;
    const now = (stamp - t0) / 1000;
    const busy = mode === 'start' || [...bots.values()].some(bot => bot.spawnT !== null || bot.leaveT || bot.from);
    if (!reduced && !busy && stamp - lastDraw < interval - 2) { request(); return; }
    const dt = lastDraw ? Math.min(.1, (stamp - lastDraw) / 1000) : 0;
    lastDraw = stamp;
    const started = performance.now();
    // The camera, and how far the HQ is.
    let hq = null;
    inside = null;
    if (mode === 'march') { cam = orbit(marchView(region)); scene.classList.remove('is-arrived'); }
    else {
      const s = startAt(now - startT);
      const view = lerpView(marchView(region), hqView(region), s.swing);
      cam = orbit(view);
      hq = s.hq;
      if (s.walking) travel += lastHq - s.hq;
      lastHq = s.hq;
      // A stride of 1.3 m at the walk's pace, against the march's STEP.
      walkRate = STEP / (1.3 / s.pace);
      // Past the door (under the flash) the picture is the room inside.
      if (s.inside >= .5) inside = s;
      if (s.done && mode === 'start') mode = 'hq';
      scene.style.setProperty('--hq-screens', s.screens.toFixed(3));
      scene.classList.toggle('is-arrived', s.screens >= .99);
    }
    if (mode === 'march' && !reduced) travel += dt * PACE;
    // Beamed-out bots leave for good.
    for (const bot of [...bots.values()]) {
      if (bot.leaveT && now >= bot.leaveT && (reduced || now - bot.leaveT > LEAVE)) { bot.tag?.remove(); bots.delete(bot.key); if (hovered === bot) hovered = null; }
    }
    if (inside) drawRoom(); else drawWorld(now, hq);
    // A few random hops keep the march alive.
    const list = [...bots.values()];
    if (!reduced && list.length && mode === 'march') {
      hopClock += dt * Math.min(3, .08 * list.length) * 2 * Math.random();
      while (hopClock >= 1) { hopClock -= 1; hop(list[Math.floor(Math.random() * list.length)], now, .5 + Math.random() * .4); }
    }
    // Your bot turns its head towards your game's screen.
    const me = list.find(bot => bot.me);
    if (me && mode !== 'march') {
      const at = inside ? room(region, size.height).chair : cam.project([0, 0, 0]);
      const want = gazeX === null ? 0 : clamp((gazeX - at.x) / (size.width * .3), -1, 1);
      look += (want - look) * Math.min(1, dt * 5);
    } else look = 0;
    gaze = pointer ? (gaze ? [lerp(gaze[0], pointer[0], .25), lerp(gaze[1], pointer[1], .25)] : [...pointer]) : null;
    const d = size.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, fg.width, fg.height);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    const poses = [];
    for (const bot of list) {
      if (bot.spawnT !== null && now < bot.spawnT) continue;
      if (inside && !bot.me) continue;
      const p = inside && bot.me ? seated(bot, now, inside) : pose(bot, now);
      if (p.depth < .3) continue;
      poses.push([bot, p]);
    }
    poses.sort((a, b) => b[1].depth - a[1].depth);
    order = poses.map(([bot]) => bot);
    setRes(Math.max(0, ...poses.map(([, p]) => p.K)));
    const shadow = image(sprite('shadow'));
    let loading = false;
    for (const [bot, p] of poses) {
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (p.port) drawPortal(p, p.port, bot.me, now);
      if (p.alpha <= .01) continue;
      if (shadow) {
        const s = p.air ? cam.project(p.world) : p;
        const k = p.air ? cam.f * BOT.h * (bot.me ? BOT.me : 1) / s.depth / heroPx : p.K;
        ctx.globalAlpha = .42 * p.alpha * (1 - clamp(p.air / 3, 0, .8));
        ctx.setTransform(k * p.sxs * d, 0, 0, k * d, s.x * d, s.y * d);
        ctx.drawImage(shadow, shadowBox[0], shadowBox[1], shadowBox[2], shadowBox[3]);
      }
      const front = 1 - p.turned;
      if (front > 0 && !drawFront(bot, p, p.alpha * front, now, d)) loading = true;
      if (p.turned > 0 && !drawBack(bot, p, p.alpha * p.turned, d)) loading = true;
    }
    // Your chair, over the lower part of your bot.
    const sitter = inside && poses.find(([bot]) => bot.me);
    if (sitter) drawChair(sitter[1], d);
    // The warm light of the doorway hides the cut from the road to the room.
    const flash = mode === 'march' ? 0 : startAt(now - startT).flash;
    if (flash > .005) {
      ctx.globalAlpha = 1;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = `rgba(255, 236, 214, ${(flash * .96).toFixed(3)})`;
      ctx.fillRect(0, 0, fg.width, fg.height);
    }
    ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    placeTags(poses);
    const cost = performance.now() - started;
    interval = cost > 12 ? 1000 / 20 : cost > 7 ? 1000 / 30 : cost < 4 ? 1000 / FPS : interval;
    if (!reduced || busy || loading) request();
  }

  function request() {
    if (raf || dead || !visible || document.hidden || !shown) return;
    raf = requestAnimationFrame(draw);
  }

  // Name tags in the waiting room: you, the best-rated three (with a medal and their rating) and the
  // bot under the pointer.
  const tags = new Map();
  function tagFor(bot, kind) {
    let tag = tags.get(bot.key);
    if (!tag) {
      tag = document.createElement('div');
      tag.className = 'lobby-march-tag';
      const medal = document.createElement('i');
      medal.className = 'lobby-march-medal';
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
    const rank = bot.rank <= 3 ? bot.rank : 0;
    tag.classList.toggle('is-me', bot.me);
    tag.classList.toggle('is-peek', kind === 'peek');
    tag.classList.toggle('is-star', Boolean(rank));
    tag.dataset.rank = String(rank || '');
    const { medal, name, line } = tag.parts;
    medal.hidden = !rank;
    if (medal.textContent !== String(rank || '')) medal.textContent = rank ? String(rank) : '';
    if (name.textContent !== label.name) name.textContent = label.name;
    const rating = Number.isFinite(bot.entry.rating) && (rank || kind === 'peek' || bot.rank) ? `${bot.entry.rating} rating` : '';
    const text = [label.owner, rating].filter(Boolean).join(' · ');
    if (line.textContent !== text) line.textContent = text;
    line.hidden = !text;
    return tag;
  }
  function placeTags(poses) {
    const now = clock();
    if (pinned && now > pinnedUntil) pinned = null;
    const show = new Map();
    if (mode === 'march') {
      for (const [bot, p] of poses) if (p.alpha > .5 && !bot.leaveT && (bot.me || (bot.rank && bot.rank <= 3))) show.set(bot, bot.me ? 'me' : 'star');
      for (const bot of [pinned, hovered]) if (bot && bots.get(bot.key) === bot && !bot.leaveT) show.set(bot, 'peek');
    }
    for (const [key, tag] of tags) {
      const bot = bots.get(key);
      if (!bot || !show.has(bot)) { tag.remove(); tags.delete(key); if (bot) bot.tag = null; }
    }
    const byBot = new Map(poses);
    for (const [bot, kind] of show) {
      const p = byBot.get(bot);
      if (!p) continue;
      const tag = tagFor(bot, kind);
      const top = p.y - p.lift - (base[1] - headY) * p.K * p.sy * p.sys;
      tag.style.transform = `translate(${p.x.toFixed(1)}px, ${top.toFixed(1)}px) translate(-50%, -100%)`;
      tag.style.zIndex = kind === 'peek' ? 3 : kind === 'me' ? 2 : 1;
      tag.style.opacity = p.alpha < 1 ? p.alpha.toFixed(2) : '';
    }
  }

  function hit(x, y) {
    if (!cam || mode !== 'march') return null;
    const now = clock();
    for (let i = order.length - 1; i >= 0; i--) {
      const bot = order[i];
      if (bot.spawnT !== null || bot.leaveT) continue;
      const p = pose(bot, now);
      const top = p.y - p.lift - heroPx * p.K * p.sys;
      if (y < top || y > p.y - p.lift + 2) continue;
      if (Math.abs(x - p.x) <= cw * .42 * p.K * p.sxs) return bot;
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
    setRegion,
    start,
    march,
    get mode() { return mode; },
    // Screen x (scene px) of your game's screen, which your bot turns to; null to look straight ahead.
    setGaze(x) { gazeX = x; request(); },
    show(on) {
      if (on === shown) return;
      shown = on;
      clearTimeout(hideTimer);
      for (const el of [bg, fg, tagLayer]) { el.hidden = !on; }
      if (on) request();
      else { cancelAnimationFrame(raf); raf = 0; }
    },
    lookAt(clientX, clientY) {
      const box = canvas.getBoundingClientRect();
      pointer = [clientX - box.left, clientY - box.top];
    },
    release() { pointer = null; },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisible);
      for (const el of [bg, fg, tagLayer]) el.remove();
    },
  };
}
