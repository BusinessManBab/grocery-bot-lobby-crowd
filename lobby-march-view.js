import { COLORS } from './looks.js';
import { BACK_XS, TEAM_FADE, BOT, DESIGN, HQ, LEAVE, WALKER, frontPlaces, hopAt, laneRoute, spawnBack, MARCH, PACE, RIFT, RIFT_ME, ROAD, SPAWN, STAND, START, START_END, STEP, TEAM, beamOut, clamp, ground, hqView, lerp, lerpCam, lerpView, loopOffset, marchView, noise, orbit, portal, screenRect, slot, seatAt, smooth, standCam, startAt, teamArrives, walk, world } from './lobby-march.js?v=19';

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
const FADE = .6; // seconds for the crowd to fade away as the round starts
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

  // --- Sprites: the bot's 3D render, as on grocerybot.no ----------------------------------------
  // The render (static/hero: a lit, glossy body and its basket, 447 x 561 px) in each player's
  // colour, front and back (mirrored, the light from the other side, its lower half in shade), with
  // an animated face on top. Baked once per colour and size; a bot uses the smallest size at least as
  // big as it is drawn, so a sprite is only ever shrunk, never blown up, and a crowd of small bots
  // never pays for big sprites. Sizes are in design units (lobby-march.js DESIGN): the bot is 31 tall.
  const B = meta.bot, crop = B.crop, cw = crop[2] - crop[0], ch = crop[3] - crop[1];
  const base = [B.base[0] - crop[0], B.base[1] - crop[1]];
  const S = (B.base[1] - B.head[1]) / 31; // render px per design unit
  const eyeH = Math.hypot(B.eyes[0].top[0] - B.eyes[0].bottom[0], B.eyes[0].top[1] - B.eyes[0].bottom[1]);
  const EU = eyeH / EYE.h * .88; // render px per eye unit
  const HERO = {
    eyes: (B.base[1] - (B.eyes[0].c[1] + B.eyes[1].c[1]) / 2) / S, // the eye line, above the base
    mid: ((B.eyes[0].c[0] + B.eyes[1].c[0]) / 2 - B.base[0]) / S,
    gap: Math.hypot(B.eyes[1].c[0] - B.eyes[0].c[0], B.eyes[1].c[1] - B.eyes[0].c[1]) / 2 / EU, // eye units
    eye: EU / S, // design units per eye unit
  };
  const SHAPE = { name: 'hero', w: (B.baseRight[0] - B.baseLeft[0]) / S, h: 31, eyes: HERO.eyes };
  const [VX, VY, VW, VH] = DESIGN.view;
  const images = new Map();
  function image(url) {
    let entry = images.get(url);
    if (!entry) {
      const img = new Image();
      img.decoding = 'async';
      entry = { img, ready: false };
      img.onload = () => { entry.ready = true; sheets.clear(); request(); };
      img.src = url;
      images.set(url, entry);
    }
    return entry.ready ? entry.img : null;
  }
  for (const colour of Object.keys(COLORS)) image(sprite('body', colour));
  image(sprite('basket'));
  const LEVELS = Array.from({ length: 14 }, (_, k) => .75 * Math.SQRT2 ** k);
  const levelFor = need => { let l = 0; while (l < LEVELS.length - 1 && LEVELS[l] < need) l++; return l; };
  // The size for a bot: one already baked up to three steps bigger beats baking a new one (a bot
  // rising out of a portal or walking closer changes size a little all the time). During the start
  // of the round your bot keeps the biggest it needs (baked beforehand by warm()).
  let leaderLevel = -1;
  const crowdLevel = () => levelFor((region ? orbit(marchView(region)).f * DESIGN.unit * BOT.me / MARCH.dist : 8) * (size?.dpr || 1));
  function levelOf(bot, p, d, back) {
    if (bot.me && mode === 'start' && leaderLevel >= 0) return leaderLevel;
    const l = Math.min(levelFor(p.K * d * Math.max(p.sx, p.sy)), bot.me ? LEVELS.length - 1 : crowdLevel());
    const has = k => sheets.has(`${k}|${bot.entry.look.color}|${back ? 1 : 0}`);
    // (At the start of the round any bigger sprite will do: nothing new is baked mid-flight.)
    for (let k = l; k <= Math.min(LEVELS.length - 1, l + (mode === 'start' ? 99 : 3)); k++) if (has(k)) return k;
    if (!bot.me && mode === 'start' && bot.stand === undefined) for (let k = LEVELS.length - 1; k >= 0; k--) if (has(k)) return k;
    return l;
  }
  const sheets = new Map(), faces = new Map();
  function bake(w, h, r) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w * r));
    c.height = Math.max(1, Math.ceil(h * r));
    return c;
  }
  function sheet(colour, back, level) {
    const key = `${level}|${colour}|${back ? 1 : 0}`;
    let c = sheets.get(key);
    if (c) return c;
    const r = LEVELS[level];
    if (back) {
      const front = sheet(colour, false, level);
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
    const shell = image(sprite('body', colour)), basket = image(sprite('basket'));
    if (!shell || !basket) return null;
    c = bake(VW, VH, r);
    const b = c.getContext('2d');
    b.imageSmoothingQuality = 'high';
    b.setTransform(r / S, 0, 0, r / S, (-VX - base[0] / S) * r, (-VY - base[1] / S) * r);
    b.drawImage(shell, 0, 0, cw, ch);
    b.drawImage(basket, 0, 0, cw, ch);
    sheets.set(key, c);
    return c;
  }
  // Faces, around the eye line: eyes either side of the middle.
  const face = { x: -10, y: -6, w: 20, h: 12 };
  function faceSprite(kind, ink, state, level) {
    const key = `${level}|${kind}|${ink}|${state}`;
    let c = faces.get(key);
    if (c) return c;
    const res = LEVELS[level] * HERO.eye; // canvas px per eye unit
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
      g.translate(kind === 'visor' ? s.x : side * HERO.gap + s.x, s.y);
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
  let mode = 'march', startT = 0; // 'march', 'start' (beam out, swing round, walk to your stand) or 'stands'
  // The stands: one per game [{ code, players: [{ key, look, name, me }] }], yours (`mine`), where the
  // camera is (`standAt`, in stands from yours, easing to `standGoal`), and who hears about it.
  let stands = [], mine = 0, standAt = 0, standGoal = 0, lastDist = STAND.far, startDirect = false;
  let onScreens = () => {}, onStand = () => {}, reported = -1, camTurned = 0;
  let cam = null;
  const bots = new Map();
  let order = [];
  let gazeX = null, look = 0; // where your game's screen is, and how far your bot has turned to it
  let pointer = null, gaze = null, hovered = null, pinned = null, pinnedUntil = 0;
  let raf = 0, lastDraw = 0, visible = true, dead = false, shown = false, hideTimer = 0;
  let screensShown = '';
  let interval = 1000 / FPS, hopClock = 0, travel = 0, walkRate = 1;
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
    const d = size.dpr, walkCam = orbit(hqView(region)), seatCam = standCam(region, 0);
    const big = [walkCam.f * DESIGN.unit * BOT.me / walkCam.project([0, 0, 0]).depth, seatCam.f * DESIGN.unit * BOT.me / seatCam.project(seatAt(0, 0)).depth].map(K => levelFor(K * d * 1.06));
    const key = `${bot.entry.look.color}|${bot.entry.look.eyes}|${big}`;
    leaderLevel = Math.max(...big);
    if (key === warmKey && !now) return;
    warmKey = key;
    const jobs = [];
    // Both sizes: walking up close behind it (the biggest, kept for the whole start) and seated.
    for (const level of new Set(big)) {
      jobs.push(() => sheet(bot.entry.look.color, true, level), () => sheet(bot.entry.look.color, false, level));
      for (const st of ['open', 'blink', 'happy']) jobs.push(() => faceSprite(bot.entry.look.eyes, lightColour(bot.entry.look.color), st, level));
    }
    clearTimeout(warmTimer);
    if (now) { for (const job of jobs) job(); return; }
    const next = () => { const job = jobs.shift(); if (!job) return; job(); warmTimer = setTimeout(next, 60); };
    warmTimer = setTimeout(next, 800);
  }

  // The roster: { key, look, me, place (0 = your spot in front, then lobby-march.js places), rank,
  // rating, label }. Everyone arrives by portal and leavers beam up. When the lobby opens (or a big
  // crowd checks in at once) everyone drops straight into their places, nearest first. After that a
  // newcomer drops in at the back of the march and walks up the lane to its place, a bot whose place
  // changes walks there by the lanes too (laneRoute), so nobody ever lands on or walks through
  // anybody; a bot moving down the order out of the front rows waits for the one taking its place.
  function update(entries) {
    const now = clock();
    const keep = new Set(entries.map(e => e.key));
    const settled = [...bots.values()].some(bot => !bot.leaveT && bot.stand === undefined && keep.has(bot.key));
    let gone = 0;
    const arrivals = [], movers = [];
    for (const bot of bots.values()) if (!keep.has(bot.key) && !bot.leaveT) bot.leaveT = now + Math.min(.6, gone++ * .04);
    for (const entry of entries) {
      let bot = bots.get(entry.key);
      if (bot?.leaveT) bot.leaveT = 0;
      if (!bot) {
        bot = { key: entry.key, phase: Math.random() * 2, blinkAt: now + 1 + Math.random() * 4, blinkT: -1, hopT: -1, state: 'open', stateUntil: 0, tilt: (Math.random() - .5) * 6, spawnT: null, leaveT: 0 };
        if (!reduced && mode === 'march') arrivals.push(bot);
        bots.set(entry.key, bot);
      } else if (bot.place !== entry.place && !reduced && bot.place !== undefined) movers.push([bot, botWorld(bot, now)]);
      if (bot.place !== entry.place) bot.camVersion = -1; // its place on screen moves with it
      bot.place = entry.place;
      bot.entry = entry;
      bot.shape = SHAPE;
      bot.me = Boolean(entry.me);
      bot.rank = entry.rank || 0;
    }
    arrivals.sort((a, b) => a.place - b.place);
    let front = now;
    if (!settled || arrivals.length > 12) {
      // Into their places, nearest first: your bot, the best-rated right behind you, the back last.
      const span = Math.min(3, .15 + arrivals.length * .06);
      arrivals.forEach((bot, i) => { bot.spawnT = now + .25 + (arrivals.length > 1 ? span * i / (arrivals.length - 1) : 0); });
    } else {
      // Late joiners drop into their own places, which are at the back. A bot rated into the front
      // rows appears just behind the last row, anywhere across the road (each at its own spot), and
      // walks up the lane to the front.
      const last = Math.max(0, ...entries.map(e => (e.place ? slot(e.place).row : 0)));
      const first = Math.floor(noise(Math.round(now * 10), 91) * BACK_XS.length);
      let k = 0;
      arrivals.forEach((bot, i) => {
        bot.spawnT = now + .25 + i * .3;
        if (bot.me || bot.place > frontPlaces()) return;
        const at = spawnBack(last, BACK_XS[(first + k++) % BACK_XS.length]);
        bot.route = { path: laneRoute(at, [slot(bot.place).x, slot(bot.place).y]), t0: bot.spawnT + SPAWN * .75 };
        front = Math.max(front, bot.route.t0 + bot.route.path.length / WALKER);
      });
    }
    // Bots changing place walk there by the lanes; out of the front rows they wait for their successor.
    for (const [bot, at] of movers) {
      const to = bot.place === 0 ? [0, 0] : [slot(bot.place).x, slot(bot.place).y];
      const wait = (bot.place > frontPlaces() || at[1] < to[1]) ? Math.max(now, front - 2.5) : now;
      bot.route = { path: laneRoute([at[0], at[1]], to), t0: wait };
    }
    const me = [...bots.values()].find(bot => bot.me && !bot.leaveT);
    if (me && mode === 'march') warm(me);
    request();
  }

  // The round has started: everyone else beams off to their game, the camera swings round behind your
  // bot and you all walk up the road to your stand. `direct` (the page opened mid-round) goes straight
  // to your seat.
  function start({ direct = false } = {}) {
    if (mode !== 'march') return;
    const now = clock();
    mode = 'start';
    startDirect = direct || reduced;
    // Opened mid-round (or no motion): straight to your seat at your stand.
    startT = startDirect ? now - START_END : now;
    lastDist = STAND.far;
    standAt = standGoal = 0;
    // Your bot's big sprites are normally ready by now (warm); if not, bake them before the walk.
    const me = [...bots.values()].find(bot => bot.me);
    if (me) warm(me, true);
    // Everyone in the march leaves; the bots of your game appear beside you.
    const others = [...bots.values()].filter(bot => !bot.me && !bot.leaveT && bot.stand === undefined).sort((a, b) => a.place - b.place);
    // The march fades away together, softly: no portals here, the camera swings right past the front
    // rows and their rifts would flash across the picture.
    for (const bot of others) { bot.leaveT = now; bot.fade = true; }
    standBots(mine);
    // Bake their sprites now, at the sizes they walk and sit at, not in the middle of the walk.
    if (region && size) {
      const walkCam = orbit(hqView(region)), seatCam = standCam(region, 0);
      for (const bot of bots.values()) {
        if (bot.stand !== mine) continue;
        const i = bot.seat, spot = [TEAM[(i - 1) % TEAM.length][0], TEAM[(i - 1) % TEAM.length][1], 0];
        // The size it walks at beside you, and the size it sits at in its seat.
        for (const K of [walkCam.f / walkCam.project(spot).depth, seatCam.f / seatCam.project(seatAt(0, i)).depth]) {
          const level = levelFor(K * DESIGN.unit * size.dpr * 1.06);
          sheet(bot.entry.look.color, false, level);
          sheet(bot.entry.look.color, true, level);
        }
      }
    }
    request();
  }
  // Back to the waiting room (a new round opened): the stands empty.
  function march() {
    mode = 'march';
    for (const bot of [...bots.values()]) if (bot.stand !== undefined) { bot.tag?.remove(); bots.delete(bot.key); }
    onScreens([]);
    reported = -1;
    request();
  }
  // The round's games, one stand each, and which is yours (-1 if you are not playing).
  function setStands(list, yours) {
    stands = list;
    mine = Math.max(0, Math.min(list.length - 1, yours));
    const me = list[yours]?.players.find(p => p.me);
    // Opened mid-round: your bot starts in its seat.
    if (me && ![...bots.values()].some(bot => bot.me && !bot.leaveT)) newBot('me', { key: 'me', look: me.look, me: true, place: 0, rank: 0, rating: null, label: () => ({ name: me.name, owner: 'You' }) });
    if (mode !== 'march') standBots(mine);
    request();
  }
  function newBot(key, entry) {
    const now = clock();
    const bot = { key, phase: Math.random() * 2, blinkAt: now + 1 + Math.random() * 4, blinkT: -1, hopT: -1, state: 'open', stateUntil: 0, tilt: (Math.random() - .5) * 6, spawnT: null, leaveT: 0, entry, me: Boolean(entry.me), rank: 0, shape: SHAPE, place: entry.place ?? -1 };
    bots.set(key, bot);
    return bot;
  }
  // The bots seated at stand k (made when the camera comes near it; yours arrive by portal beside you
  // at the start of the round).
  function standBots(k) {
    const stand = stands[k];
    if (!stand) return;
    let seat = 1;
    stand.players.forEach(player => {
      if (player.me) return;
      const key = `s:${stand.code}:${player.key}`, i = seat++;
      if (bots.has(key) || i >= STAND.seats.length) return;
      const bot = newBot(key, { key, look: player.look, me: false, label: () => ({ name: player.name, owner: '' }) });
      bot.stand = k;
      bot.seat = i;
      if (k === mine && mode === 'start' && !startDirect) bot.spawnT = startT + teamArrives(i - 1);
    });
  }
  // Move the camera to another stand: `by` stands along (round in a loop), or `home` to yours.
  function go(by, home = false) {
    const n = stands.length;
    if (mode !== 'stands' || n < 2) return;
    if (home) standGoal = n < 5 ? 0 : Math.round(standGoal) + loopOffset(0, Math.round(standGoal), n);
    else if (n < 5) standGoal = (((Math.round(standGoal) + by) % n) + n) % n;
    else standGoal = Math.round(standGoal) + by;
    if (reduced) standAt = standGoal;
    // Seat the bots of the stand you are going to, and bake their sprites now, not during the slide.
    const k = standIndex();
    standBots(k);
    if (region && size) {
      const cam = standCam(region, 0);
      for (const bot of bots.values()) {
        if (bot.stand !== k) continue;
        const level = levelFor(cam.f * DESIGN.unit / cam.project(seatAt(0, bot.seat)).depth * size.dpr);
        sheet(bot.entry.look.color, true, level);
      }
    }
    request();
  }
  // Where stand k is along x (yours at 0), as the camera goes round the loop of stands.
  const standX = k => {
    const n = Math.max(1, stands.length), i = (((k - mine) % n) + n) % n;
    return -(n < 5 ? i : standAt + loopOffset(i, standAt, n)) * STAND.gap;
  };
  const standIndex = () => stands.length ? ((((Math.round(standGoal) + mine) % stands.length) + stands.length) % stands.length) : -1;

  const placeOf = place => (place === 0 ? [0, 0, 0] : world(slot(place)));
  function botWorld(bot, now) {
    const r = bot.route;
    if (!r) return placeOf(bot.place);
    const d = (now - r.t0) * WALKER;
    // Arrived: its place on screen has to be worked out afresh (the cached one is where it came from).
    if (d >= r.path.length) { bot.route = null; bot.camVersion = -1; return placeOf(bot.place); }
    const [x, y] = r.path.at(Math.max(0, d));
    return [x, y, ground(y)];
  }

  // Is this bot walking right now? Everyone marches in the waiting room; at the start of the round
  // you and your game's bots walk until you hop into your seats; seated, nobody walks.
  function walking(bot, now) {
    if (mode === 'march') return true;
    if (mode === 'stands') return false;
    if (!bot.me && bot.stand === undefined) return true;
    return startAt(now - startT).walking;
  }
  // Where a bot of a stand is: in its seat; at the start of the round, walking beside you (TEAM) and
  // then hopping up into its seat. Your bot walks at the origin and hops into seat 0 of your stand.
  function standWorld(bot, now) {
    const k = bot.me ? mine : bot.stand, i = bot.me ? 0 : bot.seat;
    const [sx, sy, sz] = STAND.seats[Math.min(i, STAND.seats.length - 1)];
    const x0 = stands.length ? standX(k) : 0, seat = [x0 + sx, -STAND.final + sy, sz];
    if (mode !== 'start') return seat;
    const s = startAt(now - startT);
    const from = bot.me ? [0, 0, 0] : [TEAM[(i - 1) % TEAM.length][0], TEAM[(i - 1) % TEAM.length][1], 0];
    // One after another, a clean hop: up over the bench in an arc and down into the seat.
    const h = hopAt(s.since, i);
    if (h.e <= 0) return from;
    const arc = .5 + Math.max(0, seat[2] - from[2]) * .6;
    return [lerp(from[0], seat[0], h.e), lerp(from[1], seat[1], h.e), lerp(from[2], seat[2], h.e) + h.up * arc];
  }

  // Bot pose this frame, in CSS px: base position, scale per sprite px, squash, tilt, bounce, its
  // ground point and portal, and how far round the camera has come (0 front, 1 back).
  function pose(bot, now) {
    const seated = mode !== 'march' && (bot.me || bot.stand !== undefined);
    const p = seated ? standWorld(bot, now) : botWorld(bot, now);
    let lift = 0, alpha = 1, squash = 1, port = null;
    if (bot.spawnT !== null && bot.stand !== undefined) {
      // A bot of a stand arriving: a soft fade in, and a ring on the ground.
      const u = clamp((now - bot.spawnT) / TEAM_FADE, 0, 1);
      alpha = smooth(u);
      port = { rift: 0, beam: 0, ring: u < 1 ? u : null, lift: 0 };
      if (u >= 1) bot.spawnT = null;
    } else if (bot.spawnT !== null) {
      const pt = portal(now - bot.spawnT, bot.me ? RIFT_ME : RIFT);
      port = pt;
      if (pt.done) bot.spawnT = null;
      if (pt.lift === null) alpha = 0;
      else { lift = pt.lift; alpha = clamp((now - bot.spawnT - .28 * SPAWN) / .12, 0, 1); }
      squash = 1 - .16 * pt.squash;
    }
    if (bot.leaveT && now >= bot.leaveT) {
      const b = beamOut(now - bot.leaveT, bot.me ? RIFT_ME : RIFT);
      if (bot.fade) alpha *= 1 - smooth(clamp((now - bot.leaveT) / FADE, 0, 1));
      else {
        port = { ...b, ring: null, leaving: true };
        lift = b.lift;
        alpha *= b.alpha;
      }
    }
    const size = bot.me ? BOT.me : 1;
    let q;
    if (lift || bot.route || (seated && mode === 'start')) q = cam.project([p[0], p[1], p[2] + lift]);
    else {
      if (bot.camVersion !== camVersion) { bot.q = cam.project(p); bot.camVersion = camVersion; }
      q = bot.q;
    }
    const K = cam.f * DESIGN.unit * size / q.depth; // px per design unit
    const tall = bot.shape.h * K;
    // Far bots fade into the evening haze rather than crowd the horizon.
    alpha *= 1 - clamp((q.depth - 40) / 150, 0, .82);
    let tilt = bot.tilt, sy = squash, bounce = 0;
    if (seated && mode === 'start' && !reduced) sy *= hopAt(startAt(now - startT).since, bot.me ? 0 : bot.seat).squash;
    if (!reduced) {
      if (walking(bot, now) && lift === 0) {
        // On the way to the stand your game's bots stride out to keep up with the steady pace.
        const w = walk(seated ? now * walkRate : now, bot.phase);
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
    // The bots of the stands turn their backs to the camera as it swings round behind them; the
    // others are on their way out by then.
    const turned = seated ? camTurned : 0;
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
    if (reduced || bot.hopT >= 0 || bot.spawnT !== null || bot.leaveT || bot.route) return;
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
  // A world polygon cut at a plane just in front of the camera and projected: a shape partly behind
  // the camera (the ground beside the road as the camera swings round) is drawn as the part in front,
  // never dropped one frame and flung across the picture the next. Fewer than 3 points: nothing shows.
  const NEAR = .5;
  function clipped(world) {
    const out = [];
    for (let i = 0; i < world.length; i++) {
      const a = world[i], b = world[(i + 1) % world.length], da = cam.depth(a), db = cam.depth(b);
      if (da >= NEAR) out.push(P(a));
      if ((da >= NEAR) !== (db >= NEAR)) {
        const t = (NEAR - da) / (db - da);
        out.push(P([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]));
      }
    }
    return out;
  }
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
      const q = clipped([[x0, a, ground(a) + lift], [x1, a, ground(a) + lift], [x1, b, ground(b) + lift], [x0, b, ground(b) + lift]]);
      if (q.length < 3) continue;
      polygon(c, q);
      c.fill();
      c.stroke();
    }
  }

  // --- The world: sky, hills, the road and the HQ ---------------------------------------------------
  // While the camera holds still (the waiting room) the sky, the hills, the road and the haze are
  // drawn once and kept; every frame only adds what moves: the road markings, the lamps, the HQ.
  let still = null, stillKey = '', glowSprite = null, stillDist = null;
  const roadFrom = () => Math.max(cam.loc[1] - 140, -STAND.far - 40);
  function drawWorld(now, dist) {
    const w = size.width, h = size.height;
    const key = mode === 'march' || (mode === 'stands' && standAt === standGoal) ? `${bg.width}x${bg.height}|${mode}|${camKey}` : '';
    stillDist = dist;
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
    drawMoving(dist);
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
        const w = [Math.cos(az) * dist, Math.sin(az) * dist, z], p = P(w);
        // Only points well in front (within about 70 degrees of where the camera looks): their ends
        // are far outside the picture, so turning the camera never makes the hills jump.
        if (cam.depth(w) > dist * .35) pts.push(p);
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
    if (stillDist !== null) drawSkyline(stillDist);
  }
  // Behind the stands, a city at night: blocks of dark towers with lit windows, fixed to the ground,
  // so it slides past as the camera goes from stand to stand.
  function drawSkyline(dist) {
    const camX = cam.loc[0], cell = 11;
    for (let c = Math.floor((camX - 170) / cell); c <= Math.ceil((camX + 170) / cell); c++) {
      const i = c + 1000, wide = 6 + noise(i, 71) * 4, tall = 9 + noise(i, 72) ** 2 * 38, y = -dist - 62 - noise(i, 73) * 34, x = c * cell;
      const front = clipped([[x - wide / 2, y, 0], [x + wide / 2, y, 0], [x + wide / 2, y, tall], [x - wide / 2, y, tall]]);
      if (front.length < 3) continue;
      const q = [P([x - wide / 2, y, 0]), P([x + wide / 2, y, 0]), P([x + wide / 2, y, tall]), P([x - wide / 2, y, tall])];
      g.fillStyle = vertical(g, Math.min(...front.map(p => p.y)), Math.max(...front.map(p => p.y)), [[0, '#141b22'], [1, '#0a0e12']]);
      polygon(g, front);
      g.fill();
      // Windows only where the whole tower is in front of the camera (none half behind it).
      if (!q.every(p => cam.depth([x, y, 0]) > NEAR * 4)) continue;
      const cw2 = Math.abs(q[1].x - q[0].x) / wide;
      if (cw2 * 1.1 < 1.2) continue;
      for (let fz = 2; fz < tall - 1.5; fz += 3) for (let fx = -wide / 2 + 1.2; fx < wide / 2 - 1; fx += 2.4) {
        const lit = noise(i * 97 + Math.round(fz * 7 + fx * 3), 74);
        if (lit < .55) continue;
        const a = P([x + fx, y + .05, fz]);
        g.fillStyle = lit > .9 ? 'rgba(159, 224, 255, .55)' : `rgba(255, 207, 122, ${(.35 + .5 * (lit - .55)).toFixed(2)})`;
        g.fillRect(a.x, a.y - cw2 * 1.4, cw2 * 1.1, cw2 * 1.4);
      }
    }
  }
  // Northern lights, slowly moving: three ribbons of green and teal light far off in the sky, `at`
  // metres along the road (ahead of the march over the hill, or behind the stands over the city).
  function drawAurora(now, at = -950) {
    const t = reduced ? 0 : now;
    light(g, () => {
      for (let k = 0; k < 3; k++) {
        // The ribbon as a row of slices, each cut at the camera plane, filled as one shape: turning
        // the camera never makes a ribbon vanish or jump.
        const pts = [];
        for (let i = 0; i <= 48; i++) {
          const x = -900 + i * 37.5, base = 150 + 45 * k + 32 * Math.sin(i * .23 + t * .35 + k * 2.1), tall = 95 + 35 * Math.sin(i * .17 - t * .27 + k);
          pts.push([[x, at, base], [x, at, base + tall]]);
        }
        const slices = [];
        for (let i = 0; i < 48; i++) {
          const q = clipped([pts[i][0], pts[i + 1][0], pts[i + 1][1], pts[i][1]]);
          if (q.length >= 3) slices.push(q);
        }
        if (!slices.length) continue;
        const ys = slices.flat().map(p => p.y), y0 = Math.min(...ys), y1 = Math.max(...ys);
        const glow = g.createLinearGradient(0, y0, 0, y1 === y0 ? y0 + 1 : y1);
        glow.addColorStop(0, 'rgba(60, 220, 200, 0)'); glow.addColorStop(.55, `rgba(70, 235, 175, ${(.1 + .04 * k).toFixed(2)})`); glow.addColorStop(1, 'rgba(90, 255, 170, 0)');
        g.fillStyle = glow;
        g.beginPath();
        for (const q of slices) { q.forEach((p, j) => (j ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath(); }
        g.fill('nonzero');
      }
    });
  }
  function drawMoving(dist) {
    const back = roadFrom();
    const dash = 4, shift = ((travel % dash) + dash) % dash;
    for (let y = Math.floor(back / dash) * dash + shift; y < 260; y += dash) strip(g, -.08, .08, y, y + 1.8, 'rgba(244, 236, 226, .55)', .02);
    // The stands at the end of the road, from the start of the round, under the northern lights.
    // The northern lights over the hill and over the city are both always there, so swinging the
    // camera round turns from one to the other without anything switching on or off.
    drawAurora(clock(), 950);
    drawAurora(clock(), -950);
    if (dist !== null) drawStands(dist);
    // Street lamps both sides, moving past with the march.
    const gap = 16, lamps = [], lshift = ((travel % gap) + gap) % gap;
    for (let y = Math.floor(back / gap) * gap + lshift; y < 220; y += gap) {
      if (dist !== null && y < -dist - STAND.screen.w) continue;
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
      // Lamps fade in far down the road and out right by the camera: nothing pops on or off.
      const r = px(1.6, [x, y, z]), fade = clamp((r - 1.5) / 3, 0, 1) * clamp((220 - y) / 60, 0, 1) * clamp((arm.depth - 2) / 6, 0, 1);
      if (fade <= 0) continue;
      light(g, () => {
        g.globalAlpha = fade;
        g.drawImage(glow(), arm.x - r, arm.y - r, 2 * r, 2 * r);
        const pool = circle(x - Math.sign(x) * 1.4, y, z + .02, 2.4, 16);
        g.fillStyle = 'rgba(255, 214, 150, .07)';
        polygon(g, pool);
        g.fill();
      });
    }
    // Strings of party lights across the road from each pair of lamps, sagging a little, moving past
    // with the march: warm white, red and amber bulbs. Steady: every bulb keeps its colour (by its
    // string, not by where it is), and strings fade in and out with distance. When the round starts
    // they fade away over half a second (switching them off at once would flash).
    const bulbs = ['rgba(255, 244, 222, .95)', 'rgba(255, 70, 90, .95)', 'rgba(255, 190, 90, .95)'];
    const party = mode === 'march' ? 1 : mode === 'start' ? 1 - smooth(clamp((clock() - startT) / .5, 0, 1)) : 0;
    for (const y of party > 0 ? new Set(lamps.map(l => l[1])) : []) {
      const z = ground(y) + 4.55, reach = ROAD.half + .5, n = Math.round((y - travel) / gap);
      const r = px(.32, [0, y, z]), fade = party * clamp((r - .8) / 1.2, 0, 1) * clamp((220 - y) / 60, 0, 1) * clamp((cam.depth([0, y, z]) - 3) / 6, 0, 1);
      if (fade <= 0) continue;
      light(g, () => {
        g.globalAlpha = fade;
        for (let i = 0; i <= 14; i++) {
          const x = -reach + 2 * reach * i / 14, sag = .9 * (1 - (x / reach) ** 2), q = P([x, y, z - sag]);
          if (q.depth < .5) continue;
          g.drawImage(glow(), q.x - r * 2.2, q.y - r * 2.2, r * 4.4, r * 4.4);
          g.fillStyle = bulbs[(((i + n) % bulbs.length) + bulbs.length) % bulbs.length];
          g.fillRect(q.x - r * .45, q.y - r * .45, r * .9, r * .9);
        }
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

  // The stands: for each one near the camera, its big screen (two posts, a black bezel, the face lit
  // until the game shows on it, light spilling on the ground) and its three stepped rows of benches.
  function drawStands(dist) {
    const sc = STAND.screen, camX = cam.loc[0];
    for (let k = 0; k < stands.length; k++) {
      const x0 = standX(k);
      if (Math.abs(x0 - camX) > STAND.gap * 1.2) continue;
      const y0 = -dist, sy = y0 + sc.y, at = (x, y, z) => { const w = [x0 + x, y, z], p = P(w); p.w = w; return p; };
      const quadW = (pts, fill) => { const q = clipped(pts.map(p => p.w)); if (q.length < 3) return; g.fillStyle = fill; polygon(g, q); g.fill(); };
      light(g, () => {
        const pool = [at(-sc.w / 2 - 1, sy + .2, .01), at(sc.w / 2 + 1, sy + .2, .01), at(sc.w / 2 + 3, y0 + 3, .01), at(-sc.w / 2 - 3, y0 + 3, .01)];
        const cut = clipped(pool.map(p => p.w));
        if (cut.length < 3) return;
        g.fillStyle = 'rgba(126, 231, 255, .07)';
        polygon(g, cut);
        g.fill();
      });
      for (const side of [-1, 1]) quadW([at(side * sc.w * .3 - .25, sy, 0), at(side * sc.w * .3 + .25, sy, 0), at(side * sc.w * .3 + .25, sy, sc.z + .2), at(side * sc.w * .3 - .25, sy, sc.z + .2)], '#141210');
      quadW([at(-sc.w / 2 - .35, sy - .05, sc.z - .3), at(sc.w / 2 + .35, sy - .05, sc.z - .3), at(sc.w / 2 + .35, sy - .05, sc.z + sc.h + .3), at(-sc.w / 2 - .35, sy - .05, sc.z + sc.h + .3)], '#050505');
      const face = [at(-sc.w / 2, sy, sc.z), at(sc.w / 2, sy, sc.z), at(sc.w / 2, sy, sc.z + sc.h), at(-sc.w / 2, sy, sc.z + sc.h)];
      const faceCut = clipped(face.map(p => p.w));
      if (faceCut.length >= 3) {
        g.fillStyle = vertical(g, face[2].y, face[0].y, [[0, '#123543'], [1, '#081a22']]);
        polygon(g, faceCut);
        g.fill();
      }
      // Speaker towers either side, a lighting truss over the top with its spots, an LED strip.
      for (const side of [-1, 1]) {
        const sx = side * (sc.w / 2 + 1.3);
        quadW([at(sx - .7, sy, 0), at(sx + .7, sy, 0), at(sx + .7, sy, sc.z + sc.h * .82), at(sx - .7, sy, sc.z + sc.h * .82)], '#0d0c0b');
        for (let z = .8; z < sc.z + sc.h * .8; z += 1.1) quadW([at(sx - .5, sy + .01, z), at(sx + .5, sy + .01, z), at(sx + .5, sy + .01, z + .7), at(sx - .5, sy + .01, z + .7)], '#1b1917');
      }
      const tz = sc.z + sc.h + .55;
      quadW([at(-sc.w / 2 - 2, sy, tz), at(sc.w / 2 + 2, sy, tz), at(sc.w / 2 + 2, sy, tz + .45), at(-sc.w / 2 - 2, sy, tz + .45)], '#1c1a19');
      g.strokeStyle = 'rgba(255, 255, 255, .16)';
      g.lineWidth = 1;
      g.beginPath();
      for (let x = -sc.w / 2 - 2, k = 0; x < sc.w / 2 + 2; x += .45, k++) { const a = at(x, sy - .01, tz + (k % 2 ? .45 : 0)); if (a.depth > .4) (k ? g.lineTo : g.moveTo).call(g, a.x, a.y); }
      g.stroke();
      light(g, () => {
        for (let k = 0; k < 5; k++) {
          const lx = -sc.w / 2 + sc.w * (k + .5) / 5, lamp = at(lx, sy, tz - .05), r = px(.9, [x0 + lx, sy, tz]);
          if (lamp.depth < .4) continue;
          g.drawImage(glow(), lamp.x - r, lamp.y - r, 2 * r, 2 * r);
          const cone = [at(lx - .15, sy, tz - .1), at(lx + .15, sy, tz - .1), at(lx * .35 + 1.4, y0 + 1.6, 0), at(lx * .35 - 1.4, y0 + 1.6, 0)];
          const coneCut = clipped(cone.map(p => p.w));
          if (coneCut.length < 3) continue;
          const beam = g.createLinearGradient(0, cone[0].y, 0, cone[2].y);
          beam.addColorStop(0, 'rgba(255, 236, 205, .1)'); beam.addColorStop(1, 'rgba(255, 236, 205, 0)');
          g.fillStyle = beam;
          polygon(g, coneCut);
          g.fill();
        }
        const led = [at(-sc.w / 2 - .3, sy - .06, sc.z - .32), at(sc.w / 2 + .3, sy - .06, sc.z - .32), at(sc.w / 2 + .3, sy - .06, sc.z - .2), at(-sc.w / 2 - .3, sy - .06, sc.z - .2)];
        const ledCut = clipped(led.map(p => p.w));
        if (ledCut.length >= 3) { g.fillStyle = 'rgba(255, 60, 85, .75)'; polygon(g, ledCut); g.fill(); }
      });
      // Benches, the row nearest the screen first: each a step with a red seat along its top.
      STAND.rows.forEach(([ry, rz]) => {
        const half = STAND.width / 2, yb = y0 + ry + .6, yf = y0 + ry - .6, top = Math.max(.12, rz);
        quadW([at(-half, yb, 0), at(half, yb, 0), at(half, yb, top), at(-half, yb, top)], '#211d1b');
        quadW([at(-half, yf, top), at(half, yf, top), at(half, yb, top), at(-half, yb, top)], '#3a3431');
        quadW([at(-half, yf + .15, top + .01), at(half, yf + .15, top + .01), at(half, yf + .55, top + .01), at(-half, yf + .55, top + .01)], '#a60d26');
      });
    }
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
    const look = bot.entry.look, level = levelOf(bot, p, d, false), body = sheet(look.color, false, level);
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
    const m = HERO.eye;
    ctx.drawImage(f, HERO.mid + (face.x + gx * 1.05) * m, -HERO.eyes + (face.y + gy * .9) * m, face.w * m, face.h * m);
    return true;
  }
  // Your bot from behind.
  function drawBack(bot, p, alpha, d) {
    const body = sheet(bot.entry.look.color, true, levelOf(bot, p, d, true));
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
    const side = Math.sign(look), ew = EYE.w * HERO.eye * (.25 + .35 * turn), eh = EYE.h * HERO.eye;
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
    const sliding = mode === 'stands' && standAt !== standGoal;
    const busy = mode === 'start' || sliding || [...bots.values()].some(bot => bot.spawnT !== null || bot.leaveT || bot.route);
    if (!reduced && !paused && !busy && stamp - lastDraw < interval - 2) { request(); return; }
    const dt = lastDraw ? Math.min(.1, (stamp - lastDraw) / 1000) : 0;
    lastDraw = stamp;
    const started = performance.now();
    // The camera: in front of you in the waiting room; at the start of the round swinging round
    // behind you, following the walk and rising behind your stand; then at the stand you are looking
    // at, sliding along to the next.
    let dist = null, screens = 0;
    if (mode === 'march') cam = orbit(marchView(region));
    else if (mode === 'start') {
      const s = startAt(now - startT);
      const walkCam = orbit(lerpView(marchView(region), hqView(region), s.swing));
      cam = s.settle > 0 ? lerpCam(walkCam, standCam(region, 0), s.settle) : walkCam;
      dist = s.dist;
      if (s.walking) travel += lastDist - s.dist;
      lastDist = s.dist;
      // A stride of 1.6 m at the walk's pace, against the march's STEP.
      walkRate = STEP / (1.6 / s.pace);
      screens = s.screens;
      if (s.done) mode = 'stands';
    } else {
      standAt += (standGoal - standAt) * (1 - Math.exp(-dt * 7));
      if (Math.abs(standGoal - standAt) < .002) standAt = standGoal;
      cam = standCam(region, standAt);
      dist = STAND.final;
      screens = 1;
    }
    if (mode === 'march' && !reduced) travel += dt * PACE;
    // How far round behind the bots the camera has come (0 in front of them, 1 behind).
    const fy = cam.target[1] - cam.loc[1], fl = Math.hypot(cam.target[0] - cam.loc[0], fy) || 1;
    camTurned = clamp((.25 - fy / fl) / .5, 0, 1);
    const key = `${size.width}x${size.height}|${[...cam.loc, ...cam.target, cam.f, cam.cx, cam.cy].map(v => v.toFixed(3)).join()}`;
    if (key !== camKey) { camKey = key; camVersion++; }
    // The page puts each game on its stand's screen; tell it where they are (and which stand you are
    // looking at) whenever that changes. Only touch the page on a change: a restyle every frame costs.
    const shown = screens.toFixed(2);
    if (shown !== screensShown) { screensShown = shown; scene.style.setProperty('--hq-screens', shown); scene.classList.toggle('is-arrived', screens >= .99); }
    if (mode !== 'march' && stands.length) {
      const near = [];
      for (let k = 0; k < stands.length; k++) {
        const x0 = standX(k);
        if (Math.abs(x0 - cam.loc[0]) > STAND.gap * 1.2) {
          for (const bot of bots.values()) if (bot.stand === k && k !== mine) { bot.tag?.remove(); bots.delete(bot.key); }
          continue;
        }
        if (mode === 'stands' && Math.abs(x0 - cam.loc[0]) < STAND.gap * .8) standBots(k);
        near.push({ index: k, mine: k === mine, rect: screenRect(cam, -x0 / STAND.gap, dist) });
      }
      if (camVersion !== reported) { reported = camVersion; onScreens(near); onStand(standIndex()); }
    }
    // Beamed-out bots leave for good.
    for (const bot of [...bots.values()]) {
      if (bot.leaveT && now >= bot.leaveT && (reduced || now - bot.leaveT > (bot.fade ? FADE : LEAVE))) { bot.tag?.remove(); bots.delete(bot.key); if (hovered === bot) hovered = null; }
    }
    drawWorld(now, dist);
    // A few random hops keep the march alive.
    const list = [...bots.values()];
    if (!reduced && list.length && mode === 'march') {
      hopClock += dt * Math.min(3, .08 * list.length) * 2 * Math.random();
      while (hopClock >= 1) { hopClock -= 1; hop(list[Math.floor(Math.random() * list.length)], now, .5 + Math.random() * .4); }
    }
    look = 0;
    gaze = pointer ? (gaze ? [lerp(gaze[0], pointer[0], .25), lerp(gaze[1], pointer[1], .25)] : [...pointer]) : null;
    const d = size.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, fg.width, fg.height);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    const poses = [];
    for (const bot of list) {
      if (bot.spawnT !== null && now < bot.spawnT) continue;
      const p = pose(bot, now);
      // As the camera swings round it passes through the rows behind you: skip a bot that close.
      if (p.depth < (bot.me || mode === 'march' || bot.stand !== undefined ? .3 : 3.5)) continue;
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
      if (bot.shape.w * p.K >= 10) {
        const s = p.air ? cam.project(p.world) : p;
        const k = p.air ? cam.f * DESIGN.unit * (bot.me ? BOT.me : 1) / s.depth : p.K, w = bot.shape.w * 1.25;
        ctx.globalAlpha = .55 * p.alpha * (1 - clamp(p.air / 3, 0, .8));
        ctx.setTransform(k * d, 0, 0, k * d, s.x * d, s.y * d);
        ctx.drawImage(shade, -w / 2, -w / 6, w, w / 3);
      }
      const front = 1 - p.turned;
      if (front > 0 && !drawFront(bot, p, p.alpha * front, now, d)) loading = true;
      if (p.turned > 0 && !drawBack(bot, p, p.alpha * p.turned, d)) loading = true;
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
    } else if (mode === 'stands') {
      // At a stand: the names of everyone in that game.
      const k = standIndex();
      for (const [bot, p] of poses) if (p.alpha > .5 && (bot.stand === k || (bot.me && k === mine))) show.set(bot, bot.me ? 'me' : 'seat');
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
    setStands,
    go,
    get stand() { return standIndex(); },
    // Where the stands' big screens are ([{ index, mine, rect }], CSS px) and which stand the camera
    // is at, whenever they change.
    onScreens(fn) { onScreens = fn; reported = -1; request(); },
    onStand(fn) { onStand = fn; reported = -1; },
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
