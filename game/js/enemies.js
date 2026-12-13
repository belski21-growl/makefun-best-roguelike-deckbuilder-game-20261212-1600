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
/* Encounter tables by room depth: pairs make lane defence matter. */
const ENCOUNTERS = [
  ['thornling'],
  ['thornling', 'spore_wraith'],
  ['root_stalker'],
  ['spore_wraith', 'thornling'],
  ['root_stalker', 'spore_wraith'],
  ['thornling', 'root_stalker'],
];
function bossPhase(enemy) {
  const frac = enemy.hp / enemy.maxHp;
  return frac > 0.66 ? 0 : frac > 0.33 ? 1 : 2;
}
function intentFor(enemy) {
  const def = ENEMIES[enemy.id];
  const pattern = def.phases ? def.phases[bossPhase(enemy)] : def.pattern;
  return pattern[enemy.turn % pattern.length];
}
