import { cleanLook } from './looks.js';
import { createGarageBot } from './garage-bot.js';
import META from './hero-meta.js';
import { assignPlaces, honours } from './lobby-march.js?v=17';
import { createMarchView } from './lobby-march-view.js?v=17';
import { createStandsUI } from './lobby-stands.js?v=17';
import { matchStart } from './lobby-minimap.js?v=17';

const ASSETS = 'static/hero/';
// The launch page's picture of a town, by its name (Bodø -> bodo); null for towns without one.
const ART = new Set(['bergen', 'bodo', 'grimstad', 'molde', 'oslo', 'tromso', 'trondheim']);
const townArt = name => {
  const slug = name.toLowerCase().replace(/ø/g, 'o').replace(/å/g, 'a').replace(/æ/g, 'ae').normalize('NFD').replace(/[^a-z]/g, '');
  return ART.has(slug) ? `${ASSETS.replace('hero/', 'launch/')}${slug}.svg` : null;
};
// The towns' game data (game-map.json and friends), for the match-start pictures on the big screens.
// PLACEHOLDER: those pictures (lobby-minimap.js) only stand in for the real match on the screens.
const TOWNS = ASSETS.replace('static/hero/', 'data/towns/');
const sprite = (layer, colour) => (layer === 'body' ? `${ASSETS}bot-body-${colour}.webp` : `${ASSETS}bot-${layer}.webp`);

// The lobby stage (lobby-march.js). While check-in is open your bot stands in front on a road and
// everyone else who checked in marches behind it, the best-rated closest, each newcomer dropped in by
// a portal. When the round starts the others beam off to their games, the bots of your game beam in
// beside you, and you all walk up the road to your stand and take your seats facing a big screen with
// your game on it. Every game of the round has its stand; arrows at the top go from one to the next.
export function createLobbyStage(section) {
  const scene = section.querySelector('[data-lobby-scene]');
  const lineup = section.querySelector('#match-roster');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phoneQuery = window.matchMedia('(max-width: 720px)');
  const bots = new Set();
  const lazy = new Set();
  const B = META.bot;
  const view = scene ? createMarchView(scene, { meta: META, sprite, reduced }) : null;
  const stands = scene ? createStandsUI(scene, { reduced, art: townArt, start: town => matchStart(TOWNS, town), go: (by, home) => view.go(by, home) }) : null;
  if (stands) {
    view.onScreens(list => stands.place(list));
    view.onStand(index => stands.current(index));
  }
  // The scene never stops moving on its own: a button stops and starts it (not needed without motion).
  const pause = scene && !reduced ? Object.assign(document.createElement('button'), { type: 'button', className: 'lobby-motion' }) : null;
  if (pause) {
    const sync = () => {
      pause.setAttribute('aria-pressed', String(view.paused));
      pause.setAttribute('aria-label', view.paused ? 'Play the animation' : 'Pause the animation');
      pause.dataset.state = view.paused ? 'paused' : 'playing';
    };
    pause.addEventListener('click', () => { view.setPaused(!view.paused); sync(); });
    sync();
    scene.append(pause);
  }
  let places = new Map(); // roster item -> place in the march, kept while it stays
  let match = null; // { status, games: [{ code, map, status, href }], mine, me: { look, name } }
  let marched = false; // the waiting room has been on screen (else the round starts with the walk)

  const label = li => ({ name: li.querySelector('strong')?.textContent || '', owner: li.querySelector('small')?.textContent || '' });
  // match-lobby.js puts each bot's rating on its roster item (empty while it has none).
  const rating = li => (li.dataset.rating === '' || li.dataset.rating == null ? null : Number(li.dataset.rating));

  // Where your bot, the march and the stands go (CSS px in the scene): the whole scene. On desktop the
  // lobby copy floats over its left side, so the march stands to the right of it (`focus`, a share
  // of the width); on phones the copy sits below the picture and the march is in the middle.
  function region(box, phone) {
    const pad = phone ? 10 : 24;
    return { left: pad, top: pad, width: Math.max(160, box.width - 2 * pad), height: Math.max(120, box.height - 2 * pad), focus: phone ? .5 : .64 };
  }

  function layout() {
    if (!scene) return;
    syncBots();
    const box = scene.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const r = region(box, phoneQuery.matches);
    view.setSize({ width: box.width, height: box.height, dpr: Math.min(2, window.devicePixelRatio || 1) });
    view.setRegion(r);
    view.show(true);
    const playing = Boolean(match && ['running', 'finished'].includes(match.status) && match.games.length);
    scene.classList.toggle('is-hq', playing);
    // At the stands the lobby copy steps aside: the stands and their screens have the picture.
    section.classList.toggle('is-hq', playing);
    if (playing) {
      // Only games under way (or done) get a stand; ones still waiting to start do not, except yours.
      const games = match.games.filter(game => game.status !== 'queued' || game.code === match.mine);
      const yours = games.findIndex(game => game.code === match.mine);
      view.setStands(games.map(game => ({ code: game.code, players: (game.players || []).map(p => ({ key: String(p.accountId), look: p.look, name: p.name, me: Boolean(p.me) })) })), yours);
      if (view.mode === 'march') view.start({ direct: !marched });
      stands.set(games, match.mine);
      stands.show(true);
      return;
    }
    if (view.mode !== 'march') view.march();
    stands.show(false);
    marched = true;
    const items = [...lineup.children].filter(li => !li.classList.contains('match-roster-more'));
    const ratings = items.map(rating), ranks = honours(ratings);
    const isMe = li => li.classList.contains('is-me');
    const others = items.filter(li => !isMe(li));
    // The best-rated bots march right behind you.
    places = assignPlaces(places, others, others.map(rating));
    view.update(items.map((li, i) => ({
      key: isMe(li) ? 'me' : li, look: li.querySelector('.gbot-slot')?.look || cleanLook(null), me: isMe(li),
      place: isMe(li) ? 0 : places.get(li), rank: ranks[i], rating: ratings[i], label: () => label(li),
    })));
  }

  // The match from match-lobby.js: the stage turns into the HQ once the round is running.
  function setMatch(next) {
    match = next;
    layout();
  }

  // A lazy bot only builds its animated garage bot where one is drawn: in a lobby card. In the
  // waiting room the canvas draws it instead.
  let pending = 0;
  function syncBots() {
    pending = 0;
    for (const slot of lazy) {
      const want = slot.isConnected && !(scene && slot.parentNode?.parentNode === lineup);
      if (want) slot.mount(); else slot.unmount();
    }
  }
  const scheduleSync = () => { pending ||= requestAnimationFrame(syncBots); };

  if (scene) {
    new ResizeObserver(layout).observe(scene);
    phoneQuery.addEventListener('change', layout);
    new MutationObserver(layout).observe(lineup, { childList: true });
    new MutationObserver(layout).observe(lineup, { subtree: true, attributes: true, attributeFilter: ['data-rating', 'class'] });
    window.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      for (const bot of bots) bot.lookAt(e.clientX, e.clientY);
      view.lookAt(e.clientX, e.clientY);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { for (const bot of bots) bot.release(); view.release(); });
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
      if (slot.parentNode?.parentNode === lineup) layout();
    };
    slot.setMood = (mood, hold) => bot?.setMood(mood, hold);
    slot.destroy = () => { slot.unmount(); lazy.delete(slot); };
    lazy.add(slot);
    scheduleSync();
    return slot;
  }

  return { makeBot, layout, setMatch };
}
