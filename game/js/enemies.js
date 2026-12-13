/* ROOTBOUND enemies: distinct silhouettes, readable telegraphed intents.
   Intent kinds: attack (player), lane (one growth lane), guard, poison, buff.
   Patterns cycle deterministically from a seeded offset so intents are fair. */
'use strict';
const ENEMIES = {
  thornling: { name: 'Thornling', hp: 32, essence: 14,
    pattern: [
      { kind: 'attack', value: 8, label: 'Thorn Lunge' },
      { kind: 'attack', value: 6, label: 'Bristle Bite' },
      { kind: 'guard', value: 8, label: 'Curl Guard' },
      { kind: 'attack', value: 10, label: 'Thorn Lunge' },
    ] },
  spore_wraith: { name: 'Spore Wraith', hp: 30, essence: 16,
    pattern: [
      { kind: 'poison', value: 3, label: 'Spore Cloud' },
      { kind: 'lane', lane: 2, value: 6, label: 'WITHER · Bloom lane' },
      { kind: 'attack', value: 7, label: 'Grave Touch' },
      { kind: 'poison', value: 2, label: 'Spore Cloud' },
    ] },
  root_stalker: { name: 'Root Stalker', hp: 38, essence: 18,
    pattern: [
      { kind: 'lane', lane: 0, value: 7, label: 'ROOT ROT · Root lane' },
      { kind: 'attack', value: 9, label: 'Root Strike' },
      { kind: 'lane', lane: 1, value: 7, label: 'SCORCH · Stem lane' },
      { kind: 'buff', value: 2, label: 'Deepen Roots' },
    ] },
  lantern_leech: { name: 'Lantern Leech', hp: 34, essence: 17,
    pattern: [
      { kind: 'attack', value: 7, label: 'Glow Drain' },
      { kind: 'lane', lane: 1, value: 8, label: 'SCORCH · Stem lane' },
      { kind: 'buff', value: 2, label: 'Drink Light' },
      { kind: 'attack', value: 9, label: 'Glow Drain' },
    ] },
  pitcher_maw: { name: 'Pitcher Maw', hp: 44, essence: 20,
    pattern: [
      { kind: 'guard', value: 10, label: 'Acid Pool' },
      { kind: 'attack', value: 11, label: 'Snap Shut' },
      { kind: 'poison', value: 3, label: 'Acid Spray' },
      { kind: 'attack', value: 9, label: 'Snap Shut' },
    ] },
  briar_hound: { name: 'Briar Hound', hp: 36, essence: 18,
    pattern: [
      { kind: 'attack', value: 6, label: 'Thorn Pounce' },
      { kind: 'attack', value: 6, label: 'Thorn Pounce' },
      { kind: 'lane', lane: 0, value: 8, label: 'ROOT ROT · Root lane' },
      { kind: 'buff', value: 2, label: 'Bristle Up' },
    ] },
  cinder_fern: { name: 'Cinder Fern', hp: 40, essence: 19,
    pattern: [
      { kind: 'lane', lane: 2, value: 9, label: 'WITHER · Bloom lane' },
      { kind: 'attack', value: 8, label: 'Ember Lash' },
      { kind: 'lane', lane: 1, value: 9, label: 'SCORCH · Stem lane' },
      { kind: 'guard', value: 9, label: 'Ash Veil' },
    ] },
  hollow_gardener: { name: 'Hollow Gardener', hp: 48, essence: 22,
    pattern: [
      { kind: 'attack', value: 10, label: 'Pruning Cut' },
      { kind: 'lane', lane: 0, value: 9, label: 'ROOT ROT · Root lane' },
      { kind: 'poison', value: 3, label: 'Bitter Sap' },
      { kind: 'attack', value: 12, label: 'Pruning Cut' },
      { kind: 'buff', value: 2, label: 'Tend the Rot' },
    ] },
  glass_moth: { name: 'Glass Moth', hp: 28, essence: 16,
    pattern: [
      { kind: 'attack', value: 6, label: 'Wing Cut' },
      { kind: 'poison', value: 2, label: 'Glass Dust' },
      { kind: 'lane', lane: 2, value: 7, label: 'WITHER · Bloom lane' },
      { kind: 'buff', value: 2, label: 'Shed Light' },
    ] },
  amber_snail: { name: 'Amber Snail', hp: 52, essence: 21,
    pattern: [
      { kind: 'guard', value: 12, label: 'Amber Shell' },
      { kind: 'attack', value: 9, label: 'Slow Crush' },
      { kind: 'lane', lane: 0, value: 8, label: 'ROOT ROT · Root lane' },
      { kind: 'attack', value: 11, label: 'Slow Crush' },
    ] },
  bog_frog: { name: 'Bog Frog', hp: 34, essence: 17,
    pattern: [
      { kind: 'attack', value: 7, label: 'Tongue Lash' },
      { kind: 'poison', value: 3, label: 'Bog Spit' },
      { kind: 'attack', value: 8, label: 'Tongue Lash' },
      { kind: 'lane', lane: 1, value: 7, label: 'SCORCH · Stem lane' },
    ] },
  night_bat: { name: 'Night Bat', hp: 30, essence: 18,
    pattern: [
      { kind: 'attack', value: 8, label: 'Dive Bite' },
      { kind: 'attack', value: 6, label: 'Wing Rake' },
      { kind: 'buff', value: 2, label: 'Blood Rush' },
      { kind: 'lane', lane: 2, value: 8, label: 'WITHER · Bloom lane' },
    ] },
  moss_crab: { name: 'Moss Crab', hp: 46, essence: 20,
    pattern: [
      { kind: 'attack', value: 10, label: 'Claw Snap' },
      { kind: 'guard', value: 10, label: 'Moss Carapace' },
      { kind: 'lane', lane: 0, value: 9, label: 'ROOT ROT · Root lane' },
      { kind: 'attack', value: 12, label: 'Claw Snap' },
    ] },
  vine_serpent: { name: 'Vine Serpent', hp: 42, essence: 22,
    pattern: [
      { kind: 'poison', value: 3, label: 'Venom Mist' },
      { kind: 'attack', value: 11, label: 'Coil Strike' },
      { kind: 'lane', lane: 1, value: 9, label: 'SCORCH · Stem lane' },
      { kind: 'buff', value: 2, label: 'Shed Skin' },
    ] },
  crystal_beetle: { name: 'Crystal Beetle', hp: 50, essence: 23,
    pattern: [
      { kind: 'guard', value: 14, label: 'Crystal Shell' },
      { kind: 'attack', value: 12, label: 'Horn Charge' },
      { kind: 'lane', lane: 2, value: 10, label: 'WITHER · Bloom lane' },
      { kind: 'attack', value: 10, label: 'Horn Charge' },
    ] },
  ash_owl: { name: 'Ash Owl', hp: 38, essence: 21,
    pattern: [
      { kind: 'attack', value: 9, label: 'Cinder Talon' },
      { kind: 'lane', lane: 1, value: 10, label: 'SCORCH · Stem lane' },
      { kind: 'poison', value: 3, label: 'Ash Cloud' },
      { kind: 'attack', value: 12, label: 'Cinder Talon' },
    ] },
  thorn_golem: { name: 'THE THORN GOLEM', hp: 118, essence: 52, elite: true,
    pattern: [
      { kind: 'attack', value: 14, label: 'Golem Fist' },
      { kind: 'lane', lane: 0, value: 12, label: 'ROOT ROT · Root lane' },
      { kind: 'guard', value: 18, label: 'Stone Bark' },
      { kind: 'attack', value: 16, label: 'Golem Fist' },
      { kind: 'lane', lane: 2, value: 12, label: 'WITHER · Bloom lane' },
      { kind: 'buff', value: 2, label: 'Root Deep' },
    ] },
  spore_queen: { name: 'THE SPORE QUEEN', hp: 104, essence: 54, elite: true,
    pattern: [
      { kind: 'poison', value: 4, label: 'Royal Spores' },
      { kind: 'attack', value: 13, label: 'Queen Sting' },
      { kind: 'lane', lane: 1, value: 12, label: 'SCORCH · Stem lane' },
      { kind: 'guard', value: 15, label: 'Cap Aegis' },
      { kind: 'attack', value: 16, label: 'Queen Sting' },
      { kind: 'poison', value: 3, label: 'Royal Spores' },
    ] },
  glass_wyrm: { name: 'THE GLASS WYRM', hp: 132, essence: 70, boss: true,
    phases: [
      [ { kind: 'attack', value: 12, label: 'Glass Bite' },
        { kind: 'lane', lane: 2, value: 9, label: 'WITHER · Bloom lane' },
        { kind: 'guard', value: 14, label: 'Pane Scales' },
        { kind: 'attack', value: 10, label: 'Tail Sweep' } ],
      [ { kind: 'lane', lane: 0, value: 11, label: 'ROOT ROT · Root lane' },
        { kind: 'attack', value: 15, label: 'Glass Bite' },
        { kind: 'poison', value: 3, label: 'Shard Dust' },
        { kind: 'attack', value: 13, label: 'Tail Sweep' } ],
      [ { kind: 'attack', value: 19, label: 'SHATTERING ROAR' },
        { kind: 'lane', lane: 1, value: 12, label: 'SCORCH · Stem lane' },
        { kind: 'attack', value: 16, label: 'Glass Bite' },
        { kind: 'guard', value: 16, label: 'Pane Scales' } ],
    ] },
  drowned_leviathan: { name: 'THE DROWNED LEVIATHAN', hp: 168, essence: 90, boss: true,
    phases: [
      [ { kind: 'attack', value: 14, label: 'Tide Slam' },
        { kind: 'lane', lane: 1, value: 10, label: 'SCORCH · Stem lane' },
        { kind: 'poison', value: 3, label: 'Black Water' },
        { kind: 'attack', value: 12, label: 'Tide Slam' } ],
      [ { kind: 'lane', lane: 0, value: 12, label: 'ROOT ROT · Root lane' },
        { kind: 'attack', value: 17, label: 'Tide Slam' },
        { kind: 'guard', value: 18, label: 'Reef Hide' },
        { kind: 'lane', lane: 2, value: 12, label: 'WITHER · Bloom lane' } ],
      [ { kind: 'attack', value: 22, label: 'DROWNING WAVE' },
        { kind: 'poison', value: 4, label: 'Black Water' },
        { kind: 'attack', value: 18, label: 'Tide Slam' },
        { kind: 'lane', lane: 1, value: 13, label: 'SCORCH · Stem lane' } ],
    ] },
  pruned_warden: { name: 'THE PRUNED WARDEN', hp: 96, essence: 46, elite: true,
    pattern: [
      { kind: 'attack', value: 12, label: 'Warden Shears' },
      { kind: 'lane', lane: 2, value: 11, label: 'WITHER · Bloom lane' },
      { kind: 'guard', value: 15, label: 'Hedge Wall' },
      { kind: 'lane', lane: 0, value: 11, label: 'ROOT ROT · Root lane' },
      { kind: 'attack', value: 15, label: 'Warden Shears' },
      { kind: 'poison', value: 3, label: 'Bitter Sap' },
    ] },
  grafted_sentinel: { name: 'THE GRAFTED SENTINEL', hp: 86, essence: 40, elite: true,
    pattern: [
      { kind: 'guard', value: 14, label: 'Bark Aegis' },
      { kind: 'lane', lane: 1, value: 10, label: 'SCORCH · Stem lane' },
      { kind: 'attack', value: 13, label: 'Sentinel Slam' },
      { kind: 'lane', lane: 0, value: 10, label: 'ROOT ROT · Root lane' },
      { kind: 'attack', value: 12, label: 'Sentinel Slam' },
      { kind: 'buff', value: 2, label: 'Graft Surge' },
    ] },
  garden_heart: { name: 'THE GARDEN HEART', hp: 156, essence: 0, boss: true,
    phases: [
      [ { kind: 'attack', value: 13, label: 'Heart Pulse' },
        { kind: 'lane', lane: 0, value: 9, label: 'ROOT ROT · Root lane' },
        { kind: 'attack', value: 11, label: 'Petal Lash' },
        { kind: 'lane', lane: 2, value: 9, label: 'WITHER · Bloom lane' } ],
      [ { kind: 'poison', value: 4, label: 'Corruption Spores' },
        { kind: 'lane', lane: 1, value: 12, label: 'SCORCH · Stem lane' },
        { kind: 'attack', value: 16, label: 'Heart Pulse' },
        { kind: 'guard', value: 16, label: 'Petal Aegis' } ],
      [ { kind: 'attack', value: 22, label: 'FINAL BLOOM' },
        { kind: 'lane', lane: 2, value: 13, label: 'WITHER · Bloom lane' },
        { kind: 'attack', value: 18, label: 'Heart Pulse' },
        { kind: 'poison', value: 3, label: 'Corruption Spores' } ],
    ] },
};
/* ----- creature variants: 8 families x 3 elements = 24 more creatures,
   plus 6 elite and 2 boss variants. Each has a unique name, stats,
   intent pattern, trait, colours and SVG accessory (art.js reads .art). */
const CREATURE_FAMILIES = [
  { id: 'moth', name: 'Moth', hp: 28, atk: 6, shape: 'moth' },
  { id: 'snail', name: 'Snail', hp: 50, atk: 9, shape: 'snail' },
  { id: 'frog', name: 'Frog', hp: 34, atk: 7, shape: 'frog' },
  { id: 'bat', name: 'Bat', hp: 30, atk: 8, shape: 'bat' },
  { id: 'crab', name: 'Crab', hp: 45, atk: 10, shape: 'crab' },
  { id: 'serpent', name: 'Serpent', hp: 42, atk: 11, shape: 'serpent' },
  { id: 'beetle', name: 'Beetle', hp: 48, atk: 11, shape: 'beetle' },
  { id: 'owl', name: 'Owl', hp: 38, atk: 9, shape: 'owl' },
];
const CREATURE_ELEMENTS = [
  { id: 'ember', name: 'Ember', colors: ['#ffb3a7', '#c94a2e', '#5e1e0e'], glow: '#ff9a7a',
    trait: { kind: 'lane', lane: 1, value: 9, label: 'SCORCH · Stem lane' } },
  { id: 'frost', name: 'Frost', colors: ['#d8f4ff', '#5a9ac9', '#1e3a5e'], glow: '#a8d8ff',
    trait: { kind: 'guard', value: 11, label: 'Frost Shell' } },
  { id: 'venom', name: 'Venom', colors: ['#e2c9ff', '#8a4ac9', '#34104e'], glow: '#c98aff',
    trait: { kind: 'poison', value: 3, label: 'Venom Cloud' } },
];
CREATURE_FAMILIES.forEach((fam, fi) => {
  CREATURE_ELEMENTS.forEach((el, ei) => {
    const id = el.id + '_' + fam.id;
    const lane = (fi + ei) % 3;
    ENEMIES[id] = {
      name: el.name + ' ' + fam.name,
      hp: fam.hp + ei * 4 + (fi % 3) * 2,
      essence: 16 + ei * 2 + (fi % 4),
      art: { shape: fam.shape, colors: el.colors, glow: el.glow, accessory: ei },
      pattern: [
        { kind: 'attack', value: fam.atk + ei, label: el.name + ' Strike' },
        { ...el.trait },
        { kind: 'lane', lane, value: 7 + ei,
          label: ['ROOT ROT · Root lane', 'SCORCH · Stem lane', 'WITHER · Bloom lane'][lane] },
        ei === 1 ? { kind: 'guard', value: 10, label: 'Harden Shell' }
          : { kind: 'buff', value: 2, label: el.name + ' Surge' },
      ],
    };
  });
});
const ELITE_VARIANTS = [
  ['ember_golem', 'THE EMBER GOLEM', 'beetle', 0, 126], ['frost_queen', 'THE FROST QUEEN', 'moth', 1, 112],
  ['venom_warden', 'THE VENOM WARDEN', 'serpent', 2, 118], ['thorn_sentinel', 'THE THORN SENTINEL', 'crab', 0, 122],
  ['glass_queen', 'THE GLASS QUEEN', 'owl', 1, 108], ['spore_golem', 'THE SPORE GOLEM', 'snail', 2, 130],
];
ELITE_VARIANTS.forEach(([id, name, shape, ei, hp], i) => {
  const el = CREATURE_ELEMENTS[ei], lane = i % 3;
  ENEMIES[id] = { name, hp, essence: 52 + i * 2, elite: true,
    art: { shape, colors: el.colors, glow: el.glow, accessory: 3 },
    pattern: [
      { kind: 'attack', value: 14 + (i % 3), label: 'Elite Strike' },
      { ...el.trait, value: el.trait.value + 3 },
      { kind: 'lane', lane, value: 12,
        label: ['ROOT ROT · Root lane', 'SCORCH · Stem lane', 'WITHER · Bloom lane'][lane] },
      { kind: 'guard', value: 16, label: 'Elite Aegis' },
      { kind: 'attack', value: 17, label: 'Elite Strike' },
      { kind: 'buff', value: 2, label: 'Elite Surge' },
    ] };
});
const BOSS_VARIANTS = [
  ['ember_wyrm', 'THE EMBER WYRM', 'serpent', 0, 140],
  ['spore_leviathan', 'THE SPORE LEVIATHAN', 'frog', 2, 176],
];
BOSS_VARIANTS.forEach(([id, name, shape, ei, hp]) => {
  const el = CREATURE_ELEMENTS[ei];
  ENEMIES[id] = { name, hp, essence: 80, boss: true,
    art: { shape, colors: el.colors, glow: el.glow, accessory: 4 },
    phases: [
      [ { kind: 'attack', value: 13, label: 'Boss Strike' },
        { ...el.trait, value: el.trait.value + 2 },
        { kind: 'lane', lane: 2, value: 10, label: 'WITHER · Bloom lane' },
        { kind: 'guard', value: 15, label: 'Boss Aegis' } ],
      [ { kind: 'lane', lane: 0, value: 12, label: 'ROOT ROT · Root lane' },
        { kind: 'attack', value: 16, label: 'Boss Strike' },
        { kind: 'poison', value: 4, label: 'Boss Spores' },
        { kind: 'attack', value: 14, label: 'Boss Strike' } ],
      [ { kind: 'attack', value: 21, label: 'FINAL SURGE' },
        { kind: 'lane', lane: 1, value: 13, label: 'SCORCH · Stem lane' },
        { kind: 'attack', value: 18, label: 'Boss Strike' },
        { kind: 'guard', value: 17, label: 'Boss Aegis' } ],
    ] };
});
/* Encounter tables by act: pairs make lane defence matter, later acts
   mix the full roster of 16 creatures in harder combinations. */
const ENCOUNTERS_BY_ACT = [
  [ ['thornling'], ['glass_moth'], ['ember_moth'], ['frost_frog'],
    ['thornling', 'spore_wraith'], ['root_stalker'], ['bog_frog'],
    ['venom_bat', 'thornling'], ['lantern_leech'], ['ember_snail'],
    ['briar_hound', 'glass_moth'], ['frost_moth', 'bog_frog'],
    ['amber_snail'], ['night_bat', 'ember_frog'], ['spore_wraith', 'bog_frog'] ],
  [ ['pitcher_maw'], ['moss_crab', 'spore_wraith'], ['ember_crab'],
    ['cinder_fern', 'briar_hound'], ['vine_serpent'], ['frost_serpent', 'night_bat'],
    ['root_stalker', 'lantern_leech'], ['venom_owl'], ['hollow_gardener'],
    ['amber_snail', 'glass_moth'], ['ember_beetle', 'bog_frog'],
    ['pitcher_maw', 'night_bat'], ['moss_crab', 'cinder_fern'],
    ['frost_crab', 'venom_moth'], ['ember_owl', 'briar_hound'] ],
  [ ['crystal_beetle'], ['hollow_gardener', 'ash_owl'], ['venom_serpent'],
    ['vine_serpent', 'cinder_fern'], ['ember_beetle', 'ash_owl'],
    ['root_stalker', 'ash_owl'], ['frost_beetle', 'venom_owl'],
    ['pitcher_maw', 'vine_serpent'], ['crystal_beetle', 'spore_wraith'],
    ['venom_crab', 'ember_serpent'], ['hollow_gardener', 'lantern_leech'],
    ['moss_crab', 'ash_owl'], ['frost_owl', 'venom_beetle'],
    ['vine_serpent', 'night_bat'], ['crystal_beetle', 'briar_hound'] ],
];
const ENCOUNTERS = ENCOUNTERS_BY_ACT.flat();
const ELITES = ['grafted_sentinel', 'pruned_warden', 'thorn_golem', 'spore_queen',
  'ember_golem', 'frost_queen', 'venom_warden', 'thorn_sentinel', 'glass_queen', 'spore_golem'];
const ELITES_BY_ACT = [
  ['grafted_sentinel', 'pruned_warden', 'frost_queen'],
  ['pruned_warden', 'thorn_golem', 'ember_golem', 'glass_queen'],
  ['thorn_golem', 'spore_queen', 'venom_warden', 'thorn_sentinel', 'spore_golem'],
];
const BOSSES_BY_ACT = [['glass_wyrm', 'ember_wyrm'],
  ['drowned_leviathan', 'spore_leviathan'], ['garden_heart']];
function bossPhase(enemy) {
  const frac = enemy.hp / enemy.maxHp;
  return frac > 0.66 ? 0 : frac > 0.33 ? 1 : 2;
}
function intentFor(enemy) {
  const def = ENEMIES[enemy.id];
  const pattern = def.phases ? def.phases[bossPhase(enemy)] : def.pattern;
  return pattern[enemy.turn % pattern.length];
}
