import { COLORS } from './looks.js';

// Draws a crowded lobby (lobby-crowd.js parade spots) on one canvas: one baked sprite per colour and one
// small face sprite per expression, a single throttled animation loop that sleeps off screen, and
// DOM name tags only for your bot and the one under the pointer. Hundreds of bots stay cheap.

const INK = '#171412';
const EYE = { w: 4.7, h: 7 };
const FPS = 30;
const TWEEN = 0.7;
const HOP = 0.55;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => 1 - (1 - t) ** 3;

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
  const centres = B.eyes.map(e => [e.c[0] - crop[0], e.c[1] - crop[1]]);
  const eyeH = Math.hypot(B.eyes[0].top[0] - B.eyes[0].bottom[0], B.eyes[0].top[1] - B.eyes[0].bottom[1]);
  const u = eyeH / EYE.h * .88;
  const mid = [(centres[0][0] + centres[1][0]) / 2, (centres[0][1] + centres[1][1]) / 2];
  const halfGap = Math.hypot(centres[1][0] - centres[0][0], centres[1][1] - centres[0][1]) / 2 / u;
  const face = { x: mid[0] - 10 * u, y: mid[1] - 6 * u, w: 20 * u, h: 12 * u };
  const shadowBox = [B.shadow[0] - B.base[0], B.shadow[1] - B.base[1], B.shadow[2] - B.shadow[0], B.shadow[3] - B.shadow[1]];

  const canvas = document.createElement('canvas');
  canvas.className = 'lobby-crowd';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.hidden = true;
  const tagLayer = document.createElement('div');
  tagLayer.className = 'lobby-crowd-tags';
  tagLayer.setAttribute('aria-hidden', 'true');
  tagLayer.hidden = true;
  scene.append(canvas, tagLayer);
  const ctx = canvas.getContext('2d');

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

  let view = null; // { s, dx, dy, vx, vy, width, height, dpr }
  let bots = [];
  let order = [];
  const byKey = new Map();
  let pointer = null, gaze = null;
  let hovered = null, pinned = null, pinnedUntil = 0;
  let raf = 0, lastDraw = 0, visible = true, dead = false;
  let interval = 1000 / FPS;
  let hopClock = 0;
  const t0 = performance.now();

  const toCss = (x, y) => [view.dx + (x - view.vx) * view.s, view.dy + (y - view.vy) * view.s];

  function update(entries, spots, { animate = true } = {}) {
    animate = animate && !reduced;
    const now = (performance.now() - t0) / 1000;
    const keep = new Set(entries.map(e => e.key));
    for (const [key, bot] of byKey) if (!keep.has(key)) { bot.tag?.remove(); byKey.delete(key); }
    bots = entries.map((entry, i) => {
      const spot = spots[i];
      let bot = byKey.get(entry.key);
      if (!bot) {
        const phase = Math.random() * Math.PI * 2;
        bot = { key: entry.key, phase, blinkAt: now + 1 + Math.random() * 4, blinkT: -1, hopT: -1, state: 'open', stateUntil: 0 };
        bot.from = animate && view ? { ...spot, y: spot.y - 260 * spot.k, tilt: spot.tilt + (Math.random() - .5) * 30 } : { ...spot };
        bot.t = animate && view ? now - Math.random() * .25 : -TWEEN;
        byKey.set(entry.key, bot);
      } else if (bot.to && (bot.to.x !== spot.x || bot.to.y !== spot.y || bot.to.k !== spot.k)) {
        bot.from = animate ? current(bot, now) : { ...spot };
        bot.t = animate ? now : -TWEEN;
      }
      bot.to = spot;
      bot.entry = entry;
      return bot;
    });
    order = [...bots].sort((a, b) => b.to.depth - a.to.depth);
    const k = Math.max(0, ...spots.map(s => s.k));
    // Bots further down the parade fade into the dark behind the podium.
    for (const bot of bots) bot.fade = k ? clamp(.3 + .7 * (bot.to.k / k) ** .8, .3, 1) : 1;
    setRes(k);
    request();
  }

  function setRes(maxK) {
    if (!view) return;
    const want = clamp(Math.ceil(maxK * 1.15 * view.s * view.dpr * 8) / 8, .125, 2);
    if (want > res || want < res / 2) {
      res = want;
      bodies.clear();
      faces.clear();
    }
  }

  function setView(next) {
    view = next;
    const w = Math.max(1, Math.round(next.width * next.dpr)), h = Math.max(1, Math.round(next.height * next.dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    setRes(Math.max(0, ...bots.map(b => b.to.k)));
    request();
  }

  function current(bot, now) {
    const p = clamp((now - bot.t) / TWEEN, 0, 1), e = ease(p);
    const f = bot.from, t = bot.to;
    return { x: lerp(f.x, t.x, e), y: lerp(f.y, t.y, e), k: lerp(f.k, t.k, e), tilt: lerp(f.tilt, t.tilt, e), depth: t.depth, grounded: t.grounded, p };
  }

  // Bot pose this frame, in CSS px: position, scale per crop px, squash, tilt, hop height.
  function pose(bot, now) {
    const c = current(bot, now);
    const [x, y] = toCss(c.x, c.y);
    const K = c.k * view.s;
    let lift = c.p < 1 ? Math.sin(c.p * Math.PI) * Math.min(60, 26 + Math.hypot(bot.to.x - bot.from.x, bot.to.y - bot.from.y) * .2) * K : 0;
    let sy = 1, tilt = c.tilt;
    if (!reduced) {
      sy += .018 * Math.sin(now * Math.PI * 2 / 3.4 + bot.phase);
      tilt += 1.6 * Math.sin(now * 1.1 + bot.phase * 2);
      if (bot.hopT >= 0) {
        const h = (now - bot.hopT) / HOP;
        if (h >= 1) bot.hopT = -1;
        else {
          lift += Math.sin(h * Math.PI) * .45 * (base[1] - headY) * K * (bot.hopPower || 1);
          sy *= h < .12 ? 1 - .12 * Math.sin(h / .12 * Math.PI) : h > .86 ? 1 - .1 * Math.sin((h - .86) / .14 * Math.PI) : 1.04;
        }
      }
    }
    return { x, y, K, sy, sx: 1 / Math.sqrt(Math.max(.6, sy)), tilt, lift, grounded: c.grounded && c.p >= 1 };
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
    if (reduced || bot.hopT >= 0) return;
    bot.hopT = now;
    bot.hopPower = power;
  }

  function draw(stamp) {
    raf = 0;
    if (dead || !view) return;
    const now = (stamp - t0) / 1000;
    if (!reduced && stamp - lastDraw < interval - 2) { request(); return; }
    const dt = lastDraw ? Math.min(.1, (stamp - lastDraw) / 1000) : 0;
    lastDraw = stamp;
    const started = performance.now();
    // A few random hops keep the parade alive: about one a second for 10 bots, four for a big crowd.
    if (!reduced && bots.length) {
      hopClock += dt * Math.min(4, .1 * bots.length) * 2 * Math.random();
      while (hopClock >= 1) { hopClock -= 1; hop(bots[Math.floor(Math.random() * bots.length)], now, .6 + Math.random() * .5); }
    }
    if (pointer) {
      gaze = gaze ? [lerp(gaze[0], pointer[0], .25), lerp(gaze[1], pointer[1], .25)] : [...pointer];
    } else gaze = null;
    const d = view.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const shadow = image(sprite('shadow'));
    const poses = new Map();
    for (const bot of order) poses.set(bot, pose(bot, now));
    if (shadow) {
      ctx.globalAlpha = .55;
      for (const bot of order) {
        const p = poses.get(bot);
        if (!p.grounded) continue;
        const air = Math.min(1, p.lift / Math.max(1, (base[1] - headY) * p.K * .3));
        ctx.globalAlpha = .55 * (1 - air * .6) * bot.fade;
        ctx.setTransform(p.K * d, 0, 0, p.K * d, p.x * d, p.y * d);
        ctx.drawImage(shadow, shadowBox[0], shadowBox[1], shadowBox[2], shadowBox[3]);
      }
      ctx.globalAlpha = 1;
    }
    let busy = false;
    for (const bot of order) {
      const look = bot.entry.look;
      const sheet = body(look.color);
      if (!sheet) { busy = true; continue; }
      const p = poses.get(bot);
      ctx.globalAlpha = bot === hovered || bot === pinned ? 1 : bot.fade;
      const r = p.tilt * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r);
      const a = p.K * p.sx, e = p.K * p.sy;
      ctx.setTransform(cos * a * d, sin * a * d, -sin * e * d, cos * e * d, p.x * d, (p.y - p.lift) * d);
      ctx.drawImage(sheet, -base[0], -base[1], cw, ch);
      const ink = lightColour(look.color);
      const f = faceSprite(look.eyes, ink, state(bot, now));
      let gx, gy;
      if (gaze) {
        const ey = p.y - p.lift - (base[1] - mid[1]) * p.K;
        gx = clamp((gaze[0] - p.x) / 380, -1, 1);
        gy = clamp((gaze[1] - ey) / 300, -1, 1);
      } else if (!reduced) {
        gx = .55 * Math.sin(now * .37 + bot.phase * 5);
        gy = .3 * Math.sin(now * .23 + bot.phase * 3) - .1;
      } else gx = gy = 0;
      ctx.drawImage(f, face.x - base[0] + gx * 1.05 * u, face.y - base[1] + gy * .9 * u, face.w, face.h);
    }
    ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    placeTags(poses);
    // Slow devices get fewer frames rather than a janky page.
    const cost = performance.now() - started;
    interval = cost > 9 ? 1000 / 15 : cost < 4 ? 1000 / FPS : interval;
    if (!reduced || busy) request();
  }

  function request() {
    if (raf || dead || !visible || document.hidden || canvas.hidden) return;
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
    const now = (performance.now() - t0) / 1000;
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
    if (!view) return null;
    const now = (performance.now() - t0) / 1000;
    for (let i = order.length - 1; i >= 0; i--) {
      const bot = order[i], p = pose(bot, now);
      const top = p.y - p.lift - (base[1] - headY) * p.K;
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
      if (bot) hop(bot, (performance.now() - t0) / 1000, .7);
      canvas.classList.toggle('is-hover', Boolean(bot));
      request();
    }
  });
  canvas.addEventListener('pointerleave', () => { hovered = null; canvas.classList.remove('is-hover'); request(); });
  canvas.addEventListener('click', e => {
    const bot = hit(...local(e));
    if (!bot) return;
    const now = (performance.now() - t0) / 1000;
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
    setView,
    show(on) {
      canvas.hidden = tagLayer.hidden = !on;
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
      canvas.remove();
      tagLayer.remove();
    },
  };
}
