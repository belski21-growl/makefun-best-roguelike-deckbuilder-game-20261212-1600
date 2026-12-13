/* ROOTBOUND run state: one seeded run, permadeath, 15 rooms over 3 acts to the boss.
   Run state and combat state are separate; combat lives in combat.js. */
'use strict';
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const LANE_NAMES = ['ROOT', 'STEM', 'BLOOM'];
const STAGE_NAMES = ['SEED', 'SPROUT', 'BLOOM', 'OVERGROWTH'];
const SEASONS = [
  { icon: '🌧️', name: 'RAIN', text: 'Rain: every 3rd turn all plants grow an extra stage.' },
  { icon: '☀️', name: 'DROUGHT', text: 'Drought: harvest damage +3, harvest heal -2.' },
  { icon: '🍄', name: 'SPORE STORM', text: 'Spore Storm: all Poison applied +1, both sides.' },
];
function seasonOf(col) { return SEASONS[actOf(Math.max(0, col))]; }
const ROOM_PLAN = [
  ['combat'], ['combat', 'event'], ['combat'], ['elite', 'combat'], ['rest', 'event'],
  ['combat'], ['event', 'combat'], ['elite', 'combat'], ['combat', 'rest'], ['rest'],
  ['combat'], ['combat', 'event'], ['elite', 'rest'], ['rest'], ['boss'],
];
const ACT_NAMES = ['ACT I · THE GLASSHOUSE', 'ACT II · THE SUNKEN WINGS', 'ACT III · THE HEART DEPTHS'];
function actOf(col) { return Math.min(2, Math.floor(col / 5)); }
const ROOM_META = {
  combat: { icon: '⚔️', label: 'COMBAT' },
  elite: { icon: '👹', label: 'ELITE' },
  event: { icon: '✨', label: 'EVENT' },
  rest: { icon: '🌿', label: 'REST' },
  boss: { icon: '🌺', label: 'BOSS' },
};
let G = null; // global game state, replaced per run

function newRun(seed, archetypeId) {
  const archetype = ARCHETYPES.find(a => a.id === archetypeId) || ARCHETYPES[0];
  const rng = mulberry32(seed);
  const columns = ROOM_PLAN.map((types, col) => types.map((type, row) => ({
    col, row, type, done: false,
    encounter: type === 'combat'
      ? ENCOUNTERS[Math.min(ENCOUNTERS.length - 1,
          actOf(col) * 4 + Math.floor(rng() * 6))]
      : type === 'elite' ? [ELITES[col >= 12 ? Math.floor(rng() * 2) : col >= 5 ? 1 : 0]]
      : type === 'boss' ? ['garden_heart'] : null,
  })));
  G = {
    seed, rng, archetype: archetype.id,
    screen: 'map',
    hp: 70, maxHp: 70, essence: 0,
    deck: archetype.deck.map(id => ({ id, up: false })),
    relics: [archetype.relic],
    columns, col: -1, currentNode: null,
    roomsCleared: 0, cardsCollected: 0, kills: 0,
    combat: null, reward: null, event: null,
    log: [],
  };
  return G;
}
function availableNodes() {
  const next = G.columns[G.col + 1];
  return next || [];
}
function hasRelic(id) { return G.relics.includes(id); }
function grantRelic() {
  const pool = Object.keys(RELICS).filter(id => !hasRelic(id));
  if (!pool.length) return null;
  const id = pool[Math.floor(G.rng() * pool.length)];
  G.relics.push(id);
  return id;
}
function healPlayer(amount) {
  if (hasRelic('moonstone_seed')) amount = Math.round(amount * 1.5);
  const before = G.hp;
  G.hp = Math.min(G.maxHp, G.hp + amount);
  return G.hp - before;
}
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(G.rng() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
