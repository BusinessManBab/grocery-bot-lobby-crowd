import { cleanLook } from './looks.js';
import { createGarageBot } from './garage-bot.js';
import META from './hero-meta.js';
import { MAX_SHOWN, lineupSpots, platformPoint } from './lobby-lineup.js?v=6';
import { assignSeats, crowdTargets, deckPoint, droneCamera, honours, onPodium, plateCamera, sizeFor, stadiumLayout } from './lobby-crowd.js?v=6';
import { createCrowdView } from './lobby-crowd-view.js?v=6';

const ASSETS = 'static/hero/';
const STYLE_KEYS = ['left', 'top', 'width', 'zIndex'];
const sprite = (layer, colour) => (layer === 'body' ? `${ASSETS}bot-body-${colour}.webp` : `${ASSETS}bot-${layer}.webp`);

// Up to MAX_SHOWN checked-in bots stand in a lineup of live garage bots on the lobby photo. Past
// that a drone takes off from the photo's camera and shows the whole waiting room in a stadium round
// the podium, drawn on canvases, however many bots check in: the three best-rated bots on a 1-2-3
// podium in the middle, the next best on gold star seats. The lineup hops up into the stands as the
// drone climbs, and back down onto the photo when the crowd thins out to MAX_SHOWN again.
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
  let mode = 'lineup'; // 'lineup', 'crowd', or 'landing' (flying back down to the lineup)
  let landed = false; // the landing has finished: hand back to the lineup on the next layout
  let stadium = null;
  let framed = '';
  let seats = new Map(); // li -> seat, kept while the bot stays in the stands
  const stood = new Map(); // li -> { world, size }: where the lineup last put it, for the take-off

  function release(li) {
    for (const key of STYLE_KEYS) li.style[key] = '';
    li.style.removeProperty('--label-w');
    li.classList.remove('is-back', 'is-extra');
    placed.delete(li);
  }

  const label = li => ({ name: li.querySelector('strong')?.textContent || '', owner: li.querySelector('small')?.textContent || '' });
  // match-lobby.js puts each bot's rating on its roster item (empty while it has none).
  const rating = li => (li.dataset.rating === '' || li.dataset.rating == null ? null : Number(li.dataset.rating));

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
    const was = mode;
    if (items.length > MAX_SHOWN) mode = 'crowd';
    else if (mode === 'crowd') mode = crowd ? 'landing' : 'lineup';
    else if (mode === 'landing' && landed) mode = 'lineup';
    landed = false;
    lineup.classList.toggle('is-crowd', mode !== 'lineup');
    const extra = (mode !== 'lineup' ? 0 : Math.max(0, items.length - MAX_SHOWN)) + Number(lineup.dataset.more || 0);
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
    const photo = () => plateCamera({ s, dx, dy, vx: view.x, vy: view.y });
    // Where each lineup spot stands on the podium deck, and how big its bot is there.
    const { spots, rowGap, size } = lineupSpots(items.length, L.slots);
    const standing = i => {
      const p = platformPoint(L.slots, spots[i].x, spots[i].depth), world = deckPoint([p.x, p.y]);
      return { p, world, size: sizeFor(world, p.scale * size, META) };
    };
    if (mode !== 'lineup') crowd.show(true);
    scene.classList.toggle('is-drone', mode === 'crowd');
    if (mode === 'crowd') {
      for (const li of items) if (placed.has(li)) release(li);
      crowd.setSize({ width: box.width, height: box.height, dpr: Math.min(2, window.devicePixelRatio || 1) });
      const ranks = honours(items.map(rating));
      const seated = items.filter((li, i) => !onPodium(ranks[i]));
      seats = assignSeats(seats, seated);
      const used = Math.max(0, ...seats.values()) + 1;
      const tiers = stadium?.tiers.length;
      const grown = !stadium || stadium.n !== seated.length || stadium.used !== Math.max(seated.length, used);
      if (grown) stadium = stadiumLayout(seated.length, used);
      const region = droneRegion(box, phone);
      const signature = `${stadium.tiers.length}/${stadium.span.toFixed(3)}/${box.width}x${box.height}/${Math.round(region.left)}`;
      if (was !== 'crowd') {
        // Take off from exactly where the lobby photo was shot (or, if it was landing, from where it is).
        crowd.fly(was === 'lineup' ? photo() : null, droneCamera(stadium, region, META), 2.6, { entering: true });
      } else if (signature !== framed) {
        // More tiers: the drone backs off a little further. A resize just reframes.
        const moved = grown && (stadium.tiers.length !== tiers || stadium.tiers.length === 1);
        crowd.fly(null, droneCamera(stadium, region, META), moved ? 1.2 : 0);
      }
      framed = signature;
      const targets = crowdTargets(stadium, ranks, items.map(li => seats.get(li) ?? -1));
      const entries = items.map((li, i) => {
        const bot = li.querySelector('.gbot-slot');
        return {
          key: li, look: bot?.look || cleanLook(null), me: li.classList.contains('is-me'), rating: rating(li),
          label: () => label(li), target: targets[i], from: was === 'lineup' ? stood.get(li) : null,
        };
      });
      stood.clear();
      crowd.update(entries, stadium);
      return;
    }
    if (mode === 'landing') {
      // MAX_SHOWN or fewer again: the drone flies back down to the photo and every bot hops back to
      // its spot in the lineup; then the live garage bots take over where they land.
      const places = new Map(items.map((li, i) => [li, standing(i)]));
      crowd.land(photo(), places, 2.2, () => {
        if (mode !== 'landing') return;
        landed = true;
        for (const li of items) li.classList.add('is-settled');
        layout();
      });
      return;
    }
    // Straight after a landing the canvas bots stand exactly where the garage bots appear: swap at once.
    crowd?.show(false, { instant: was === 'landing' });
    stadium = null;
    framed = '';
    seats = new Map();
    const cw = B.crop[2] - B.crop[0];
    // Screen pixels between two neighbours in the same row, used to cap name tags.
    const a = platformPoint(L.slots, 0, 1), b = platformPoint(L.slots, rowGap, 1);
    const labelW = Math.max(56, Math.hypot(b.x - a.x, b.y - a.y) * s - 8);
    stood.clear();
    items.forEach((li, i) => {
      const spot = spots[i];
      li.classList.toggle('is-extra', !spot);
      if (!spot) return;
      placed.add(li);
      const { p, world, size: worldSize } = standing(i);
      stood.set(li, { world, size: worldSize });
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
      const want = slot.isConnected && !(mode !== 'lineup' && li?.parentNode === lineup);
      if (want) slot.mount(); else slot.unmount();
    }
  }
  const scheduleSync = () => { pending ||= requestAnimationFrame(syncBots); };

  if (scene) {
    new ResizeObserver(layout).observe(scene);
    phoneQuery.addEventListener('change', layout);
    plate?.addEventListener('load', layout);
    new MutationObserver(layout).observe(lineup, { childList: true });
    new MutationObserver(layout).observe(lineup, { subtree: true, attributes: true, attributeFilter: ['data-rating'] });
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
      if (mode !== 'lineup' && slot.parentNode?.parentNode === lineup) layout();
    };
    slot.setMood = (mood, hold) => bot?.setMood(mood, hold);
    slot.destroy = () => { slot.unmount(); lazy.delete(slot); };
    lazy.add(slot);
    scheduleSync();
    return slot;
  }

  return { makeBot, layout };
}
