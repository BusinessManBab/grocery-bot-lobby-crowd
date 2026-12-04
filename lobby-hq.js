// The game screens inside the HQ once the round has started: one per game, with its map, a link to
// watch it and its id. They are big (about SHOWN across) and scroll side to side with the arrows either
// side, a touchpad or scroll wheel, a swipe or the arrow keys, snapping one to the middle; the outer
// ones turn in a little, like a curved wall. Your game starts in the middle, and `onMove` reports
// where it is so your bot can keep looking at it.

export const SHOWN = 3.5, GAP = 16;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Screen size for a wall `width` x `height` px: SHOWN across (never narrower than 160 px, so a phone
// shows one or two), at most as tall as the wall, a little wider than tall.
export function cardSize(width, height) {
  const w = clamp((width - GAP * (SHOWN - 1)) / SHOWN, 160, 420);
  return { w, h: Math.min(height - 8, w * .8) };
}
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

export function createHqScreens(scene, { reduced = false, onMove = () => {} } = {}) {
  const wrap = el('div', 'lobby-hq');
  wrap.hidden = true;
  const strip = el('div', 'lobby-hq-strip');
  strip.setAttribute('role', 'region');
  strip.setAttribute('aria-label', 'Games in this round');
  strip.tabIndex = 0;
  const prev = el('button', 'lobby-hq-arrow is-prev', '‹');
  const next = el('button', 'lobby-hq-arrow is-next', '›');
  prev.type = next.type = 'button';
  prev.setAttribute('aria-label', 'Previous game');
  next.setAttribute('aria-label', 'Next game');
  wrap.append(strip, prev, next);
  scene.append(wrap);

  const cards = new Map(); // code -> { node, map, action, id }
  let mine = null, centred = false, frame = 0;

  function card(game) {
    let c = cards.get(game.code);
    if (!c) {
      const node = el('article', 'lobby-hq-screen');
      const badge = el('span', 'lobby-hq-badge', 'Your game');
      const map = el('h3', 'lobby-hq-map');
      const action = el('a', 'lobby-hq-watch');
      const id = el('small', 'lobby-hq-id');
      node.append(badge, map, action, id);
      c = { node, badge, map, action, id };
      cards.set(game.code, c);
    }
    const isMine = game.code === mine;
    c.node.classList.toggle('is-mine', isMine);
    c.badge.hidden = !isMine;
    const name = game.map || `Lobby ${game.code}`;
    if (c.map.textContent !== name) c.map.textContent = name;
    const watch = game.status === 'finished' ? 'Watch replay' : ['queued'].includes(game.status) ? 'Starting soon'
      : game.status === 'cancelled' ? 'No contest' : 'Watch game';
    if (c.action.textContent !== watch) c.action.textContent = watch;
    const live = !['queued', 'cancelled'].includes(game.status);
    if (live) c.action.setAttribute('href', game.href); else c.action.removeAttribute('href');
    c.action.classList.toggle('is-off', !live);
    c.action.setAttribute('aria-label', `${watch}: ${name}, game ${game.code}`);
    const idText = `Game ${game.code}`;
    if (c.id.textContent !== idText) c.id.textContent = idText;
    return c;
  }

  // Games: [{ code, map, status, href }]; `yours` is the code of your game (or null).
  function set(games, yours) {
    mine = yours;
    const keep = new Set(games.map(game => game.code));
    for (const [code, c] of cards) if (!keep.has(code)) { c.node.remove(); cards.delete(code); }
    games.forEach((game, i) => {
      const { node } = card(game);
      if (strip.children[i] !== node) strip.insertBefore(node, strip.children[i] || null);
    });
    if (!centred && wrap.isConnected && !wrap.hidden) centre(false);
    schedule();
  }

  // Scroll so a game (yours by default) is in the middle.
  function centre(animate = true, code = mine) {
    const c = cards.get(code) || cards.values().next().value;
    if (!c) return;
    centred = true;
    const left = c.node.offsetLeft + c.node.offsetWidth / 2 - strip.clientWidth / 2;
    strip.scrollTo({ left, behavior: animate && !reduced ? 'smooth' : 'auto' });
    schedule();
  }

  // Screens off to the side tilt away and dim; report where your game's screen is.
  function layout() {
    frame = 0;
    const box = strip.getBoundingClientRect(), mid = box.left + box.width / 2;
    let yours = null;
    for (const [code, c] of cards) {
      const r = c.node.getBoundingClientRect();
      const d = (r.left + r.width / 2 - mid) / Math.max(1, r.width);
      if (!reduced) {
        c.node.style.transform = `perspective(1400px) rotateY(${clamp(-d * 9, -18, 18).toFixed(1)}deg) scale(${(1 - Math.min(Math.abs(d), 3) * .03).toFixed(3)})`;
        c.node.style.opacity = (1 - Math.min(Math.abs(d), 4) * .1).toFixed(3);
      }
      if (code === mine) yours = r.left + r.width / 2 - scene.getBoundingClientRect().left;
    }
    prev.disabled = strip.scrollLeft <= 1;
    next.disabled = strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 1;
    onMove(yours);
  }
  const schedule = () => { frame ||= requestAnimationFrame(layout); };

  strip.addEventListener('scroll', schedule, { passive: true });
  // A mouse wheel scrolls the screens sideways while there is somewhere to go.
  strip.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const room = e.deltaY > 0 ? strip.scrollWidth - strip.clientWidth - strip.scrollLeft : strip.scrollLeft;
    if (room <= 1) return;
    e.preventDefault();
    strip.scrollBy({ left: e.deltaY, behavior: 'auto' });
  }, { passive: false });
  // One game per click.
  const step = dir => {
    const first = cards.values().next().value;
    strip.scrollBy({ left: dir * (first ? first.node.offsetWidth + GAP : strip.clientWidth * .6), behavior: reduced ? 'auto' : 'smooth' });
  };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));

  return {
    el: wrap,
    set,
    centre,
    // Put the screens on the screen wall ({ top, bottom, left, width } in scene px), sized so about
    // SHOWN of them fit across.
    place({ top, bottom, left, width }) {
      const height = Math.max(120, bottom - top), card = cardSize(width, height);
      Object.assign(wrap.style, { top: `${Math.max(0, top).toFixed(1)}px`, height: `${height.toFixed(1)}px`, left: `${left.toFixed(1)}px`, width: `${width.toFixed(1)}px` });
      wrap.style.setProperty('--card-w', `${card.w.toFixed(1)}px`);
      wrap.style.setProperty('--card-h', `${card.h.toFixed(1)}px`);
      wrap.style.setProperty('--pad', `${((width - card.w) / 2).toFixed(1)}px`);
      schedule();
    },
    show(on) {
      if (wrap.hidden === !on) return;
      wrap.hidden = !on;
      if (on) { centred = false; requestAnimationFrame(() => centre(false)); } else onMove(null);
    },
    refresh: schedule,
  };
}
