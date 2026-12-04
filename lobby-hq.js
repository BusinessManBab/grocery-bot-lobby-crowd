// The game screens inside the HQ once the round has started: one per game, with its map, a link to
// watch it and its id. They are big (about SHOWN across) and go round in a loop: the arrows either
// side, a touchpad or scroll wheel, a swipe or the arrow keys move one game at a time, and past the
// last game comes the first again, round to your game. Screens away from the middle step back a
// little (smaller, dimmer; nothing tilts). Your game starts in the middle, and `onMove` reports where
// it is so your bot can keep looking at it.

export const SHOWN = 3, GAP = 20;
// A touchpad or wheel moves one game per WHEEL_STEP px of scrolling; the rest of that gesture (a
// flick keeps sending scroll events for a while) is let go until it has been quiet for WHEEL_REST ms.
export const WHEEL_STEP = 80, WHEEL_REST = 220, WHEEL_HOLD = 650;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

// Screen size for a wall `width` x `height` px: SHOWN across (never narrower than 160 px, so a phone
// shows one or two), at most as tall as the wall, a little wider than tall.
export function cardSize(width, height) {
  const w = clamp((width - GAP * (SHOWN - 1)) / SHOWN, 160, 420);
  return { w, h: Math.min(height - 8, w * .8) };
}

// Where card i sits, in cards from the middle, when the loop of n is at `pos`. Five or more games
// wrap round (a card leaves one side out of sight and comes back on the other); fewer stand in a row
// and the loop runs back along it.
export function offset(i, pos, n) {
  if (n < 5) return i - pos;
  let d = (i - pos) % n;
  if (d > n / 2) d -= n;
  if (d <= -n / 2) d += n;
  return d + 0; // never -0
}

// The wheel: how many games a stream of wheel events moves, given their deltas and times (ms).
export function wheelSteps(events) {
  let acc = 0, stepAt = -1e9, quietUntil = -1e9, steps = 0;
  for (const { delta, t } of events) {
    if (t < quietUntil && t - stepAt < WHEEL_HOLD) { quietUntil = t + WHEEL_REST; continue; }
    acc += delta;
    if (Math.abs(acc) >= WHEEL_STEP) { steps += Math.sign(acc); acc = 0; stepAt = t; quietUntil = t + WHEEL_REST; }
  }
  return steps;
}

export function createHqScreens(scene, { reduced = false, onMove = () => {}, art = () => null } = {}) {
  const wrap = el('div', 'lobby-hq');
  wrap.hidden = true;
  const track = el('div', 'lobby-hq-track');
  track.setAttribute('role', 'region');
  track.setAttribute('aria-roledescription', 'carousel');
  track.setAttribute('aria-label', 'Games in this round');
  track.tabIndex = 0;
  const prev = el('button', 'lobby-hq-arrow is-prev', '‹');
  const next = el('button', 'lobby-hq-arrow is-next', '›');
  prev.type = next.type = 'button';
  prev.setAttribute('aria-label', 'Previous game');
  next.setAttribute('aria-label', 'Next game');
  wrap.append(track, prev, next);
  scene.append(wrap);

  let cards = []; // [{ code, node, badge, map, action, id }] in round order
  let mine = null, pos = 0, target = 0, placed = false;
  let width = 0, card = { w: 260, h: 200 }, left = 0;
  let raf = 0, last = 0;
  const stepPx = () => card.w + GAP;

  function make(code) {
    const node = el('article', 'lobby-hq-screen');
    const info = el('div', 'lobby-hq-info');
    const badge = el('span', 'lobby-hq-badge', 'Your game');
    const map = el('h3', 'lobby-hq-map');
    const action = el('a', 'lobby-hq-watch');
    const id = el('small', 'lobby-hq-id');
    info.append(map, id);
    node.append(badge, info, action);
    return { code, node, badge, map, action, id };
  }
  function fill(c, game) {
    const isMine = game.code === mine;
    c.node.classList.toggle('is-mine', isMine);
    c.badge.hidden = !isMine;
    const name = game.map || `Lobby ${game.code}`;
    // The town's own art fills the screen (the launch page's pictures).
    const url = game.map ? art(game.map) : null;
    c.node.style.setProperty('--art', url ? `url("${url}")` : 'none');
    if (c.map.textContent !== name) c.map.textContent = name;
    const watch = game.status === 'finished' ? 'Watch replay' : game.status === 'queued' ? 'Starting soon'
      : game.status === 'cancelled' ? 'No contest' : 'Watch game';
    if (c.action.textContent !== watch) c.action.textContent = watch;
    const live = !['queued', 'cancelled'].includes(game.status);
    if (live) c.action.setAttribute('href', game.href); else c.action.removeAttribute('href');
    c.action.classList.toggle('is-off', !live);
    c.action.setAttribute('aria-label', `${watch}: ${name}, game ${game.code}`);
    const idText = `Game ${game.code}`;
    if (c.id.textContent !== idText) c.id.textContent = idText;
  }

  // Games: [{ code, map, status, href }]; `yours` is the code of your game (or null).
  function set(games, yours) {
    const was = cards.map(c => c.code).join();
    mine = yours;
    const old = new Map(cards.map(c => [c.code, c]));
    cards = games.map(game => {
      const c = old.get(game.code) || make(game.code);
      old.delete(game.code);
      fill(c, game);
      return c;
    });
    for (const c of old.values()) c.node.remove();
    for (const c of cards) if (c.node.parentNode !== track) track.append(c.node);
    // Start on your game (again when the round's games change).
    if (!placed || was !== cards.map(c => c.code).join()) home(false);
    placed = true;
    layout();
  }

  // Back to your game (the first if you have none), the short way round.
  function home(animate = true) {
    const i = Math.max(0, cards.findIndex(c => c.code === mine));
    go(i, animate);
  }
  function go(i, animate = true) {
    const n = cards.length;
    if (!n) return;
    target = n < 5 ? i : target + offset(i, target, n);
    if (!animate || reduced) pos = target;
    run();
  }
  function step(dir) {
    const n = cards.length;
    if (n < 2) return;
    // Fewer than five: past the end the row runs back to the start (and the other way).
    if (n < 5) target = (((Math.round(target) + dir) % n) + n) % n;
    else target = Math.round(target) + dir;
    if (reduced) pos = target;
    run();
  }

  function layout() {
    const n = cards.length, mid = width / 2;
    let yours = null;
    cards.forEach((c, i) => {
      const d = offset(i, pos, n), a = Math.abs(d);
      const seen = a <= SHOWN / 2 + .6;
      c.node.style.visibility = seen ? '' : 'hidden';
      c.node.style.zIndex = String(10 - Math.round(a));
      const x = mid + d * stepPx() - card.w / 2;
      const scale = 1 - Math.min(a, 3) * .04;
      c.node.style.transform = `translate3d(${x.toFixed(1)}px, -50%, 0) scale(${scale.toFixed(3)})`;
      c.node.style.opacity = (1 - Math.min(a, 4) * .14).toFixed(3);
      if (c.code === mine) yours = left + mid + d * stepPx();
    });
    prev.disabled = next.disabled = n < 2;
    onMove(yours);
  }
  function frame(stamp) {
    raf = 0;
    const dt = last ? Math.min(.05, (stamp - last) / 1000) : 1 / 60;
    last = stamp;
    pos += (target - pos) * (1 - Math.exp(-dt * 11));
    if (Math.abs(target - pos) < .002) pos = target;
    layout();
    if (pos !== target) run(); else last = 0;
  }
  function run() { raf ||= requestAnimationFrame(frame); }

  // Touchpad and wheel: one game per gesture (wheelSteps above, live).
  let acc = 0, stepAt = -1e9, quietUntil = -1e9;
  track.addEventListener('wheel', e => {
    if (cards.length < 2) return;
    e.preventDefault();
    const t = performance.now();
    const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const delta = raw * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
    if (t < quietUntil && t - stepAt < WHEEL_HOLD) { quietUntil = t + WHEEL_REST; return; }
    acc += delta;
    if (Math.abs(acc) >= WHEEL_STEP) { step(Math.sign(acc)); acc = 0; stepAt = t; quietUntil = t + WHEEL_REST; }
  }, { passive: false });

  // Swipe or drag: the screens follow the finger, then settle on the nearest game.
  let drag = null, dragged = false;
  track.addEventListener('pointerdown', e => {
    if (e.button !== 0 || cards.length < 2) return;
    drag = { x: e.clientX, pos, id: e.pointerId };
    dragged = false;
  });
  track.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!dragged && Math.abs(dx) < 8) return;
    if (!dragged) { dragged = true; track.setPointerCapture?.(e.pointerId); }
    pos = target = drag.pos - dx / stepPx();
    if (cards.length < 5) pos = target = clamp(pos, -.4, cards.length - .6);
    layout();
  });
  const release = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const moved = pos - drag.pos, n = cards.length, from = Math.round(drag.pos);
    drag = null;
    if (!dragged) return;
    // The game you started on, moved by as many games as you dragged (at least one).
    const by = Math.abs(moved) < .15 ? 0 : Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved)));
    target = from + by;
    if (n < 5) target = ((target % n) + n) % n;
    run();
  };
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);
  // A drag is not a click on the screen under it.
  track.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'Home') { e.preventDefault(); home(); }
  });
  // Tabbing to a screen's link brings that screen to the middle.
  track.addEventListener('focusin', e => {
    const i = cards.findIndex(c => c.node.contains(e.target));
    if (i >= 0) go(i);
  });
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));

  return {
    el: wrap,
    set,
    home,
    get index() { return cards.length ? ((Math.round(target) % cards.length) + cards.length) % cards.length : -1; },
    // Put the screens on the screen wall ({ top, bottom, left, width } in scene px), sized so about
    // SHOWN of them fit across.
    place(box) {
      const height = Math.max(120, box.bottom - box.top);
      width = box.width;
      left = box.left;
      card = cardSize(width, height);
      Object.assign(wrap.style, { top: `${Math.max(0, box.top).toFixed(1)}px`, height: `${height.toFixed(1)}px`, left: `${left.toFixed(1)}px`, width: `${width.toFixed(1)}px` });
      wrap.style.setProperty('--card-w', `${card.w.toFixed(1)}px`);
      wrap.style.setProperty('--card-h', `${card.h.toFixed(1)}px`);
      layout();
    },
    show(on) {
      if (wrap.hidden === !on) return;
      wrap.hidden = !on;
      if (on) { home(false); layout(); } else onMove(null);
    },
  };
}
