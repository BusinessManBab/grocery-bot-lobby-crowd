// The round's stands on the page: arrows at the top to go from stand to stand (round in a loop, back
// to yours), and on each stand's big screen its game: the match at its start (the town's game map,
// lobby-minimap.js), LIVE, the map's name, a link to watch it and its id. lobby-march-view.js says where the screens are (onScreens) and which stand
// the camera is at (onStand); this puts the game on each screen and moves the camera on request.

// A touchpad or wheel moves one stand per WHEEL_STEP px of scrolling; the rest of that gesture (a
// flick keeps sending scroll events for a while) is let go until it has been quiet for WHEEL_REST ms.
export const WHEEL_STEP = 80, WHEEL_REST = 220, WHEEL_HOLD = 650;

// How many stands a stream of wheel events moves, given their deltas and times (ms).
export function wheelSteps(events) {
  let acc = 0, stepAt = -1e9, quietUntil = -1e9, steps = 0;
  for (const { delta, t } of events) {
    if (t < quietUntil && t - stepAt < WHEEL_HOLD) { quietUntil = t + WHEEL_REST; continue; }
    acc += delta;
    if (Math.abs(acc) >= WHEEL_STEP) { steps += Math.sign(acc); acc = 0; stepAt = t; quietUntil = t + WHEEL_REST; }
  }
  return steps;
}

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

export function createStandsUI(scene, { reduced = false, art = () => null, start = () => Promise.resolve(null), go = () => {} } = {}) {
  const nav = el('nav', 'lobby-stands-nav');
  nav.setAttribute('aria-label', 'Games in this round');
  nav.hidden = true;
  const prev = el('button', 'lobby-stands-arrow', '‹'), next = el('button', 'lobby-stands-arrow', '›');
  prev.type = next.type = 'button';
  prev.setAttribute('aria-label', 'Previous game');
  next.setAttribute('aria-label', 'Next game');
  const label = el('div', 'lobby-stands-label');
  const title = el('strong'), sub = el('small');
  label.setAttribute('aria-live', 'polite');
  label.append(title, sub);
  nav.append(prev, label, next);
  const layer = el('div', 'lobby-screens');
  layer.hidden = true;
  scene.append(layer, nav);

  let games = [], mine = null, current = -1;
  const screens = new Map(); // game code -> { node, map, action, id }

  function screenFor(game) {
    let c = screens.get(game.code);
    if (!c) {
      const node = el('article', 'lobby-screen');
      const live = el('span', 'lobby-screen-live', 'Live');
      const info = el('div', 'lobby-screen-info');
      const map = el('h3', 'lobby-screen-map');
      const id = el('small', 'lobby-screen-id');
      const action = el('a', 'lobby-screen-watch');
      info.append(map, id);
      node.append(live, info, action);
      layer.append(node);
      c = { node, live, map, id, action };
      screens.set(game.code, c);
    }
    const name = game.map || `Lobby ${game.code}`;
    if (c.map.textContent !== name) c.map.textContent = name;
    const idText = `Game ${game.code}`;
    if (c.id.textContent !== idText) c.id.textContent = idText;
    const finished = game.status === 'finished', open = game.status !== 'cancelled' && game.status !== 'queued';
    const watch = finished ? 'Watch replay' : open ? 'Watch game' : 'No contest';
    if (c.action.textContent !== watch) c.action.textContent = watch;
    if (open) c.action.setAttribute('href', game.href); else c.action.removeAttribute('href');
    c.action.setAttribute('aria-label', `${watch}: ${name}, game ${game.code}`);
    c.live.hidden = finished || !open;
    c.node.classList.toggle('is-mine', game.code === mine);
    // The match at its start, with the town's picture until that is drawn. PLACEHOLDER: `start` is
    // lobby-minimap.js, a stand-in drawn from static town data, not the real match (see that file).
    if (!c.drawn || c.town !== game.town) {
      c.drawn = true;
      c.town = game.town;
      const url = game.map ? art(game.map) : null;
      c.node.style.setProperty('--art', url ? `url("${url}")` : 'none');
      if (game.town) start(game.town).then(shot => { if (shot && c.town === game.town) { c.node.style.setProperty('--art', `url("${shot}")`); c.node.classList.add('has-start'); } });
    }
    return c;
  }

  function showLabel() {
    const game = games[current];
    if (!game) return;
    const n = games.length, isMine = game.code === mine;
    title.textContent = game.map || `Lobby ${game.code}`;
    sub.textContent = `${isMine ? 'Your game' : `Game ${current + 1} of ${n}`} · ${game.code}`;
    nav.classList.toggle('is-mine', isMine);
    prev.disabled = next.disabled = n < 2;
  }

  // Touchpad and wheel: one stand per gesture (wheelSteps above, live). Swipes and arrow keys too.
  let acc = 0, stepAt = -1e9, quietUntil = -1e9, drag = null;
  const active = () => !nav.hidden && games.length > 1;
  scene.addEventListener('wheel', e => {
    if (!active()) return;
    e.preventDefault();
    const t = performance.now();
    const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const delta = raw * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
    if (t < quietUntil && t - stepAt < WHEEL_HOLD) { quietUntil = t + WHEEL_REST; return; }
    acc += delta;
    if (Math.abs(acc) >= WHEEL_STEP) { go(Math.sign(acc)); acc = 0; stepAt = t; quietUntil = t + WHEEL_REST; }
  }, { passive: false });
  scene.addEventListener('pointerdown', e => { if (active() && e.pointerType !== 'mouse') drag = { x: e.clientX, id: e.pointerId }; });
  scene.addEventListener('pointerup', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    drag = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  });
  scene.addEventListener('pointercancel', () => { drag = null; });
  const keys = e => {
    if (!active()) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'Home') { e.preventDefault(); go(0, true); }
  };
  nav.addEventListener('keydown', keys);
  layer.addEventListener('keydown', keys);
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));

  return {
    // Games: [{ code, map, status, href }], in stand order; `yours` is the code of your game.
    set(list, yours) {
      games = list;
      mine = yours;
      const keep = new Set(list.map(g => g.code));
      for (const [code, c] of screens) if (!keep.has(code)) { c.node.remove(); screens.delete(code); }
      for (const game of list) screenFor(game);
      showLabel();
    },
    // Where the stands' screens are on screen right now: put each game on its screen.
    place(list) {
      const seen = new Set();
      for (const { index, rect } of list) {
        const game = games[index];
        if (!game) continue;
        const c = screenFor(game);
        seen.add(game.code);
        Object.assign(c.node.style, { left: `${rect.left.toFixed(1)}px`, top: `${rect.top.toFixed(1)}px`, width: `${rect.width.toFixed(1)}px`, height: `${rect.height.toFixed(1)}px` });
        c.node.style.setProperty('--sw', `${rect.width.toFixed(0)}px`);
        c.node.hidden = false;
      }
      for (const [code, c] of screens) if (!seen.has(code)) c.node.hidden = true;
    },
    // The stand the camera is at.
    current(index) {
      current = index;
      showLabel();
    },
    show(on) {
      nav.hidden = layer.hidden = !on;
    },
  };
}
