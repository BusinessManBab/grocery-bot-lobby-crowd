import { COLORS, mix } from './looks.js';
import { BOT, DESIGN, HQ, MARCH, LEAVE, PACE, RIFT, RIFT_ME, ROAD, ROOM, SPAWN, START, START_END, STEP, beamOut, clamp, ground, hqView, lerp, lerpView, marchView, noise, orbit, portal, room, shapeOf, slot, smooth, startAt, walk, world } from './lobby-march.js?v=14';

// Draws the lobby (lobby-march.js): the world (sky, hills, the road and the HQ) on one canvas, the
// bots and their portals on another above the HQ's game screens, so your bot sits in front of them.
// Bots are drawn in the game's own character design (each player's shape and colour, front and back)
// with an animated face, in one throttled loop that sleeps off screen; DOM name tags only for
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
  let g = bg.getContext('2d');
  const ctx = fg.getContext('2d');
  const canvas = fg;

  // --- Sprites: the 3D render of the bot, in each player's own shape ------------------------------
  // The render (static/hero: a lit, glossy body and its basket) is a bean. For every shape its body
  // is re-cut row by row to that shape's outline in the game's design (GroceryBot.SHAPES, design
  // units) and clipped to it, so the gloss and shading of the render stay and the silhouette is the
  // one the player picked; the basket goes on top as it is. Baked once per shape and colour, front
  // and back, at two sizes: one for the biggest bot on screen, a small one for the crowd far down the
  // road. The face is drawn on top and animated: eyes 4.7 x 7 units either side of the middle.
  const [VX, VY, VW, VH] = DESIGN.view;
  // Sprites come in sizes (canvas px per design unit), each a step of root 2 up from the last; a bot
  // uses the smallest one at least as big as it is drawn, so a sprite is only ever shrunk (sharp),
  // never blown up (blurry), and a crowd of small bots never pays for big sprites.
  const LEVELS = Array.from({ length: 14 }, (_, k) => .75 * Math.SQRT2 ** k);
  const levelFor = need => { let l = 0; while (l < LEVELS.length - 1 && LEVELS[l] < need) l++; return l; };
  // The size for a bot: one already baked up to three steps bigger beats baking a new one (a bot
  // rising out of a portal or walking closer changes size a little all the time). Inside the round
  // your bot keeps the biggest it needs for the whole start (baked beforehand by warm()).
  let leaderLevel = -1;
  const crowdLevel = () => levelFor((region ? orbit(marchView(region)).f * DESIGN.unit * BOT.me / MARCH.dist : 8) * (size?.dpr || 1));
  function levelOf(bot, p, d, back) {
    if (bot.me && mode !== 'march' && leaderLevel >= 0) return leaderLevel;
    // Nobody but you is ever drawn bigger than you are in the waiting room.
    const l = Math.min(levelFor(p.K * d * Math.max(p.sx, p.sy)), bot.me ? LEVELS.length - 1 : crowdLevel());
    const has = k => sheets.has(`${k}|${bot.shape.name}|${bot.entry.look.color}|${back ? 1 : 0}`);
    for (let k = l; k <= Math.min(LEVELS.length - 1, l + 3); k++) if (has(k)) return k;
    // Leaving at the start of the round: whatever sprite the bot already has, nothing new.
    if (!bot.me && mode !== 'march') for (let k = LEVELS.length - 1; k >= 0; k--) if (has(k)) return k;
    return l;
  }
  const sheets = new Map(), faces = new Map();
  function bake(w, h, r) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w * r));
    c.height = Math.max(1, Math.ceil(h * r));
    return c;
  }
  // A shape's outline from the game's design: its left and right edge (design units) at any height.
  const outlines = new Map();
  function outlineOf(shape) {
    if (outlines.has(shape.name)) return outlines.get(shape.name);
    let out = null;
    const d = globalThis.GroceryBot?.SHAPES?.[shape.name]?.d;
    if (d && typeof Path2D === 'function') {
      try {
        const S = 8, y0 = -(shape.body + 1), w = Math.ceil(VW * S), h = Math.ceil((shape.body + 1) * S);
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        const x = c.getContext('2d'), path = new Path2D(d);
        x.setTransform(S, 0, 0, S, -VX * S, -y0 * S);
        x.fill(path);
        const data = x.getImageData(0, 0, w, h)?.data;
        if (data) {
          const L = new Float32Array(h).fill(NaN), R = new Float32Array(h).fill(NaN);
          for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) if (data[(y * w + i) * 4 + 3] > 127) { if (Number.isNaN(L[y])) L[y] = i / S + VX; R[y] = (i + 1) / S + VX; }
          out = { path, at: yu => { const r = Math.floor((yu - y0) * S); return [L[r], R[r]]; } };
        }
      } catch { out = null; }
    }
    // Not cached until the design script is there to read.
    if (out || !d) { if (d) outlines.set(shape.name, out); }
    return out;
  }
  // A bot's body in a shape and colour, front or back (mirrored: the light from the other side, its
  // lower half in shade), as a canvas over DESIGN.view. `low` for the far crowd.
  function sheet(shape, colour, back, level) {
    const key = `${level}|${shape.name}|${colour}|${back ? 1 : 0}`;
    let c = sheets.get(key);
    if (c) return c;
    const r = LEVELS[level];
    if (back) {
      const front = sheet(shape, colour, false, level);
      if (!front) return null;
      c = bake(VW, VH, r);
      const b = c.getContext('2d');
      b.translate(c.width, 0);
      b.scale(-1, 1);
      b.drawImage(front, 0, 0, c.width, c.height);
      b.setTransform(1, 0, 0, 1, 0, 0);
      b.globalCompositeOperation = 'source-atop';
      const shade = b.createLinearGradient(0, 0, 0, c.height);
      shade.addColorStop(0, 'rgba(20, 12, 8, 0)'); shade.addColorStop(.55, 'rgba(20, 12, 8, .1)'); shade.addColorStop(1, 'rgba(20, 12, 8, .32)');
      b.fillStyle = shade;
      b.fillRect(0, 0, c.width, c.height);
      sheets.set(key, c);
      return c;
    }
    // Drawn, not stretched from a picture: sharp at any size. The body is the player's exact outline,
    // lit like the render (volume, a soft gloss, a rim light, a contact shadow); the basket sits on it
    // exactly where the game's design puts it.
    c = bake(VW, VH, r);
    const b = c.getContext('2d');
    const hex = COLORS[colour] || '#c8102e', w = shape.w, H = shape.body, out = outlineOf(shape);
    b.setTransform(r, 0, 0, r, -VX * r, -VY * r);
    b.save();
    if (out) b.clip(out.path);
    else { b.beginPath(); b.roundRect(-w / 2, -H, w, H, Math.min(w, H) * .45); b.clip(); }
    const vol = b.createRadialGradient(-w * .18, -H * .68, 0, -w * .05, -H * .45, Math.max(w, H) * .95);
    vol.addColorStop(0, mix(hex, '#ffffff', .3)); vol.addColorStop(.5, hex); vol.addColorStop(1, mix(hex, '#000000', .5));
    b.fillStyle = vol;
    b.fillRect(-w, -H - 2, 2 * w, H + 4);
    const ao = b.createLinearGradient(0, -H * .3, 0, 0);
    ao.addColorStop(0, 'rgba(0, 0, 0, 0)'); ao.addColorStop(1, 'rgba(0, 0, 0, .3)');
    b.fillStyle = ao;
    b.fillRect(-w, -H * .3, 2 * w, H * .3 + 1);
    const rim = b.createLinearGradient(w * .25, 0, w / 2, 0);
    rim.addColorStop(0, 'rgba(255, 255, 255, 0)'); rim.addColorStop(1, 'rgba(255, 255, 255, .18)');
    b.fillStyle = rim;
    b.fillRect(w * .25, -H - 2, w, H + 4);
    b.translate(-w * .2, -H * .7);
    b.rotate(-.5);
    b.scale(1, .62);
    const gloss = b.createRadialGradient(0, 0, 0, 0, 0, w * .2);
    gloss.addColorStop(0, 'rgba(255, 255, 255, .85)'); gloss.addColorStop(.45, 'rgba(255, 255, 255, .3)'); gloss.addColorStop(1, 'rgba(255, 255, 255, 0)');
    b.fillStyle = gloss;
    b.fillRect(-w * .2, -w * .2, w * .4, w * .4);
    b.restore();
    // The basket (public/static/grocery-bot.js basket()): its handle, then the basket resting in the
    // top of the body.
    b.setTransform(r, 0, 0, r, -VX * r, -VY * r);
    // Sit the basket down into the dome until its bottom corners (6.6 units out) rest on the body.
    let seat = 2.2;
    if (out) for (let y = -H + .2; y < -H * .5; y += .2) { const [l, rr] = out.at(y); if (rr - l >= 13.6) { seat = y + H + .4; break; } }
    const t = -H + seat;
    b.lineCap = 'round';
    for (const [width, colour2] of [[2.6, '#cfc7c1'], [1.4, '#ffffff']]) {
      b.strokeStyle = colour2;
      b.lineWidth = width;
      b.beginPath();
      b.moveTo(-5.6, t - 5);
      b.bezierCurveTo(-5.6, t - 12.5, 5.6, t - 12.5, 5.6, t - 5);
      b.stroke();
    }
    const tub = b.createLinearGradient(0, t - 5.6, 0, t + .9);
    tub.addColorStop(0, '#ffffff'); tub.addColorStop(1, '#d9d1ca');
    b.fillStyle = tub;
    b.strokeStyle = '#cfc7c1';
    b.lineWidth = .7;
    b.lineJoin = 'round';
    b.beginPath();
    b.moveTo(-8.2, t - 5.6); b.lineTo(8.2, t - 5.6); b.lineTo(6.6, t + .9); b.lineTo(-6.6, t + .9);
    b.closePath();
    b.fill();
    b.stroke();
    b.fillStyle = 'rgba(120, 108, 100, .35)';
    for (const x of [-3.4, 0, 3.4]) { b.beginPath(); b.roundRect(x - .55, t - 3.9, 1.1, 3.4, .55); b.fill(); }
    b.fillStyle = 'rgba(255, 255, 255, .7)';
    b.fillRect(-7.6, t - 5.4, 15.2, .45);
    sheets.set(key, c);
    return c;
  }
  // Faces, around the eye line: eyes either side of the middle.
  const face = { x: -10, y: -6, w: 20, h: 12 };
  function faceSprite(kind, ink, state, level) {
    const key = `${level}|${kind}|${ink}|${state}`;
    let c = faces.get(key);
    if (c) return c;
    const res = LEVELS[level];
    c = bake(face.w, face.h, res);
    const g = c.getContext('2d');
    g.scale(res, res);
    g.translate(-face.x, -face.y);
    g.shadowColor = 'rgba(42, 0, 8, .35)';
    g.shadowOffsetY = .35 * res;
    g.shadowBlur = .9 * res;
    eyeSpec(kind, state).forEach((s, i) => {
      if (!s.size) return;
      const side = i ? 1 : -1;
      g.save();
      g.translate(kind === 'visor' ? s.x : side * DESIGN.gap + s.x, s.y);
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
  // A soft shadow under a bot, baked once.
  let shadowSprite = null;
  function shadow() {
    if (shadowSprite) return shadowSprite;
    const c = document.createElement('canvas');
    c.width = 96; c.height = 32;
    const b = c.getContext('2d');
    b.translate(48, 16);
    b.scale(1, 1 / 3);
    const grad = b.createRadialGradient(0, 0, 0, 0, 0, 46);
    grad.addColorStop(0, 'rgba(10, 4, 14, .7)'); grad.addColorStop(1, 'rgba(10, 4, 14, 0)');
    b.fillStyle = grad;
    b.beginPath(); b.arc(0, 0, 46, 0, TAU); b.fill();
    shadowSprite = c;
    return c;
  }

  let size = null, region = null;
  let mode = 'march', startT = 0; // 'march', 'start' (beam out, swing round, walk to the HQ) or 'hq'
  let cam = null;
  const bots = new Map();
  let order = [];
  let gazeX = null, look = 0; // HQ: where your game's screen is, and how far your bot has turned to it
  let pointer = null, gaze = null, hovered = null, pinned = null, pinnedUntil = 0;
  let raf = 0, lastDraw = 0, visible = true, dead = false, shown = false, hideTimer = 0;
  let screensShown = '';
  let interval = 1000 / FPS, hopClock = 0, travel = 0, lastHq = HQ.far, walkRate = 1, inside = null;
  let t0 = performance.now();
  // Paused (the pause button): time stands still until it plays again.
  let paused = false, pausedAt = 0;
  const clock = () => ((paused ? pausedAt : performance.now()) - t0) / 1000;
  // Bumped whenever the camera moves, so bots standing still keep their place on screen.
  let camVersion = 0, camKey = '';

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


  // Bake your bot's sprites for the start of the round ahead of time (front and back, the sizes it is
  // drawn at walking up to the HQ and sitting in its chair), a little at a time while the lobby
  // waits, so the flight itself never stops to bake. `now` bakes everything at once.
  let warmTimer = 0, warmKey = '';
  function warm(bot, now = false) {
    if (!size || !region) return;
    const end = orbit(hqView(region)), q = end.project([0, 0, 0]), d = size.dpr;
    const big = [end.f * DESIGN.unit * BOT.me / q.depth, room(region, size.height).chair.tall * DESIGN.unit].map(K => levelFor(K * d * 1.06));
    const key = `${bot.shape.name}|${bot.entry.look.color}|${bot.entry.look.eyes}|${big}`;
    leaderLevel = Math.max(...big);
    if (key === warmKey && !now) return;
    warmKey = key;
    const jobs = [];
    for (const level of [leaderLevel]) {
      jobs.push(() => sheet(bot.shape, bot.entry.look.color, true, level), () => sheet(bot.shape, bot.entry.look.color, false, level));
      for (const st of ['open', 'blink', 'happy']) jobs.push(() => faceSprite(bot.entry.look.eyes, lightColour(bot.entry.look.color), st, level));
    }
    clearTimeout(warmTimer);
    if (now) { for (const job of jobs) job(); return; }
    const next = () => { const job = jobs.shift(); if (!job) return; job(); warmTimer = setTimeout(next, 60); };
    warmTimer = setTimeout(next, 800);
  }

  // The roster: { key, look, me, place (0 = your spot in front, then lobby-march.js places), rank,
  // rating, label }. Newcomers come by portal (your bot too, the first time); leavers beam up.
  function update(entries) {
    const now = clock();
    const keep = new Set(entries.map(e => e.key));
    let gone = 0;
    const arrivals = [];
    for (const bot of bots.values()) if (!keep.has(bot.key) && !bot.leaveT) bot.leaveT = now + Math.min(.6, gone++ * .04);
    for (const entry of entries) {
      let bot = bots.get(entry.key);
      if (bot?.leaveT) bot.leaveT = 0;
      if (!bot) {
        bot = { key: entry.key, phase: Math.random() * 2, blinkAt: now + 1 + Math.random() * 4, blinkT: -1, hopT: -1, state: 'open', stateUntil: 0, tilt: (Math.random() - .5) * 6, spawnT: null, leaveT: 0 };
        if (!reduced && mode === 'march') arrivals.push(bot);
        bots.set(entry.key, bot);
      } else if (bot.place !== entry.place && !reduced) bot.from = { place: bot.place, t: now };
      bot.place = entry.place;
      bot.entry = entry;
      bot.shape = shapeOf(entry.look?.shape);
      bot.me = Boolean(entry.me);
      bot.rank = entry.rank || 0;
    }
    // Everyone arrives by portal, nearest first: your bot, the best-rated right behind you, and the
    // back of the march last.
    arrivals.sort((a, b) => a.place - b.place);
    const span = Math.min(3, .15 + arrivals.length * .06);
    arrivals.forEach((bot, i) => { bot.spawnT = now + .25 + (arrivals.length > 1 ? span * i / (arrivals.length - 1) : 0); });
    const me = [...bots.values()].find(bot => bot.me && !bot.leaveT);
    if (me && mode === 'march') warm(me);
    request();
  }

  // The round has started: everyone else beams off to their game, the camera swings round behind your
  // bot and it walks up the road into the HQ. `direct` (the page opened mid-round) goes straight to its
  // chair inside.
  function start({ direct = false } = {}) {
    if (mode !== 'march') return;
    const now = clock();
    mode = 'start';
    // Opened mid-round (or no motion): straight to your chair inside.
    startT = reduced || direct ? now - START_END : now;
    lastHq = HQ.far;
    // Your bot's big sprites (walking up to the HQ, in its chair) are normally ready by now (warm);
    // if not, bake them before the flight rather than in the middle of it.
    const me = [...bots.values()].find(bot => bot.me);
    if (me) warm(me, true);
    // The bots near you beam off one after another; the crowd further back fades out together, at
    // once, so the swing round starts with only a few bots left to draw.
    const others = [...bots.values()].filter(bot => !bot.me && !bot.leaveT).sort((a, b) => a.place - b.place);
    const near = others.filter(bot => bot.place <= 30);
    near.forEach((bot, i) => { bot.leaveT = now + (direct || reduced ? 0 : (i / Math.max(1, near.length)) * START.beam); });
    for (const bot of others) if (bot.place > 30) { bot.leaveT = now; bot.fade = true; }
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
      if (bot.fade) alpha *= clamp(1 - (now - bot.leaveT) / .35, 0, 1);
      else {
        port = { ...b, ring: null, leaving: true };
        lift = b.lift;
        alpha *= b.alpha;
      }
    }
    const size = bot.me ? BOT.me : 1;
    let q;
    if (lift || bot.from) q = cam.project([p[0], p[1], p[2] + lift]);
    else {
      if (bot.camVersion !== camVersion) { bot.q = cam.project(p); bot.camVersion = camVersion; }
      q = bot.q;
    }
    const K = cam.f * DESIGN.unit * size / q.depth; // px per design unit
    const tall = bot.shape.h * K;
    // Far bots fade into the evening haze rather than crowd the horizon.
    alpha *= 1 - clamp((q.depth - 40) / 150, 0, .82);
    let tilt = bot.tilt, sy = squash, bounce = 0;
    if (!reduced) {
      if (walking(bot, now) && lift === 0) {
        // On the way to the HQ your bot strides out to keep up with the steady pace.
        const w = walk(bot.me && mode !== 'march' ? now * walkRate : now, bot.phase);
        tilt += 4.5 * w.sway;
        bounce = w.bounce * .05 * tall;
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
    // Only your bot turns its back to the camera; the others are on their way out by then.
    const turned = bot.me ? clamp((cam.view.yaw - .42 * Math.PI) / (.16 * Math.PI), 0, 1) : 0;
    return { x: q.x, y: q.y, depth: q.depth, K, lift: bounce, alpha, tilt, sy, sx: 1 / Math.sqrt(Math.max(.6, sy)), world: p, air: lift, port, turned };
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
  // While the camera holds still (the waiting room) the sky, the hills, the road and the haze are
  // drawn once and kept; every frame only adds what moves: the road markings, the lamps, the HQ.
  let still = null, stillKey = '', glowSprite = null;
  const roadFrom = () => Math.max(cam.loc[1] - 140, -HQ.far - 40);
  function drawWorld(now, hq) {
    const w = size.width, h = size.height;
    const key = mode === 'march' ? `${bg.width}x${bg.height}|${Object.values(cam.view).map(v => v.toFixed(3)).join()}` : '';
    if (!key || key !== stillKey) {
      const real = g;
      if (key) {
        still ||= document.createElement('canvas');
        if (still.width !== bg.width || still.height !== bg.height) { still.width = bg.width; still.height = bg.height; }
        g = still.getContext('2d');
      }
      drawStill(w, h);
      g = real;
      stillKey = key;
    }
    if (key) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, bg.width, bg.height);
      g.drawImage(still, 0, 0);
    }
    g.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
    drawMoving(hq);
  }
  function drawStill(w, h) {
    g.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const ahead = [cam.target[0] - cam.loc[0], cam.target[1] - cam.loc[1]], len = Math.hypot(...ahead) || 1;
    const far = d => [cam.loc[0] + d[0] * 4000, cam.loc[1] + d[1] * 4000, cam.loc[2] + d[2] * 4000];
    const horizon = clamp(P(far([ahead[0] / len, ahead[1] / len, 0])).y, -h, 2 * h);
    g.fillStyle = vertical(g, horizon - Math.max(h, 400), horizon, [[0, '#0b1220'], [.42, '#1f2f45'], [.8, '#a8574a'], [1, '#f2a15e']]);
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
    for (const [dist, colour, top, salt] of [[900, '#2b3546', 70, 5], [620, '#1a222e', 45, 9]]) {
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
    g.fillStyle = vertical(g, horizon, h, [[0, '#221f1d'], [1, '#34302c']]);
    g.fillRect(0, Math.max(0, horizon), w, h);
    // The hill behind the march, then the road on it: verges, surface, edge lines, centre dashes.
    const back = roadFrom(), end = 900;
    strip(g, -90, 90, Math.max(0, back), end, '#2a2622');
    strip(g, -ROAD.half - 1.2, ROAD.half + 1.2, back, end, '#332e2a', .005);
    strip(g, -ROAD.half, ROAD.half, back, end, '#403a36', .01);
    for (const side of [-1, 1]) strip(g, side * ROAD.half - .07, side * ROAD.half + .07, back, end, 'rgba(244, 236, 226, .45)', .015);
    // Haze towards the horizon.
    g.fillStyle = vertical(g, horizon - h * .2, horizon + h * .08, [[0, 'rgba(190, 120, 90, 0)'], [.7, 'rgba(200, 130, 95, .16)'], [1, 'rgba(200, 130, 95, 0)']]);
    g.fillRect(0, horizon - h * .2, w, h * .28);
  }
  function drawMoving(hq) {
    const back = roadFrom();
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
      g.strokeStyle = '#141210';
      g.lineWidth = Math.max(1, px(.16, [x, y, z]));
      g.beginPath(); g.moveTo(foot.x, foot.y); g.lineTo(head.x, head.y); g.stroke();
      const arm = P([x - Math.sign(x) * .9, y, z + 4.6]);
      g.beginPath(); g.moveTo(head.x, head.y); g.lineTo(arm.x, arm.y); g.stroke();
      const r = px(1.6, [x, y, z]);
      if (r < 1.5) continue;
      light(g, () => {
        g.drawImage(glow(), arm.x - r, arm.y - r, 2 * r, 2 * r);
        const pool = circle(x - Math.sign(x) * 1.4, y, z + .02, 2.4, 16);
        g.fillStyle = 'rgba(255, 214, 150, .07)';
        polygon(g, pool);
        g.fill();
      });
    }
  }
  // A lamp's glow, baked once.
  function glow() {
    if (glowSprite) return glowSprite;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const b = c.getContext('2d');
    const grad = b.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 226, 160, .55)'); grad.addColorStop(1, 'rgba(255, 226, 160, 0)');
    b.fillStyle = grad;
    b.fillRect(0, 0, 64, 64);
    glowSprite = c;
    return c;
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
    g.fillStyle = vertical(g, face[3].y, face[0].y, [[0, '#2a2522'], [1, '#151210']]);
    polygon(g, face);
    g.fill();
    g.fillStyle = '#c8102e';
    polygon(g, q(-W, T - .35, W, T));
    g.fill();
    for (let row = 0; row < 3; row++) for (let col = 0; col < 26; col++) {
      const x = -W + 1.4 + col * 2.4, z = 1 + row * 1.25;
      if (Math.abs(x) < 4) continue;
      const on = noise(row * 31 + col, 12) > .35;
      g.fillStyle = on ? 'rgba(255, 207, 122, .75)' : '#35302c';
      polygon(g, q(x, z, x + 1.3, z + .75));
      g.fill();
    }
    // The screen wall over the entrance.
    g.fillStyle = '#0c0a09';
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
  // Inside the HQ, a control room in the dark: a wall of screens with a glowing bezel, spotlights
  // from a ceiling rig, a polished floor that mirrors the screens, a red light strip along the foot of
  // the wall, a pool of light round your chair, and dust drifting in the beams. The still parts are
  // drawn once; every frame adds the light strip's pulse and the dust.
  let roomStill = null, roomKey = '';
  function drawRoom(now) {
    const w = size.width, h = size.height, { band, chair } = room(region, h);
    const key = `${bg.width}x${bg.height}|${band.top}|${band.bottom}|${band.left}|${band.width}`;
    if (key !== roomKey) {
      roomStill ||= document.createElement('canvas');
      roomStill.width = bg.width; roomStill.height = bg.height;
      const real = g;
      g = roomStill.getContext('2d');
      drawRoomStill(w, h, band, chair);
      g = real;
      roomKey = key;
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, bg.width, bg.height);
    g.drawImage(roomStill, 0, 0);
    g.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
    const foot = band.bottom + 22, pulse = reduced ? .8 : .7 + .3 * Math.sin(now * 1.6);
    light(g, () => {
      // The light strip along the foot of the wall.
      const strip = g.createLinearGradient(0, foot - 10, 0, foot + 10);
      strip.addColorStop(0, 'rgba(232, 37, 63, 0)'); strip.addColorStop(.5, `rgba(232, 37, 63, ${(.55 * pulse).toFixed(3)})`); strip.addColorStop(1, 'rgba(232, 37, 63, 0)');
      g.fillStyle = strip;
      g.fillRect(0, foot - 10, w, 20);
      g.fillStyle = `rgba(255, 120, 135, ${(.9 * pulse).toFixed(3)})`;
      g.fillRect(0, foot - .75, w, 1.5);
      // Dust in the beams.
      if (!reduced) {
        for (let i = 0; i < 46; i++) {
          const x = (noise(i, 31) * w + now * (6 + 10 * noise(i, 32))) % w;
          const y = band.top + ((noise(i, 33) * (h - band.top) - now * (4 + 6 * noise(i, 34))) % (h - band.top) + (h - band.top)) % (h - band.top);
          const a = (.15 + .35 * noise(i, 35)) * (.6 + .4 * Math.sin(now * (.7 + noise(i, 36)) + i));
          g.fillStyle = `rgba(255, 236, 214, ${Math.max(0, a).toFixed(3)})`;
          const r = .6 + noise(i, 37) * 1.1;
          g.fillRect(x - r / 2, y - r / 2, r, r);
        }
      }
    });
  }
  function drawRoomStill(w, h, band, chair) {
    g.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    g.fillStyle = vertical(g, 0, h, [[0, '#0a0908'], [.6, '#100e0d'], [1, '#070606']]);
    g.fillRect(0, 0, w, h);
    const cx = band.left + band.width / 2, cy = (band.top + band.bottom) / 2, foot = band.bottom + 22;
    // Spotlights from the ceiling rig, between and either side of the screens.
    light(g, () => {
      for (let i = 0; i < 6; i++) {
        const x = band.left + band.width * (.08 + i * .168), top = 0, spread = w * .07;
        const cone = g.createLinearGradient(0, top, 0, h);
        cone.addColorStop(0, 'rgba(255, 238, 214, .1)'); cone.addColorStop(.7, 'rgba(255, 238, 214, .03)'); cone.addColorStop(1, 'rgba(255, 238, 214, 0)');
        g.fillStyle = cone;
        g.beginPath(); g.moveTo(x - 6, top); g.lineTo(x + 6, top); g.lineTo(x + spread, h); g.lineTo(x - spread, h); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255, 244, 226, .7)';
        g.fillRect(x - 7, 0, 14, 3);
      }
      // The screens' glow on the room.
      const glow = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * .7);
      glow.addColorStop(0, 'rgba(120, 200, 230, .12)'); glow.addColorStop(1, 'rgba(120, 200, 230, 0)');
      g.fillStyle = glow;
      g.fillRect(0, 0, w, h);
    });
    // The screen wall's bezel: a black slab with a fine bright edge.
    const pad = 16, x0 = band.left - pad, y0 = band.top - pad, bw = band.width + 2 * pad, bh = band.bottom - band.top + 2 * pad;
    g.fillStyle = '#040404';
    g.beginPath(); g.roundRect(x0, y0, bw, bh, 22); g.fill();
    g.strokeStyle = 'rgba(255, 255, 255, .1)';
    g.lineWidth = 1;
    g.stroke();
    // The polished floor: a mirror of the screen wall, fading out towards you.
    const fy = foot + 1;
    g.fillStyle = vertical(g, fy, h, [[0, '#121010'], [1, '#090808']]);
    g.fillRect(0, fy, w, h - fy);
    light(g, () => {
      g.fillStyle = vertical(g, fy, fy + (h - fy) * .7, [[0, 'rgba(130, 205, 230, .14)'], [1, 'rgba(130, 205, 230, 0)']]);
      g.fillRect(x0 + 20, fy, bw - 40, (h - fy) * .7);
      // A pool of light round your chair.
      const pool = g.createRadialGradient(chair.x, h, 0, chair.x, h, chair.tall * 1.1);
      pool.addColorStop(0, 'rgba(255, 214, 170, .16)'); pool.addColorStop(1, 'rgba(255, 214, 170, 0)');
      g.fillStyle = pool;
      g.fillRect(chair.x - chair.tall * 1.2, h - chair.tall * 1.2, chair.tall * 2.4, chair.tall * 1.2);
    });
    const r = Math.hypot(w, h) / 2, vignette = g.createRadialGradient(w / 2, h * .45, r * .5, w / 2, h * .45, r);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)'); vignette.addColorStop(1, 'rgba(0, 0, 0, .6)');
    g.fillStyle = vignette;
    g.fillRect(0, 0, w, h);
  }

  // Your bot inside: it comes in where it walked through the door and hops into its chair in the
  // bottom left, then sits back and watches, its head turned to your game.
  function seated(bot, now, s) {
    const { chair } = room(region, size.height);
    const end = orbit(hqView(region)), q = end.project([0, 0, 0]);
    const K0 = end.f * DESIGN.unit * BOT.me / q.depth, K1 = chair.tall * DESIGN.unit, u = s.sit;
    const K = Math.exp(lerp(Math.log(K0), Math.log(K1), u));
    const hopUp = Math.sin(u * Math.PI) * .2 * region.height;
    let sy = 1;
    const tilt = -2.5 * u + look * 3;
    if (!reduced) {
      if (u > .85 && u < 1) sy = 1 - .1 * Math.sin((u - .85) / .15 * Math.PI);
      if (u >= 1) sy = 1 + .015 * Math.sin(now * TAU / 3.6 + bot.phase * 3);
    }
    return { x: lerp(q.x, chair.x, u), y: lerp(q.y, chair.y, u), depth: 1, K, lift: hopUp, alpha: 1, tilt, sy, sx: 1 / Math.sqrt(Math.max(.6, sy)),
      world: [0, 0, 0], air: 0, port: null, turned: 1, seat: true };
  }

  // A red gaming chair seen from behind: armrests either side and a back over the lower part of the
  // bot, narrower than the bot so the eye that peeks round its side shows. Sized to the bot's shape.
  function drawChair(shape, d) {
    // The chair stands in its place from the moment you are inside; the bot hops into it.
    const { chair } = room(region, size.height);
    const k = chair.tall * DESIGN.unit, W = shape.w * k, back = ROOM.back * shape.h * k, cx = chair.x, cy = chair.y;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.globalAlpha = 1;
    for (const side of [-1, 1]) {
      const ax = cx + side * W * .62;
      ctx.fillStyle = '#2a2523';
      ctx.beginPath();
      ctx.roundRect(ax - W * .08, cy - back * 1.05, W * .16, back * 1.4, W * .06);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, .12)';
      ctx.fillRect(ax - W * .06, cy - back * 1.02, W * .12, Math.max(1, W * .02));
    }
    const width = W * ROOM.width, left = cx - width / 2, top = cy - back;
    const fill = ctx.createLinearGradient(0, top, 0, cy + back * .4);
    fill.addColorStop(0, '#e0283f'); fill.addColorStop(.5, '#b30d28'); fill.addColorStop(1, '#6e0818');
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(left, top, width, back * 1.4, [W * .18, W * .18, 0, 0]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, .28)';
    ctx.lineWidth = Math.max(1, W * .015);
    ctx.beginPath();
    ctx.roundRect(left + W * .02, top + W * .02, width - W * .04, back * 1.4, [W * .16, W * .16, 0, 0]);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(40, 0, 10, .35)';
    for (const f of [-.16, .16]) { ctx.beginPath(); ctx.moveTo(cx + f * W, top + back * .25); ctx.lineTo(cx + f * W, cy + back * .4); ctx.stroke(); }
  }

  // --- Portals ------------------------------------------------------------------------------------
  // The rift: a swirling disc in the sky above the spot, the beam down to it and the shockwave ring
  // where the bot lands.
  function drawPortal(p, port, me, now) {
    const [x, y, z] = p.world, top = z + (me ? RIFT_ME : RIFT), r = me ? 1.35 : 1.05;
    // Far down the march a portal is a speck: skip it (a big crowd arrives with hundreds at once).
    if (px(r, [x, y, top]) < 1.5) return;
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
        beam.addColorStop(0, `rgba(130, 220, 255, ${(.15 * port.beam).toFixed(3)})`); beam.addColorStop(1, `rgba(170, 240, 255, ${(.6 * port.beam).toFixed(3)})`);
        ctx.fillStyle = beam;
        polygon(ctx, [a, b, c, d]);
        ctx.fill();
      }
      if (port.rift > 0) {
        const c = P([x, y, top]), rr = r * port.rift, R = px(rr * 1.7, [x, y, top]);
        const glow = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, Math.max(1, R));
        glow.addColorStop(0, 'rgba(120, 230, 255, .42)'); glow.addColorStop(1, 'rgba(110, 220, 255, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(c.x - R, c.y - R, 2 * R, 2 * R);
      }
    });
    if (port.rift > 0) {
      const rr = r * port.rift, disc = circle(x, y, top, rr);
      const c = P([x, y, top]), R = px(rr, [x, y, top]);
      const fill = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, Math.max(1, R));
      fill.addColorStop(0, '#04141a'); fill.addColorStop(.6, '#0e5a66'); fill.addColorStop(1, '#5fe0f0');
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
  // A bot's transform: its base at (x, y - lift), turned by its tilt, px per design unit K, squashed.
  function place(p, d) {
    const r = p.tilt * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r), a = p.K * p.sx, e = p.K * p.sy;
    ctx.setTransform(cos * a * d, sin * a * d, -sin * e * d, cos * e * d, p.x * d, (p.y - p.lift) * d);
  }
  function drawFront(bot, p, alpha, now, d) {
    const look = bot.entry.look, level = levelOf(bot, p, d, false), body = sheet(bot.shape, look.color, false, level);
    if (!body) return false;
    ctx.globalAlpha = alpha;
    place(p, d);
    ctx.drawImage(body, VX, VY, VW, VH);
    // A face only where it is big enough to see (and not on the bots leaving as the round starts).
    if (bot.shape.h * p.K < 14 || (!bot.me && mode !== 'march')) return true;
    const f = faceSprite(look.eyes, lightColour(look.color), state(bot, now), level);
    let gx = 0, gy = 0;
    if (gaze) {
      gx = clamp((gaze[0] - p.x) / 380, -1, 1);
      gy = clamp((gaze[1] - (p.y - p.lift - bot.shape.eyes * p.K)) / 300, -1, 1);
    } else if (!reduced) {
      gx = .55 * Math.sin(now * .37 + bot.phase * 5);
      gy = .3 * Math.sin(now * .23 + bot.phase * 3) - .1;
    }
    ctx.drawImage(f, face.x + gx * 2.4, -bot.shape.eyes + face.y + gy * 1.6, face.w, face.h);
    return true;
  }
  // Your bot from behind.
  function drawBack(bot, p, alpha, d) {
    const body = sheet(bot.shape, bot.entry.look.color, true, levelOf(bot, p, d, true));
    if (!body) return false;
    ctx.globalAlpha = alpha;
    place(p, d);
    ctx.drawImage(body, VX, VY, VW, VH);
    return true;
  }
  // Its head turned `look` (-1 left .. 1 right) towards your game: one eye peeks round that side.
  function drawPeek(bot, p, alpha, d) {
    const turn = Math.abs(look);
    if (turn <= .06) return;
    const side = Math.sign(look), ew = DESIGN.eye[0] * (.25 + .35 * turn), eh = DESIGN.eye[1];
    place(p, d);
    ctx.globalAlpha = alpha * clamp((turn - .06) / .15, 0, 1);
    ctx.fillStyle = lightColour(bot.entry.look.color) ? INK : '#fbf8f3';
    ctx.beginPath();
    ctx.ellipse(side * (bot.shape.w / 2 - ew * .55 - .4), -bot.shape.eyes, ew / 2, eh / 2, 0, 0, TAU);
    ctx.fill();
  }

  function draw(stamp) {
    raf = 0;
    if (dead || !size || !region) return;
    if (paused) stamp = pausedAt;
    const now = (stamp - t0) / 1000;
    const busy = mode === 'start' || [...bots.values()].some(bot => bot.spawnT !== null || bot.leaveT || bot.from);
    if (!reduced && !paused && !busy && stamp - lastDraw < interval - 2) { request(); return; }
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
      // A stride of 1.6 m at the walk's pace, against the march's STEP.
      walkRate = STEP / (1.6 / s.pace);
      // Past the door (under the flash) the picture is the room inside.
      if (s.inside >= .5) inside = s;
      if (s.done && mode === 'start') mode = 'hq';
      // Only touch the page when the value changes: a style change every frame costs a restyle.
      const shown = s.screens.toFixed(2);
      if (shown !== screensShown) { screensShown = shown; scene.style.setProperty('--hq-screens', shown); scene.classList.toggle('is-arrived', s.screens >= .99); }
    }
    if (mode === 'march' && !reduced) travel += dt * PACE;
    // Beamed-out bots leave for good.
    for (const bot of [...bots.values()]) {
      if (bot.leaveT && now >= bot.leaveT && (reduced || now - bot.leaveT > (bot.fade ? .35 : LEAVE))) { bot.tag?.remove(); bots.delete(bot.key); if (hovered === bot) hovered = null; }
    }
    const key = `${size.width}x${size.height}|${Object.values(cam.view).join()}`;
    if (key !== camKey) { camKey = key; camVersion++; }
    if (inside) drawRoom(now); else drawWorld(now, hq);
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
      // As the camera swings round it passes through the rows behind you: skip a bot that close.
      if (p.depth < (bot.me || mode === 'march' ? .3 : 3.5)) continue;
      poses.push([bot, p]);
    }
    poses.sort((a, b) => b[1].depth - a[1].depth);
    order = poses.map(([bot]) => bot);
    const shade = shadow();
    let loading = false;
    for (const [bot, p] of poses) {
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (p.port) drawPortal(p, p.port, bot.me, now);
      if (p.alpha <= .01) continue;
      if (!p.seat && bot.shape.w * p.K >= 10) {
        const s = p.air ? cam.project(p.world) : p;
        const k = p.air ? cam.f * DESIGN.unit * (bot.me ? BOT.me : 1) / s.depth : p.K, w = bot.shape.w * 1.25;
        ctx.globalAlpha = .55 * p.alpha * (1 - clamp(p.air / 3, 0, .8));
        ctx.setTransform(k * d, 0, 0, k * d, s.x * d, s.y * d);
        ctx.drawImage(shade, -w / 2, -w / 6, w, w / 3);
      }
      const front = 1 - p.turned;
      if (front > 0 && !drawFront(bot, p, p.alpha * front, now, d)) loading = true;
      if (p.turned > 0 && !drawBack(bot, p, p.alpha * p.turned, d)) loading = true;
      if (p.turned > 0 && !p.seat) drawPeek(bot, p, p.alpha * p.turned, d);
    }
    // Your chair, over the lower part of your bot.
    const sitter = inside && poses.find(([bot]) => bot.me);
    if (sitter) {
      drawChair(sitter[0].shape, d);
      drawPeek(sitter[0], sitter[1], 1, d);
    }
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
    if (!paused && (!reduced || busy || loading)) request();
  }

  function request() {
    if (raf || dead || !visible || document.hidden || !shown) return;
    // Paused: one frame to redraw what changed (a resize, a join), with time standing still.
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
      const top = p.y - p.lift - bot.shape.h * p.K * p.sy;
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
      const top = p.y - p.lift - bot.shape.h * p.K;
      if (y < top || y > p.y - p.lift + 2) continue;
      if (Math.abs(x - p.x) <= bot.shape.w / 2 * p.K) return bot;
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
    // Stop and start every animation (the pause button); paused, time stands still.
    setPaused(on) {
      if (on === paused) return;
      if (on) { pausedAt = performance.now(); paused = true; }
      else { t0 += performance.now() - pausedAt; paused = false; lastDraw = 0; }
      request();
    },
    get paused() { return paused; },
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
