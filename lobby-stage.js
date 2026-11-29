import { cleanLook } from './looks.js';
import { createGarageBot } from './garage-bot.js';
import META from './hero-meta.js';
import { MAX_SHOWN, lineupSpots, platformPoint } from './lobby-lineup.js';
import { droneCamera, plateCamera, stadiumLayout } from './lobby-crowd.js?v=4';
import { createCrowdView } from './lobby-crowd-view.js?v=4';

const ASSETS = 'static/hero/';
const STYLE_KEYS = ['left', 'top', 'width', 'zIndex'];
const sprite = (layer, colour) => (layer === 'body' ? `${ASSETS}bot-body-${colour}.webp` : `${ASSETS}bot-${layer}.webp`);

// Up to MAX_SHOWN checked-in bots stand in a lineup of live garage bots on the lobby photo. Past
// that a drone takes off from the photo's camera and shows the whole waiting room seated in a
// stadium round the podium, drawn on canvases, however many bots check in.
export function createLobbyStage(section) {
  const scene = section.querySelector('[data-lobby-scene]');
  const plate = scene?.querySelector('img');
  const lineup = section.querySelector('#match-roster');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phoneQuery = window.matchMedia('(max-width: 720px)');
  const bots = new Set();
  const placed = new Set();
  const lazy = new Set();
  const B = META.bot, L = META.lobby;
  const more = scene ? Object.assign(document.createElement('p'), { className: 'lobby-more', hidden: true }) : null;
  if (more) scene.append(more);
  const crowd = scene && L ? createCrowdView(scene, { meta: META, sprite, reduced }) : null;
  const copy = section.querySelector('.lobby-copy');
  let crowded = false;
  let stadium = null;
  let framed = '';

  function release(li) {
    for (const key of STYLE_KEYS) li.style[key] = '';
    li.style.removeProperty('--label-w');
    li.classList.remove('is-back', 'is-extra');
    placed.delete(li);
  }

  const label = li => ({ name: li.querySelector('strong')?.textContent || '', owner: li.querySelector('small')?.textContent || '' });

  // Where the drone frames the stadium (CSS px in the scene): right of the lobby copy on desktop,
  // the whole picture on phones, where the copy sits below it.
  function droneRegion(box, phone) {
    const pad = phone ? 10 : 24;
    const left = phone || !copy ? pad : Math.min(copy.getBoundingClientRect().right - box.left + pad, box.width * 0.55);
    return { left, top: pad, width: Math.max(160, box.width - left - pad), height: Math.max(120, box.height - 2 * pad) };
  }

  function layout() {
    if (!scene || !L) return;
    const items = [...lineup.children].filter(li => !li.classList.contains('match-roster-more'));
    for (const li of placed) if (li.parentNode !== lineup) release(li);
    const wasCrowded = crowded;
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
    scene.classList.toggle('is-drone', crowded);
    if (crowded) {
      for (const li of items) if (placed.has(li)) release(li);
      crowd.setSize({ width: box.width, height: box.height, dpr: Math.min(2, window.devicePixelRatio || 1) });
      const grown = !stadium || stadium.n !== items.length;
      const tiers = stadium?.tiers.length;
      if (grown) stadium = stadiumLayout(items.length);
      const region = droneRegion(box, phone);
      const signature = `${stadium.tiers.length}/${stadium.span.toFixed(3)}/${box.width}x${box.height}/${Math.round(region.left)}`;
      if (!wasCrowded) {
        // Take off from exactly where the lobby photo was shot.
        crowd.fly(plateCamera({ s, dx, dy, vx: view.x, vy: view.y }), droneCamera(stadium, region, META), 2.6, { entering: true });
      } else if (signature !== framed) {
        // More tiers: the drone backs off a little further. A resize just reframes.
        const moved = grown && (stadium.tiers.length !== tiers || stadium.tiers.length === 1);
        crowd.fly(null, droneCamera(stadium, region, META), moved ? 1.2 : 0);
      }
      framed = signature;
      const entries = items.map(li => {
        const bot = li.querySelector('.gbot-slot');
        return { key: li, look: bot?.look || cleanLook(null), me: li.classList.contains('is-me'), label: () => label(li) };
      });
      crowd.update(entries, stadium);
      return;
    }
    stadium = null;
    framed = '';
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
