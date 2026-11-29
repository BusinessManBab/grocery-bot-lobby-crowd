import { cleanLook } from './looks.js';
import { createGarageBot } from './garage-bot.js';
import META from './hero-meta.js';
import { MAX_SHOWN, lineupSpots, platformPoint } from './lobby-lineup.js';
import { crowdLayout } from './lobby-crowd.js';
import { createCrowdView } from './lobby-crowd-view.js';

const ASSETS = 'static/hero/';
const STYLE_KEYS = ['left', 'top', 'width', 'zIndex'];
const sprite = (layer, colour) => (layer === 'body' ? `${ASSETS}bot-body-${colour}.webp` : `${ASSETS}bot-${layer}.webp`);

// Up to MAX_SHOWN checked-in bots stand in a lineup of live garage bots. Past that the whole
// waiting room is drawn as one huddled crowd on a canvas, however many bots check in.
export function createLobbyStage(section) {
  const scene = section.querySelector('[data-lobby-scene]');
  const plate = scene?.querySelector('img');
  const lineup = section.querySelector('#match-roster');
  const copy = section.querySelector('.lobby-copy');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phoneQuery = window.matchMedia('(max-width: 720px)');
  const bots = new Set();
  const placed = new Set();
  const lazy = new Set();
  const B = META.bot, L = META.lobby;
  const more = scene ? Object.assign(document.createElement('p'), { className: 'lobby-more', hidden: true }) : null;
  if (more) scene.append(more);
  const crowd = scene && L ? createCrowdView(scene, { meta: META, sprite, reduced }) : null;
  let crowded = false;
  let crowdCount = -1;
  let crowdBounds = '';
  let crowdSpots = [];

  function release(li) {
    for (const key of STYLE_KEYS) li.style[key] = '';
    li.style.removeProperty('--label-w');
    li.classList.remove('is-back', 'is-extra');
    placed.delete(li);
  }

  const label = li => ({ name: li.querySelector('strong')?.textContent || '', owner: li.querySelector('small')?.textContent || '' });

  // Free plate space for the crowd in hero-meta px: right of the copy on desktop, the phone crop on phones.
  function freeSpace(box, view, s, dx, dy, phone) {
    const toX = px => view.x + (px - dx) / s, toY = px => view.y + (px - dy) / s;
    const copyRight = !phone && copy ? copy.getBoundingClientRect().right - box.left + 24 : 0;
    const left = Math.max(toX(Math.max(16, copyRight)), view.x + 20);
    const right = Math.min(toX(box.width - 16), view.x + view.w - 20);
    const top = Math.max(toY(phone ? 12 : 64), 120);
    return { left: Math.min(left, right - 600), right, top };
  }

  function layout() {
    if (!scene || !L) return;
    const items = [...lineup.children].filter(li => !li.classList.contains('match-roster-more'));
    for (const li of placed) if (li.parentNode !== lineup) release(li);
    crowded = items.length > MAX_SHOWN;
    lineup.classList.toggle('is-crowd', crowded);
    const extra = (crowded ? 0 : Math.max(0, items.length - MAX_SHOWN)) + Number(lineup.dataset.more || 0);
    more.hidden = !extra;
    more.textContent = extra ? `+${extra} more checked in` : '';
    syncBots();
    const box = scene.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const phone = phoneQuery.matches;
    const view = phone ? L.phone : { x: 0, y: 0, w: META.size[0], h: META.size[1] };
    const s = Math.max(box.width / view.w, box.height / view.h);
    const fx = phone ? .5 : .62, fy = phone ? .6 : .5;
    const dx = (box.width - view.w * s) * fx, dy = (box.height - view.h * s) * fy;
    plate.style.objectPosition = `${fx * 100}% ${fy * 100}%`;
    crowd.show(crowded);
    if (crowded) {
      for (const li of items) if (placed.has(li)) release(li);
      crowd.setView({ s, dx, dy, vx: view.x, vy: view.y, width: box.width, height: box.height, dpr: Math.min(2, window.devicePixelRatio || 1) });
      const bounds = freeSpace(box, view, s, dx, dy, phone);
      const signature = `${Math.round(bounds.left)}/${Math.round(bounds.right)}/${Math.round(bounds.top)}`;
      const entries = items.map(li => {
        const bot = li.querySelector('.gbot-slot');
        return { key: li, look: bot?.look || cleanLook(null), me: li.classList.contains('is-me'), label: () => label(li) };
      });
      // Same people, same space: only looks may have changed, so skip re-solving the heap.
      const animate = items.length !== crowdCount && signature === crowdBounds;
      if (items.length !== crowdCount || signature !== crowdBounds) crowdSpots = crowdLayout(items.length, META, bounds).spots;
      crowd.update(entries, crowdSpots, { animate });
      crowdCount = items.length;
      crowdBounds = signature;
      return;
    }
    crowdCount = -1;
    const cw = B.crop[2] - B.crop[0];
    const { spots, rowGap, size } = lineupSpots(items.length, L.slots);
    // Screen pixels between two neighbours in the same row, used to cap name tags.
    const a = platformPoint(L.slots, 0, 1), b = platformPoint(L.slots, rowGap, 1);
    const labelW = Math.max(56, Math.hypot(b.x - a.x, b.y - a.y) * s - 8);
    items.forEach((li, i) => {
      const spot = spots[i];
      li.classList.toggle('is-extra', !spot);
      if (!spot) return;
      placed.add(li);
      const p = platformPoint(L.slots, spot.x, spot.depth);
      const k = s * p.scale * size;
      li.classList.toggle('is-back', spot.back);
      li.style.setProperty('--label-w', `${Math.round(labelW)}px`);
      Object.assign(li.style, {
        left: `${dx + (p.x - view.x) * s - (B.base[0] - B.crop[0]) * k}px`,
        top: `${dy + (p.y - view.y) * s - (B.base[1] - B.crop[1]) * k}px`,
        width: `${cw * k}px`,
        zIndex: spot.back ? 2 : 3,
      });
    });
  }

  // A lazy bot only builds its animated garage bot where one is drawn: in the lineup, or in a
  // lobby card. In the crowd the canvas draws it instead.
  let pending = 0;
  function syncBots() {
    pending = 0;
    for (const slot of lazy) {
      const li = slot.parentNode;
      const want = slot.isConnected && !(crowded && li?.parentNode === lineup);
      if (want) slot.mount(); else slot.unmount();
    }
  }
  const scheduleSync = () => { pending ||= requestAnimationFrame(syncBots); };

  if (scene) {
    new ResizeObserver(layout).observe(scene);
    phoneQuery.addEventListener('change', layout);
    plate?.addEventListener('load', layout);
    new MutationObserver(layout).observe(lineup, { childList: true });
    window.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      for (const bot of bots) bot.lookAt(e.clientX, e.clientY);
      crowd?.lookAt(e.clientX, e.clientY);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { for (const bot of bots) bot.release(); crowd?.release(); });
  }

  function garageBot(look, name) {
    const bot = createGarageBot(null, { meta: B, sprite, colour: look.color, eyes: look.eyes, reduced, label: `Poke ${look.name || name}` });
    bots.add(bot);
    // The roster item already carries the bot's name; keep the poke target out of the tab order and the reading flow.
    bot.el.tabIndex = -1;
    bot.el.setAttribute('aria-hidden', 'true');
    return bot;
  }

  function makeBot(raw, name = 'bot') {
    let look = cleanLook(raw);
    let shown = `${look.color}/${look.eyes}`;
    if (!scene) {
      // No stage (the leaderboard): a plain garage bot, as before.
      const bot = garageBot(look, name);
      const node = bot.el;
      node.setLook = next => {
        const l = cleanLook(next), key = `${l.color}/${l.eyes}`;
        if (key === shown) return;
        shown = key;
        bot.setLook({ colour: l.color, eyes: l.eyes });
      };
      node.destroy = () => { bots.delete(bot); bot.destroy(); };
      node.setMood = (mood, hold) => bot.setMood(mood, hold);
      return node;
    }
    const slot = document.createElement('span');
    slot.className = 'gbot-slot';
    slot.setAttribute('aria-hidden', 'true');
    let bot = null;
    slot.look = look;
    slot.mount = () => {
      if (bot) return;
      bot = garageBot(look, name);
      slot.append(bot.el);
    };
    slot.unmount = () => {
      if (!bot) return;
      bots.delete(bot);
      bot.destroy();
      bot = null;
    };
    slot.setLook = next => {
      const l = cleanLook(next), key = `${l.color}/${l.eyes}`;
      if (key === shown) return;
      shown = key;
      look = slot.look = l;
      bot?.setLook({ colour: l.color, eyes: l.eyes });
      if (crowded && slot.parentNode?.parentNode === lineup) layout();
    };
    slot.setMood = (mood, hold) => bot?.setMood(mood, hold);
    slot.destroy = () => { slot.unmount(); lazy.delete(slot); };
    lazy.add(slot);
    scheduleSync();
    return slot;
  }

  return { makeBot, layout };
}
