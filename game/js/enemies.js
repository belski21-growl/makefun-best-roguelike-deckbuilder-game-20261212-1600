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
/* Encounter tables by act: pairs make lane defence matter, later acts
   mix the full roster of 8 creatures. */
const ENCOUNTERS = [
  ['thornling'],
  ['thornling', 'spore_wraith'],
  ['root_stalker'],
  ['briar_hound', 'thornling'],
  ['lantern_leech'],
  ['spore_wraith', 'briar_hound'],
  ['pitcher_maw'],
  ['cinder_fern', 'thornling'],
  ['root_stalker', 'lantern_leech'],
  ['hollow_gardener'],
  ['pitcher_maw', 'spore_wraith'],
  ['cinder_fern', 'briar_hound'],
  ['hollow_gardener', 'lantern_leech'],
  ['root_stalker', 'cinder_fern'],
];
const ELITES = ['grafted_sentinel', 'pruned_warden'];
function bossPhase(enemy) {
  const frac = enemy.hp / enemy.maxHp;
  return frac > 0.66 ? 0 : frac > 0.33 ? 1 : 2;
}
function intentFor(enemy) {
  const def = ENEMIES[enemy.id];
  const pattern = def.phases ? def.phases[bossPhase(enemy)] : def.pattern;
  return pattern[enemy.turn % pattern.length];
}
