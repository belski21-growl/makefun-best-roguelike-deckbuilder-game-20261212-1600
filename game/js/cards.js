/* ROOTBOUND card pool: 204 functional cards in 5 categories.
   fx codes are resolved by combat.js. Plant cards carry stage values
   [seed, sprout, bloom] paid out when the lane is harvested. */
'use strict';
const CARDS = {
  botanical_strike: { name: 'Botanical Strike', cost: 1, type: 'attack', rarity: 'starter',
    motif: 'strike', color: '#8fe388', bg: ['#2c5a3a', '#0e2417'],
    text: 'Deal <b>7</b> damage.', fx: { dmg: 7 }, target: 'enemy' },
  barkguard: { name: 'Barkguard', cost: 1, type: 'defense', rarity: 'starter',
    motif: 'shield', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'],
    text: 'Gain <b>8</b> Block.', fx: { block: 8 } },
  thorn_seed: { name: 'Thorn Seed', cost: 1, type: 'seed', rarity: 'starter',
    motif: 'seed', color: '#b6e35b', bg: ['#3a5a24', '#16240e'],
    text: 'Plant. Harvest: deal <b>5 / 10 / 17</b> damage.',
    plant: { kind: 'dmg', values: [5, 10, 17], hue: '#b6e35b' }, target: 'lane' },
  root_snare: { name: 'Root Snare', cost: 1, type: 'attack', rarity: 'starter',
    motif: 'snare', color: '#eaa65c', bg: ['#5a3d1e', '#241708'],
    text: 'Deal <b>5</b> damage. Enemy loses <b>2</b> Strength.',
    fx: { dmg: 5, weaken: 2 }, target: 'enemy' },
  green_pulse: { name: 'Green Pulse', cost: 1, type: 'utility', rarity: 'starter',
    motif: 'pulse', color: '#75f2b5', bg: ['#1e5a44', '#0a241a'],
    text: 'Gain <b>5</b> Block. Draw <b>1</b> card.', fx: { block: 5, draw: 1 } },

  ironroot: { name: 'Ironroot', cost: 1, type: 'seed', rarity: 'common',
    motif: 'shield', color: '#c9d6ce', bg: ['#3d4a44', '#141c18'],
    text: 'Plant. Harvest: gain <b>7 / 13 / 21</b> Block.',
    plant: { kind: 'block', values: [7, 13, 21], hue: '#a8d8ff' }, target: 'lane' },
  moonflower: { name: 'Moonflower', cost: 1, type: 'seed', rarity: 'common',
    motif: 'moon', color: '#d8c9ff', bg: ['#3a2c5a', '#150e2c'],
    text: 'Plant. Harvest: heal <b>4 / 8 / 14</b> HP.',
    plant: { kind: 'heal', values: [4, 8, 14], hue: '#ffabd6' }, target: 'lane' },
  venom_orchid: { name: 'Venom Orchid', cost: 1, type: 'seed', rarity: 'common',
    motif: 'orchid', color: '#c98aff', bg: ['#4a245e', '#1c0a2c'],
    text: 'Plant. Harvest: apply <b>4 / 7 / 12</b> Poison to ALL enemies.',
    plant: { kind: 'poisonAll', values: [4, 7, 12], hue: '#c98aff' }, target: 'lane' },
  sunburst_bloom: { name: 'Sunburst Bloom', cost: 2, type: 'seed', rarity: 'rare',
    motif: 'sun', color: '#eaa65c', bg: ['#6b4214', '#2c1a06'],
    text: 'Plant. Harvest: deal <b>8 / 15 / 26</b> damage to ALL enemies.',
    plant: { kind: 'dmgAll', values: [8, 15, 26], hue: '#eaa65c' }, target: 'lane' },
  spore_burst: { name: 'Spore Burst', cost: 1, type: 'attack', rarity: 'common',
    motif: 'spore', color: '#b6e35b', bg: ['#445e1e', '#1a240a'],
    text: 'Apply <b>5</b> Poison to ALL enemies.', fx: { poisonAll: 5 } },
  sap_shield: { name: 'Sap Shield', cost: 2, type: 'defense', rarity: 'common',
    motif: 'shield', color: '#eaa65c', bg: ['#5a421e', '#241a08'],
    text: 'Gain <b>15</b> Block.', fx: { block: 15 } },
  wild_growth: { name: 'Wild Growth', cost: 1, type: 'utility', rarity: 'common',
    motif: 'vine', color: '#75f2b5', bg: ['#1e5a38', '#0a2414'],
    text: 'Advance ALL plants <b>1</b> growth stage. Draw <b>1</b>.',
    fx: { advanceAll: 1, draw: 1 } },
  root_surge: { name: 'Root Surge', cost: 2, type: 'attack', rarity: 'common',
    motif: 'vine', color: '#8fe388', bg: ['#2c5a2e', '#0e2410'],
    text: 'Deal <b>13</b> damage.', fx: { dmg: 13 }, target: 'enemy' },
  bloom_catalyst: { name: 'Bloom Catalyst', cost: 1, type: 'utility', rarity: 'uncommon',
    motif: 'flask', color: '#b6e35b', bg: ['#2e5a1e', '#10240a'],
    text: 'Advance one plant to <b>BLOOM</b>. Gain <b>1</b> Energy.',
    fx: { bloomOne: true, energy: 1 }, target: 'plant' },
  deep_harvest: { name: 'Deep Harvest', cost: 1, type: 'harvest', rarity: 'uncommon',
    motif: 'harvest', color: '#d9b86c', bg: ['#5a4a1e', '#241c08'],
    text: 'Harvest ALL plants now. Each pays <b>+4</b> extra.',
    fx: { harvestAll: 4 } },
  toxic_pollen: { name: 'Toxic Pollen', cost: 1, type: 'attack', rarity: 'common',
    motif: 'pollen', color: '#e8d44d', bg: ['#5a5214', '#242006'],
    text: 'Deal <b>4</b> damage. Apply <b>4</b> Poison.',
    fx: { dmg: 4, poison: 4 }, target: 'enemy' },
  thornstorm: { name: 'Thornstorm', cost: 2, type: 'attack', rarity: 'uncommon',
    motif: 'strike', color: '#ff9a7a', bg: ['#5e2e1e', '#2c120a'],
    text: 'Deal <b>6</b> damage to ALL enemies <b>twice</b>.',
    fx: { dmgAll: 6, hits: 2 } },
  ancient_seed: { name: 'Ancient Seed', cost: 2, type: 'seed', rarity: 'rare',
    motif: 'seed', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'],
    text: 'Plant. Harvest: deal <b>10 / 18 / 30</b> damage and heal <b>half</b>.',
    plant: { kind: 'drain', values: [10, 18, 30], hue: '#ffe9a8' }, target: 'lane' },
  regrowth: { name: 'Regrowth', cost: 1, type: 'utility', rarity: 'common',
    motif: 'pulse', color: '#8fe388', bg: ['#245a34', '#0c2414'],
    text: 'Heal <b>7</b> HP. Exhaust.', fx: { heal: 7 }, exhaust: true },
  verdant_armor: { name: 'Verdant Armor', cost: 2, type: 'defense', rarity: 'uncommon',
    motif: 'armor', color: '#75f2b5', bg: ['#1e4a3a', '#0a2018'],
    text: 'Gain <b>11</b> Block and <b>1</b> Strength.',
    fx: { block: 11, strength: 1 } },
  petal_barrage: { name: 'Petal Barrage', cost: 1, type: 'attack', rarity: 'common',
    motif: 'petals', color: '#ffabd6', bg: ['#5e2c4a', '#2c1020'],
    text: 'Deal <b>4</b> damage <b>3 times</b> to random enemies.',
    fx: { dmgRandom: 4, hits: 3 } },
  overgrowth: { name: 'Overgrowth', cost: 2, type: 'utility', rarity: 'uncommon',
    motif: 'vine', color: '#b6e35b', bg: ['#2e5a24', '#12240c'],
    text: 'Gain <b>2</b> Strength. Advance ALL plants <b>1</b> stage.',
    fx: { strength: 2, advanceAll: 1 } },
  life_drain: { name: 'Life Drain', cost: 2, type: 'attack', rarity: 'uncommon',
    motif: 'drain', color: '#ff7a6b', bg: ['#5e1e24', '#2c0a0e'],
    text: 'Deal <b>11</b> damage. Heal <b>half</b> the damage dealt.',
    fx: { dmg: 11, drain: true }, target: 'enemy' },
  last_blossom: { name: 'Last Blossom', cost: 3, type: 'attack', rarity: 'rare',
    motif: 'petals', color: '#ffd9ec', bg: ['#6b2c52', '#30101f'],
    text: 'Deal <b>24</b> damage to ALL enemies. Exhaust.',
    fx: { dmgAll: 24 }, exhaust: true },

  /* ----- expansion pool: attacks ----- */
  briar_lash: { name: 'Briar Lash', cost: 1, type: 'attack', rarity: 'common',
    motif: 'vine', color: '#8fe388', bg: ['#2c5a2e', '#0e2410'],
    text: 'Deal <b>8</b> damage. Enemy loses <b>1</b> Strength.',
    fx: { dmg: 8, weaken: 1 }, target: 'enemy' },
  glass_shard: { name: 'Glass Shard', cost: 0, type: 'attack', rarity: 'common',
    motif: 'crystal', color: '#c9ffe2', bg: ['#2c5a4e', '#0e2420'],
    text: 'Deal <b>4</b> damage.', fx: { dmg: 4 }, target: 'enemy' },
  cinder_petal: { name: 'Cinder Petal', cost: 1, type: 'attack', rarity: 'common',
    motif: 'petals', color: '#ff9a7a', bg: ['#5e2e1e', '#2c120a'],
    text: 'Deal <b>6</b> damage. Apply <b>2</b> Poison.',
    fx: { dmg: 6, poison: 2 }, target: 'enemy' },
  root_crush: { name: 'Root Crush', cost: 2, type: 'attack', rarity: 'uncommon',
    motif: 'snare', color: '#eaa65c', bg: ['#5a3d1e', '#241708'],
    text: 'Deal <b>16</b> damage.', fx: { dmg: 16 }, target: 'enemy' },
  moth_swarm: { name: 'Moth Swarm', cost: 1, type: 'attack', rarity: 'uncommon',
    motif: 'moth', color: '#ffd9a8', bg: ['#5a4a2c', '#241c10'],
    text: 'Deal <b>3</b> damage <b>4 times</b> to random enemies.',
    fx: { dmgRandom: 3, hits: 4 } },
  venom_fang: { name: 'Venom Fang', cost: 2, type: 'attack', rarity: 'uncommon',
    motif: 'orchid', color: '#c98aff', bg: ['#4a245e', '#1c0a2c'],
    text: 'Deal <b>9</b> damage. Apply <b>6</b> Poison.',
    fx: { dmg: 9, poison: 6 }, target: 'enemy' },
  amber_spear: { name: 'Amber Spear', cost: 2, type: 'attack', rarity: 'uncommon',
    motif: 'strike', color: '#eaa65c', bg: ['#6b4214', '#2c1a06'],
    text: 'Deal <b>14</b> damage. Draw <b>1</b> card.',
    fx: { dmg: 14, draw: 1 }, target: 'enemy' },
  widow_bite: { name: 'Widow Bite', cost: 1, type: 'attack', rarity: 'common',
    motif: 'drain', color: '#ff7a6b', bg: ['#5e1e24', '#2c0a0e'],
    text: 'Deal <b>5</b> damage. Apply <b>5</b> Poison.',
    fx: { dmg: 5, poison: 5 }, target: 'enemy' },
  pruning_shears: { name: 'Pruning Shears', cost: 1, type: 'attack', rarity: 'common',
    motif: 'strike', color: '#c9d6ce', bg: ['#3d4a44', '#141c18'],
    text: 'Deal <b>6</b> damage. Draw <b>1</b> card.',
    fx: { dmg: 6, draw: 1 }, target: 'enemy' },
  spore_lance: { name: 'Spore Lance', cost: 1, type: 'attack', rarity: 'common',
    motif: 'spore', color: '#b6e35b', bg: ['#445e1e', '#1a240a'],
    text: 'Apply <b>8</b> Poison.', fx: { poison: 8 }, target: 'enemy' },
  cataclysm_bloom: { name: 'Cataclysm Bloom', cost: 3, type: 'attack', rarity: 'rare',
    motif: 'sun', color: '#ffb3a7', bg: ['#6b2414', '#2c0e06'],
    text: 'Deal <b>18</b> damage and apply <b>4</b> Poison to ALL enemies. Exhaust.',
    fx: { dmgAll: 18, poisonAll: 4 }, exhaust: true },
  thorn_volley: { name: 'Thorn Volley', cost: 2, type: 'attack', rarity: 'uncommon',
    motif: 'snare', color: '#b6e35b', bg: ['#3a5a24', '#16240e'],
    text: 'Deal <b>5</b> damage to ALL enemies <b>twice</b>.',
    fx: { dmgAll: 5, hits: 2 } },

  /* ----- expansion pool: defense ----- */
  moss_wall: { name: 'Moss Wall', cost: 1, type: 'defense', rarity: 'common',
    motif: 'shield', color: '#8fe388', bg: ['#245a34', '#0c2414'],
    text: 'Gain <b>10</b> Block.', fx: { block: 10 } },
  crystal_bark: { name: 'Crystal Bark', cost: 2, type: 'defense', rarity: 'uncommon',
    motif: 'crystal', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'],
    text: 'Gain <b>18</b> Block.', fx: { block: 18 } },
  petal_veil: { name: 'Petal Veil', cost: 1, type: 'defense', rarity: 'common',
    motif: 'petals', color: '#ffabd6', bg: ['#5e2c4a', '#2c1020'],
    text: 'Gain <b>7</b> Block. Draw <b>1</b> card.', fx: { block: 7, draw: 1 } },
  root_bastion: { name: 'Root Bastion', cost: 2, type: 'defense', rarity: 'uncommon',
    motif: 'armor', color: '#eaa65c', bg: ['#5a421e', '#241a08'],
    text: 'Gain <b>13</b> Block. Heal ALL plants <b>4</b> HP.',
    fx: { block: 13, mend: 4 } },
  amber_aegis: { name: 'Amber Aegis', cost: 2, type: 'defense', rarity: 'rare',
    motif: 'lantern', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'],
    text: 'Gain <b>20</b> Block and <b>1</b> Strength.',
    fx: { block: 20, strength: 1 } },
  dew_shield: { name: 'Dew Shield', cost: 0, type: 'defense', rarity: 'common',
    motif: 'pulse', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'],
    text: 'Gain <b>4</b> Block.', fx: { block: 4 } },
  thorn_armor: { name: 'Thorn Armor', cost: 1, type: 'defense', rarity: 'uncommon',
    motif: 'armor', color: '#b6e35b', bg: ['#3a5a24', '#16240e'],
    text: 'Gain <b>9</b> Block. ALL enemies lose <b>1</b> Strength.',
    fx: { block: 9, weakenAll: 1 } },

  /* ----- expansion pool: seeds ----- */
  ember_fern: { name: 'Ember Fern', cost: 1, type: 'seed', rarity: 'common',
    motif: 'sun', color: '#ff9a7a', bg: ['#5e2e1e', '#2c120a'],
    text: 'Plant. Harvest: deal <b>6 / 11 / 19</b> damage to ALL enemies.',
    plant: { kind: 'dmgAll', values: [6, 11, 19], hue: '#ff9a7a' }, target: 'lane' },
  frost_lily: { name: 'Frost Lily', cost: 2, type: 'seed', rarity: 'uncommon',
    motif: 'moon', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'],
    text: 'Plant. Harvest: gain <b>9 / 15 / 24</b> Block.',
    plant: { kind: 'block', values: [9, 15, 24], hue: '#a8d8ff' }, target: 'lane' },
  glowcap: { name: 'Glowcap', cost: 1, type: 'seed', rarity: 'uncommon',
    motif: 'spore', color: '#75f2b5', bg: ['#1e5a44', '#0a241a'],
    text: 'Plant. Harvest: gain <b>1 / 1 / 2</b> Energy.',
    plant: { kind: 'energy', values: [1, 1, 2], hue: '#75f2b5' }, target: 'lane' },
  dream_moss: { name: 'Dream Moss', cost: 1, type: 'seed', rarity: 'uncommon',
    motif: 'pulse', color: '#d8c9ff', bg: ['#3a2c5a', '#150e2c'],
    text: 'Plant. Harvest: draw <b>1 / 2 / 3</b> cards.',
    plant: { kind: 'draw', values: [1, 2, 3], hue: '#d8c9ff' }, target: 'lane' },
  war_root: { name: 'War Root', cost: 1, type: 'seed', rarity: 'uncommon',
    motif: 'crown', color: '#ffb3a7', bg: ['#5e2e1e', '#2c120a'],
    text: 'Plant. Harvest: gain <b>1 / 2 / 3</b> Strength.',
    plant: { kind: 'strength', values: [1, 2, 3], hue: '#ffb3a7' }, target: 'lane' },
  honey_bloom: { name: 'Honey Bloom', cost: 2, type: 'seed', rarity: 'uncommon',
    motif: 'lantern', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'],
    text: 'Plant. Harvest: heal <b>6 / 11 / 18</b> HP.',
    plant: { kind: 'heal', values: [6, 11, 18], hue: '#ffe9a8' }, target: 'lane' },
  acid_ivy: { name: 'Acid Ivy', cost: 2, type: 'seed', rarity: 'uncommon',
    motif: 'vine', color: '#b6e35b', bg: ['#2e5a1e', '#10240a'],
    text: 'Plant. Harvest: apply <b>5 / 9 / 15</b> Poison to ALL enemies.',
    plant: { kind: 'poisonAll', values: [5, 9, 15], hue: '#b6e35b' }, target: 'lane' },
  star_orchid: { name: 'Star Orchid', cost: 2, type: 'seed', rarity: 'rare',
    motif: 'orchid', color: '#ffd9ec', bg: ['#6b2c52', '#30101f'],
    text: 'Plant. Harvest: deal <b>8 / 15 / 26</b> damage and heal <b>half</b>.',
    plant: { kind: 'drain', values: [8, 15, 26], hue: '#ffd9ec' }, target: 'lane' },
  lantern_seed: { name: 'Lantern Seed', cost: 2, type: 'seed', rarity: 'common',
    motif: 'lantern', color: '#eaa65c', bg: ['#6b4214', '#2c1a06'],
    text: 'Plant. Harvest: deal <b>7 / 13 / 22</b> damage.',
    plant: { kind: 'dmg', values: [7, 13, 22], hue: '#eaa65c' }, target: 'lane' },

  /* ----- expansion pool: harvest ----- */
  early_reaping: { name: 'Early Reaping', cost: 0, type: 'harvest', rarity: 'common',
    motif: 'harvest', color: '#d9b86c', bg: ['#5a4a1e', '#241c08'],
    text: 'Harvest ALL plants now. Draw <b>1</b> card.',
    fx: { harvestAll: 0, draw: 1 } },
  harvest_festival: { name: 'Harvest Festival', cost: 2, type: 'harvest', rarity: 'rare',
    motif: 'crown', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'],
    text: 'Harvest ALL plants now. Each pays <b>+6</b> extra. Gain <b>1</b> Energy.',
    fx: { harvestAll: 6, energy: 1 } },
  scythe_moon: { name: 'Scythe Moon', cost: 1, type: 'harvest', rarity: 'uncommon',
    motif: 'moon', color: '#d8c9ff', bg: ['#3a2c5a', '#150e2c'],
    text: 'Harvest ALL plants now. Each pays <b>+2</b> extra. Gain <b>8</b> Block.',
    fx: { harvestAll: 2, block: 8 } },
  gather_light: { name: 'Gather Light', cost: 1, type: 'harvest', rarity: 'common',
    motif: 'lantern', color: '#75f2b5', bg: ['#1e5a44', '#0a241a'],
    text: 'Heal ALL plants <b>6</b> HP. Draw <b>1</b> card.',
    fx: { mend: 6, draw: 1 } },

  /* ----- expansion pool: utility ----- */
  photosynthesis: { name: 'Photosynthesis', cost: 1, type: 'utility', rarity: 'uncommon',
    motif: 'sun', color: '#b6e35b', bg: ['#3a5a24', '#16240e'],
    text: 'Gain <b>2</b> Energy. Exhaust.', fx: { energy: 2 }, exhaust: true },
  seed_vault: { name: 'Seed Vault', cost: 2, type: 'utility', rarity: 'uncommon',
    motif: 'seed', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'],
    text: 'Draw <b>3</b> cards.', fx: { draw: 3 } },
  compost: { name: 'Compost', cost: 1, type: 'utility', rarity: 'common',
    motif: 'harvest', color: '#eaa65c', bg: ['#5a421e', '#241a08'],
    text: 'Gain <b>15</b> essence. Draw <b>1</b> card.',
    fx: { essence: 15, draw: 1 } },
  moonlit_rain: { name: 'Moonlit Rain', cost: 2, type: 'utility', rarity: 'uncommon',
    motif: 'wave', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'],
    text: 'Heal <b>10</b> HP. Advance ALL plants <b>1</b> stage.',
    fx: { heal: 10, advanceAll: 1 } },
  pollinate: { name: 'Pollinate', cost: 2, type: 'utility', rarity: 'uncommon',
    motif: 'pollen', color: '#e8d44d', bg: ['#5a5214', '#242006'],
    text: 'Gain <b>1</b> Strength. Draw <b>2</b> cards.',
    fx: { strength: 1, draw: 2 } },
  terrarium: { name: 'Terrarium', cost: 1, type: 'utility', rarity: 'common',
    motif: 'crystal', color: '#75f2b5', bg: ['#1e5a44', '#0a241a'],
    text: 'Heal ALL plants <b>8</b> HP. Gain <b>6</b> Block.',
    fx: { mend: 8, block: 6 } },
  wild_rite: { name: 'Wild Rite', cost: 2, type: 'utility', rarity: 'rare',
    motif: 'crown', color: '#ffb3a7', bg: ['#5e2e1e', '#2c120a'],
    text: 'Gain <b>3</b> Strength. Exhaust.', fx: { strength: 3 }, exhaust: true },
  second_spring: { name: 'Second Spring', cost: 2, type: 'utility', rarity: 'rare',
    motif: 'wave', color: '#8fe388', bg: ['#245a34', '#0c2414'],
    text: 'Heal <b>16</b> HP. Exhaust.', fx: { heal: 16 }, exhaust: true },
  spore_wind: { name: 'Spore Wind', cost: 0, type: 'utility', rarity: 'common',
    motif: 'moth', color: '#d8c9ff', bg: ['#3a2c5a', '#150e2c'],
    text: 'Draw <b>1</b> card. Gain <b>1</b> Energy. Exhaust.',
    fx: { draw: 1, energy: 1 }, exhaust: true },
};
/* ----- scale pool: 52 more cards, synergy with archetypes, Overgrowth,
   harvest chains and seasons. Same fx codes, resolved by combat.js. ----- */
Object.assign(CARDS, {
  /* attacks */
  needle_rain: { name: 'Needle Rain', cost: 2, type: 'attack', rarity: 'uncommon', motif: 'snare', color: '#b6e35b', bg: ['#3a5a24', '#16240e'], text: 'Deal <b>4</b> damage to ALL enemies <b>3 times</b>.', fx: { dmgAll: 4, hits: 3 } },
  ember_maul: { name: 'Ember Maul', cost: 3, type: 'attack', rarity: 'rare', motif: 'sun', color: '#ffb3a7', bg: ['#6b2414', '#2c0e06'], text: 'Deal <b>26</b> damage.', fx: { dmg: 26 }, target: 'enemy' },
  frostbite_vine: { name: 'Frostbite Vine', cost: 1, type: 'attack', rarity: 'common', motif: 'wave', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'], text: 'Deal <b>7</b> damage. Enemy loses <b>2</b> Strength.', fx: { dmg: 7, weaken: 2 }, target: 'enemy' },
  spore_detonation: { name: 'Spore Detonation', cost: 2, type: 'attack', rarity: 'uncommon', motif: 'spore', color: '#c98aff', bg: ['#4a245e', '#1c0a2c'], text: 'Deal <b>10</b> damage to ALL enemies. Apply <b>3</b> Poison to ALL.', fx: { dmgAll: 10, poisonAll: 3 } },
  thorn_cyclone: { name: 'Thorn Cyclone', cost: 2, type: 'attack', rarity: 'rare', motif: 'petals', color: '#ffabd6', bg: ['#5e2c4a', '#2c1020'], text: 'Deal <b>5</b> damage <b>5 times</b> to random enemies.', fx: { dmgRandom: 5, hits: 5 } },
  root_lance: { name: 'Root Lance', cost: 1, type: 'attack', rarity: 'common', motif: 'strike', color: '#8fe388', bg: ['#2c5a2e', '#0e2410'], text: 'Deal <b>10</b> damage.', fx: { dmg: 10 }, target: 'enemy' },
  venom_rain: { name: 'Venom Rain', cost: 2, type: 'attack', rarity: 'uncommon', motif: 'wave', color: '#b6e35b', bg: ['#2e5a1e', '#10240a'], text: 'Apply <b>7</b> Poison to ALL enemies.', fx: { poisonAll: 7 } },
  sapping_bite: { name: 'Sapping Bite', cost: 1, type: 'attack', rarity: 'common', motif: 'drain', color: '#ff7a6b', bg: ['#5e1e24', '#2c0a0e'], text: 'Deal <b>8</b> damage. Heal <b>half</b> the damage dealt.', fx: { dmg: 8, drain: true }, target: 'enemy' },
  crystal_volley: { name: 'Crystal Volley', cost: 2, type: 'attack', rarity: 'uncommon', motif: 'crystal', color: '#c9ffe2', bg: ['#2c5a4e', '#0e2420'], text: 'Deal <b>7</b> damage <b>twice</b>.', fx: { dmg: 7, hits: 2 }, target: 'enemy' },
  lantern_burst: { name: 'Lantern Burst', cost: 1, type: 'attack', rarity: 'common', motif: 'lantern', color: '#eaa65c', bg: ['#6b4214', '#2c1a06'], text: 'Deal <b>6</b> damage to ALL enemies.', fx: { dmgAll: 6 } },
  grave_pollen: { name: 'Grave Pollen', cost: 1, type: 'attack', rarity: 'uncommon', motif: 'pollen', color: '#e8d44d', bg: ['#5a5214', '#242006'], text: 'Apply <b>10</b> Poison. Draw <b>1</b> card.', fx: { poison: 10, draw: 1 }, target: 'enemy' },
  heartwood_cleaver: { name: 'Heartwood Cleaver', cost: 2, type: 'attack', rarity: 'uncommon', motif: 'strike', color: '#ffd9a8', bg: ['#5a3d1e', '#241708'], text: 'Deal <b>15</b> damage. Gain <b>6</b> Block.', fx: { dmg: 15, block: 6 }, target: 'enemy' },
  /* defense */
  iron_canopy: { name: 'Iron Canopy', cost: 2, type: 'defense', rarity: 'uncommon', motif: 'armor', color: '#c9d6ce', bg: ['#3d4a44', '#141c18'], text: 'Gain <b>16</b> Block. Heal ALL plants <b>3</b> HP.', fx: { block: 16, mend: 3 } },
  mist_veil: { name: 'Mist Veil', cost: 1, type: 'defense', rarity: 'common', motif: 'wave', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'], text: 'Gain <b>9</b> Block. ALL enemies lose <b>1</b> Strength.', fx: { block: 9, weakenAll: 1 } },
  amber_wall: { name: 'Amber Wall', cost: 3, type: 'defense', rarity: 'rare', motif: 'lantern', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'], text: 'Gain <b>28</b> Block.', fx: { block: 28 } },
  petal_guard: { name: 'Petal Guard', cost: 0, type: 'defense', rarity: 'common', motif: 'petals', color: '#ffabd6', bg: ['#5e2c4a', '#2c1020'], text: 'Gain <b>5</b> Block. Exhaust.', fx: { block: 5 }, exhaust: true },
  root_shield: { name: 'Root Shield', cost: 1, type: 'defense', rarity: 'common', motif: 'shield', color: '#8fe388', bg: ['#245a34', '#0c2414'], text: 'Gain <b>8</b> Block. Heal ALL plants <b>4</b> HP.', fx: { block: 8, mend: 4 } },
  crystal_ward: { name: 'Crystal Ward', cost: 2, type: 'defense', rarity: 'uncommon', motif: 'crystal', color: '#75f2b5', bg: ['#1e5a44', '#0a241a'], text: 'Gain <b>14</b> Block. Draw <b>1</b> card.', fx: { block: 14, draw: 1 } },
  thorn_bulwark: { name: 'Thorn Bulwark', cost: 2, type: 'defense', rarity: 'rare', motif: 'armor', color: '#b6e35b', bg: ['#3a5a24', '#16240e'], text: 'Gain <b>15</b> Block and <b>2</b> Strength.', fx: { block: 15, strength: 2 } },
  dew_veil: { name: 'Dew Veil', cost: 1, type: 'defense', rarity: 'common', motif: 'pulse', color: '#75f2b5', bg: ['#1e5a44', '#0a241a'], text: 'Gain <b>6</b> Block. Heal <b>4</b> HP.', fx: { block: 6, heal: 4 } },
  /* seeds */
  ember_orchid: { name: 'Ember Orchid', cost: 2, type: 'seed', rarity: 'uncommon', motif: 'orchid', color: '#ff9a7a', bg: ['#5e2e1e', '#2c120a'], text: 'Plant. Harvest: deal <b>9 / 16 / 27</b> damage.', plant: { kind: 'dmg', values: [9, 16, 27], hue: '#ff9a7a' }, target: 'lane' },
  frost_fern: { name: 'Frost Fern', cost: 1, type: 'seed', rarity: 'common', motif: 'wave', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'], text: 'Plant. Harvest: deal <b>5 / 10 / 18</b> damage to ALL enemies.', plant: { kind: 'dmgAll', values: [5, 10, 18], hue: '#a8d8ff' }, target: 'lane' },
  blood_rose: { name: 'Blood Rose', cost: 2, type: 'seed', rarity: 'rare', motif: 'petals', color: '#ff7a6b', bg: ['#5e1e24', '#2c0a0e'], text: 'Plant. Harvest: deal <b>11 / 19 / 32</b> damage and heal <b>half</b>.', plant: { kind: 'drain', values: [11, 19, 32], hue: '#ff7a6b' }, target: 'lane' },
  sun_moss: { name: 'Sun Moss', cost: 1, type: 'seed', rarity: 'common', motif: 'sun', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'], text: 'Plant. Harvest: heal <b>5 / 9 / 16</b> HP.', plant: { kind: 'heal', values: [5, 9, 16], hue: '#ffe9a8' }, target: 'lane' },
  void_cap: { name: 'Void Cap', cost: 2, type: 'seed', rarity: 'uncommon', motif: 'spore', color: '#c98aff', bg: ['#4a245e', '#1c0a2c'], text: 'Plant. Harvest: apply <b>6 / 10 / 17</b> Poison to ALL enemies.', plant: { kind: 'poisonAll', values: [6, 10, 17], hue: '#c98aff' }, target: 'lane' },
  iron_blossom: { name: 'Iron Blossom', cost: 2, type: 'seed', rarity: 'uncommon', motif: 'shield', color: '#c9d6ce', bg: ['#3d4a44', '#141c18'], text: 'Plant. Harvest: gain <b>10 / 17 / 27</b> Block.', plant: { kind: 'block', values: [10, 17, 27], hue: '#c9d6ce' }, target: 'lane' },
  storm_seed: { name: 'Storm Seed', cost: 1, type: 'seed', rarity: 'uncommon', motif: 'crystal', color: '#75f2b5', bg: ['#1e5a44', '#0a241a'], text: 'Plant. Harvest: gain <b>1 / 2 / 2</b> Energy.', plant: { kind: 'energy', values: [1, 2, 2], hue: '#75f2b5' }, target: 'lane' },
  oracle_vine: { name: 'Oracle Vine', cost: 2, type: 'seed', rarity: 'rare', motif: 'vine', color: '#d8c9ff', bg: ['#3a2c5a', '#150e2c'], text: 'Plant. Harvest: draw <b>2 / 3 / 4</b> cards.', plant: { kind: 'draw', values: [2, 3, 4], hue: '#d8c9ff' }, target: 'lane' },
  war_blossom: { name: 'War Blossom', cost: 2, type: 'seed', rarity: 'rare', motif: 'crown', color: '#ffb3a7', bg: ['#5e2e1e', '#2c120a'], text: 'Plant. Harvest: gain <b>2 / 3 / 4</b> Strength.', plant: { kind: 'strength', values: [2, 3, 4], hue: '#ffb3a7' }, target: 'lane' },
  amber_lily: { name: 'Amber Lily', cost: 1, type: 'seed', rarity: 'common', motif: 'lantern', color: '#eaa65c', bg: ['#6b4214', '#2c1a06'], text: 'Plant. Harvest: deal <b>6 / 12 / 20</b> damage.', plant: { kind: 'dmg', values: [6, 12, 20], hue: '#eaa65c' }, target: 'lane' },
  night_shade: { name: 'Night Shade', cost: 1, type: 'seed', rarity: 'common', motif: 'moon', color: '#d8c9ff', bg: ['#3a2c5a', '#150e2c'], text: 'Plant. Harvest: apply <b>4 / 8 / 14</b> Poison to ALL enemies.', plant: { kind: 'poisonAll', values: [4, 8, 14], hue: '#d8c9ff' }, target: 'lane' },
  heart_seed: { name: 'Heart Seed', cost: 3, type: 'seed', rarity: 'rare', motif: 'seed', color: '#ffd9ec', bg: ['#6b2c52', '#30101f'], text: 'Plant. Harvest: deal <b>12 / 21 / 34</b> damage to ALL enemies.', plant: { kind: 'dmgAll', values: [12, 21, 34], hue: '#ffd9ec' }, target: 'lane' },
  /* harvest */
  chain_reaping: { name: 'Chain Reaping', cost: 1, type: 'harvest', rarity: 'uncommon', motif: 'harvest', color: '#d9b86c', bg: ['#5a4a1e', '#241c08'], text: 'Harvest ALL plants now. Each pays <b>+3</b> extra. Draw <b>1</b>.', fx: { harvestAll: 3, draw: 1 } },
  overgrowth_rite: { name: 'Overgrowth Rite', cost: 2, type: 'harvest', rarity: 'rare', motif: 'crown', color: '#b6e35b', bg: ['#2e5a24', '#12240c'], text: 'Advance ALL plants <b>1</b> stage. Gain <b>1</b> Strength.', fx: { advanceAll: 1, strength: 1 } },
  golden_harvest: { name: 'Golden Harvest', cost: 2, type: 'harvest', rarity: 'uncommon', motif: 'lantern', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'], text: 'Harvest ALL plants now. Gain <b>25</b> essence.', fx: { harvestAll: 0, essence: 25 } },
  swift_scythe: { name: 'Swift Scythe', cost: 0, type: 'harvest', rarity: 'common', motif: 'moon', color: '#c9d6ce', bg: ['#3d4a44', '#141c18'], text: 'Harvest ALL plants now. Exhaust.', fx: { harvestAll: 1 }, exhaust: true },
  bloom_surge: { name: 'Bloom Surge', cost: 1, type: 'harvest', rarity: 'uncommon', motif: 'flask', color: '#75f2b5', bg: ['#1e5a44', '#0a241a'], text: 'Advance one plant to <b>BLOOM</b>. Draw <b>2</b> cards.', fx: { bloomOne: true, draw: 2 }, target: 'plant' },
  tend_garden: { name: 'Tend Garden', cost: 1, type: 'harvest', rarity: 'common', motif: 'pulse', color: '#8fe388', bg: ['#245a34', '#0c2414'], text: 'Heal ALL plants <b>10</b> HP. Advance ALL plants <b>1</b> stage.', fx: { mend: 10, advanceAll: 1 } },
  /* utility */
  rain_calling: { name: 'Rain Calling', cost: 1, type: 'utility', rarity: 'uncommon', motif: 'wave', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'], text: 'Advance ALL plants <b>1</b> stage. Heal <b>5</b> HP.', fx: { advanceAll: 1, heal: 5 } },
  drought_pact: { name: 'Drought Pact', cost: 1, type: 'utility', rarity: 'uncommon', motif: 'sun', color: '#eaa65c', bg: ['#6b4214', '#2c1a06'], text: 'Gain <b>2</b> Strength. Draw <b>1</b> card.', fx: { strength: 2, draw: 1 } },
  spore_communion: { name: 'Spore Communion', cost: 2, type: 'utility', rarity: 'rare', motif: 'spore', color: '#c98aff', bg: ['#4a245e', '#1c0a2c'], text: 'Apply <b>5</b> Poison to ALL enemies. Draw <b>2</b> cards.', fx: { poisonAll: 5, draw: 2 } },
  deep_roots: { name: 'Deep Roots', cost: 2, type: 'utility', rarity: 'uncommon', motif: 'snare', color: '#8fe388', bg: ['#2c5a2e', '#0e2410'], text: 'Gain <b>12</b> Block. Heal ALL plants <b>6</b> HP.', fx: { block: 12, mend: 6 } },
  essence_bloom: { name: 'Essence Bloom', cost: 1, type: 'utility', rarity: 'common', motif: 'flask', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'], text: 'Gain <b>30</b> essence. Exhaust.', fx: { essence: 30 }, exhaust: true },
  swift_growth: { name: 'Swift Growth', cost: 0, type: 'utility', rarity: 'common', motif: 'vine', color: '#75f2b5', bg: ['#1e5a38', '#0a2414'], text: 'Advance ALL plants <b>1</b> stage. Exhaust.', fx: { advanceAll: 1 }, exhaust: true },
  moth_guidance: { name: 'Moth Guidance', cost: 1, type: 'utility', rarity: 'common', motif: 'moth', color: '#ffd9a8', bg: ['#5a4a2c', '#241c10'], text: 'Draw <b>2</b> cards. Gain <b>4</b> Block.', fx: { draw: 2, block: 4 } },
  verdant_surge: { name: 'Verdant Surge', cost: 3, type: 'utility', rarity: 'rare', motif: 'crown', color: '#b6e35b', bg: ['#2e5a24', '#12240c'], text: 'Gain <b>2</b> Energy. Draw <b>2</b> cards. Exhaust.', fx: { energy: 2, draw: 2 }, exhaust: true },
  second_bloom: { name: 'Second Bloom', cost: 2, type: 'utility', rarity: 'rare', motif: 'petals', color: '#ffabd6', bg: ['#5e2c4a', '#2c1020'], text: 'Heal <b>12</b> HP. Advance ALL plants <b>1</b> stage. Exhaust.', fx: { heal: 12, advanceAll: 1 }, exhaust: true },
  thorn_meditation: { name: 'Thorn Meditation', cost: 1, type: 'utility', rarity: 'common', motif: 'armor', color: '#b6e35b', bg: ['#3a5a24', '#16240e'], text: 'Gain <b>1</b> Strength. Gain <b>7</b> Block.', fx: { strength: 1, block: 7 } },
  spore_siphon: { name: 'Spore Siphon', cost: 1, type: 'utility', rarity: 'uncommon', motif: 'drain', color: '#c98aff', bg: ['#4a245e', '#1c0a2c'], text: 'Apply <b>6</b> Poison. Heal <b>6</b> HP.', fx: { poison: 6, heal: 6 }, target: 'enemy' },
  canopy_light: { name: 'Canopy Light', cost: 2, type: 'utility', rarity: 'uncommon', motif: 'lantern', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'], text: 'Draw <b>3</b> cards. Gain <b>6</b> Block.', fx: { draw: 3, block: 6 } },
  wild_seeds: { name: 'Wild Seeds', cost: 1, type: 'utility', rarity: 'common', motif: 'seed', color: '#8fe388', bg: ['#245a34', '#0c2414'], text: 'Draw <b>1</b> card. Gain <b>1</b> Energy.', fx: { draw: 1, energy: 1 } },
  ancient_rite: { name: 'Ancient Rite', cost: 3, type: 'utility', rarity: 'rare', motif: 'crown', color: '#ffd9ec', bg: ['#6b2c52', '#30101f'], text: 'Gain <b>4</b> Strength. Exhaust.', fx: { strength: 4 }, exhaust: true },
});
/* ----- school variants: 7 schools x 12 forms = 84 more cards.
   Each school has its own colour, motif, plant kind and rider effect,
   each form its own cost curve, so every variant plays differently and
   supports an archetype, Overgrowth, chains or a season. ----- */
const CARD_SCHOOLS = [
  { id: 'ember', name: 'Ember', motif: 'sun', color: '#ff9a7a', bg: ['#5e2e1e', '#2c120a'],
    plant: 'dmgAll', rider: 'dmg', power: 2 },
  { id: 'frost', name: 'Frost', motif: 'wave', color: '#a8d8ff', bg: ['#2c4a6b', '#0e1c2c'],
    plant: 'block', rider: 'weaken', power: 1 },
  { id: 'venom', name: 'Venom', motif: 'orchid', color: '#c98aff', bg: ['#4a245e', '#1c0a2c'],
    plant: 'poisonAll', rider: 'poison', power: 2 },
  { id: 'thorn', name: 'Thorn', motif: 'snare', color: '#b6e35b', bg: ['#3a5a24', '#16240e'],
    plant: 'dmg', rider: 'weaken', power: 2 },
  { id: 'bloom', name: 'Bloom', motif: 'petals', color: '#ffabd6', bg: ['#5e2c4a', '#2c1020'],
    plant: 'heal', rider: 'heal', power: 1 },
  { id: 'spore', name: 'Spore', motif: 'spore', color: '#75f2b5', bg: ['#1e5a44', '#0a241a'],
    plant: 'draw', rider: 'draw', power: 1 },
  { id: 'crystal', name: 'Crystal', motif: 'crystal', color: '#c9ffe2', bg: ['#2c5a4e', '#0e2420'],
    plant: 'energy', rider: 'block', power: 1 },
];
const PLANT_KIND_TEXT = {
  dmg: v => `deal <b>${v.join(' / ')}</b> damage`,
  dmgAll: v => `deal <b>${v.join(' / ')}</b> damage to ALL enemies`,
  block: v => `gain <b>${v.join(' / ')}</b> Block`,
  heal: v => `heal <b>${v.join(' / ')}</b> HP`,
  poisonAll: v => `apply <b>${v.join(' / ')}</b> Poison to ALL enemies`,
  draw: v => `draw <b>${v.join(' / ')}</b> cards`,
  energy: v => `gain <b>${v.join(' / ')}</b> Energy`,
};
function schoolRider(school, scale) {
  if (school.rider === 'dmg') return { fx: { dmg: 3 + scale }, text: `Deal <b>${3 + scale}</b> damage.` };
  if (school.rider === 'poison') return { fx: { poison: 3 + scale }, text: `Apply <b>${3 + scale}</b> Poison.` };
  if (school.rider === 'weaken') return { fx: { weaken: 1 + (scale > 1 ? 1 : 0) }, text: `Enemy loses <b>${1 + (scale > 1 ? 1 : 0)}</b> Strength.` };
  if (school.rider === 'heal') return { fx: { heal: 3 + scale }, text: `Heal <b>${3 + scale}</b> HP.` };
  if (school.rider === 'draw') return { fx: { draw: 1 }, text: 'Draw <b>1</b> card.' };
  return { fx: { block: 4 + scale }, text: `Gain <b>${4 + scale}</b> Block.` };
}
CARD_SCHOOLS.forEach((school, si) => {
  const p = school.power, base = { motif: school.motif, color: school.color, bg: school.bg };
  const plantValues = school.plant === 'draw' || school.plant === 'energy'
    ? [1, 2, 3] : [5 + p, 10 + p * 2, 17 + p * 3];
  const rider = schoolRider(school, p);
  const forms = [
    { form: 'strike', name: 'Strike', cost: 1, type: 'attack', rarity: 'common', target: 'enemy',
      text: `Deal <b>${8 + p}</b> damage. ${rider.text}`,
      fx: { ...rider.fx, dmg: 8 + p + (rider.fx.dmg || 0) } },
    { form: 'barrage', name: 'Barrage', cost: 2, type: 'attack', rarity: 'uncommon',
      text: `Deal <b>${7 + p}</b> damage to ALL enemies.`,
      fx: { dmgAll: 7 + p } },
    { form: 'fang', name: 'Fang', cost: 1, type: 'attack', rarity: 'common', target: 'enemy',
      text: `Deal <b>${5 + p}</b> damage <b>twice</b>.`,
      fx: { dmg: 5 + p, hits: 2 } },
    { form: 'ward', name: 'Ward', cost: 1, type: 'defense', rarity: 'common',
      text: `Gain <b>${9 + p}</b> Block. Heal ALL plants <b>2</b> HP.`,
      fx: { block: 9 + p, mend: 2 } },
    { form: 'veil', name: 'Veil', cost: 2, type: 'defense', rarity: 'uncommon',
      text: `Gain <b>${14 + p}</b> Block. Draw <b>1</b> card.`,
      fx: { block: 14 + p, draw: 1 } },
    { form: 'seed', name: 'Seed', cost: 1, type: 'seed', rarity: 'common', target: 'lane',
      text: `Plant. Harvest: ${PLANT_KIND_TEXT[school.plant](plantValues)}.`,
      plant: { kind: school.plant, values: plantValues, hue: school.color } },
    { form: 'elder_seed', name: 'Elder Seed', cost: 2, type: 'seed', rarity: 'rare', target: 'lane',
      text: `Plant. Harvest: ${PLANT_KIND_TEXT[school.plant](
        plantValues.map(v => school.plant === 'draw' || school.plant === 'energy' ? v + 1 : v + 6))}.`,
      plant: { kind: school.plant,
        values: plantValues.map(v => school.plant === 'draw' || school.plant === 'energy' ? v + 1 : v + 6),
        hue: school.color } },
    { form: 'reaping', name: 'Reaping', cost: 1, type: 'harvest', rarity: 'uncommon',
      text: `Harvest ALL plants now. Each pays <b>+${2 + (si % 3)}</b> extra.`,
      fx: { harvestAll: 2 + (si % 3) } },
    { form: 'rite', name: 'Rite', cost: 2, type: 'utility', rarity: 'uncommon',
      text: 'Advance ALL plants <b>1</b> stage. Draw <b>1</b> card.',
      fx: { advanceAll: 1, draw: 1 } },
    { form: 'surge', name: 'Surge', cost: 1, type: 'utility', rarity: 'common', exhaust: true,
      text: 'Gain <b>1</b> Energy. Draw <b>1</b> card. Exhaust.',
      fx: { energy: 1, draw: 1 } },
    { form: 'mend', name: 'Mend', cost: 1, type: 'utility', rarity: 'common',
      text: `Heal <b>${5 + p}</b> HP. Heal ALL plants <b>5</b> HP.`,
      fx: { heal: 5 + p, mend: 5 } },
    { form: 'nova', name: 'Nova', cost: 3, type: 'attack', rarity: 'rare', exhaust: true,
      text: `Deal <b>${16 + p * 2}</b> damage to ALL enemies. Exhaust.`,
      fx: { dmgAll: 16 + p * 2 } },
  ];
  forms.forEach(f => {
    let id = school.id + '_' + f.form;
    if (CARDS[id]) id = id + '_school';
    const taken = Object.values(CARDS).some(c => c.name === school.name + ' ' + f.name);
    CARDS[id] = { ...base, name: school.name + ' ' + f.name + (taken ? ' II' : ''),
      cost: f.cost, type: f.type, rarity: f.rarity, text: f.text,
      ...(f.fx ? { fx: f.fx } : {}), ...(f.plant ? { plant: f.plant } : {}),
      ...(f.target ? { target: f.target } : {}), ...(f.exhaust ? { exhaust: true } : {}) };
  });
});
/* Archetype signature cards: only in that archetype's starter deck. */
CARDS.thornwall = { name: 'Thornwall', cost: 1, type: 'defense', rarity: 'starter',
  motif: 'armor', color: '#b6e35b', bg: ['#3a5a24', '#16240e'],
  text: 'Gain <b>9</b> Block. ALL enemies lose <b>1</b> Strength.',
  fx: { block: 9, weakenAll: 1 } };
CARDS.dawn_bloom = { name: 'Dawn Bloom', cost: 1, type: 'utility', rarity: 'starter',
  motif: 'sun', color: '#ffe9a8', bg: ['#6b5a24', '#2c240c'],
  text: 'Heal <b>3</b> HP. Advance ALL plants <b>1</b> stage.',
  fx: { heal: 3, advanceAll: 1 } };
CARDS.spore_bloom = { name: 'Spore Bloom', cost: 1, type: 'attack', rarity: 'starter',
  motif: 'spore', color: '#c98aff', bg: ['#4a245e', '#1c0a2c'],
  text: 'Apply <b>4</b> Poison to ALL enemies. Draw <b>1</b> card.',
  fx: { poisonAll: 4, draw: 1 } };

/* Three botanist archetypes: different opening decks, relics and play styles,
   so the first rooms of a run never feel the same twice. */
const ARCHETYPES = [
  { id: 'thorn_warden', name: 'THORN WARDEN', icon: '🌵', color: '#b6e35b',
    tagline: 'Damage first. Thorns answer every hit.',
    desc: 'Aggressive strikes, thorn seeds in every lane and a wall of bark. ' +
      'Ends fights fast before intents pile up.',
    relic: 'thorn_crown',
    showcase: ['thorn_seed', 'briar_lash', 'thornwall'],
    deck: ['botanical_strike', 'botanical_strike', 'thorn_seed', 'thorn_seed',
      'briar_lash', 'root_snare', 'glass_shard', 'barkguard', 'barkguard',
      'moss_wall', 'thornwall', 'green_pulse'] },
  { id: 'bloom_keeper', name: 'BLOOM KEEPER', icon: '🌸', color: '#ffabd6',
    tagline: 'Grow patiently. Harvest everything.',
    desc: 'Moonflowers, ironroots and early harvests. Out-heals the greenhouse ' +
      'while three lanes ripen into a finishing bloom.',
    relic: 'amber_dew',
    showcase: ['moonflower', 'ironroot', 'dawn_bloom'],
    deck: ['botanical_strike', 'botanical_strike', 'barkguard', 'moonflower',
      'root_snare', 'ironroot', 'ember_fern', 'green_pulse', 'wild_growth',
      'pruning_shears', 'dawn_bloom', 'petal_barrage'] },
  { id: 'spore_alchemist', name: 'SPORE ALCHEMIST', icon: '🍄', color: '#c98aff',
    tagline: 'Poison everything. Watch it melt.',
    desc: 'Venom orchids and spore clouds stack poison on the whole chamber, ' +
      'with compost and card draw to keep the brew flowing.',
    relic: 'spore_crown',
    showcase: ['venom_orchid', 'spore_burst', 'spore_bloom'],
    deck: ['botanical_strike', 'barkguard', 'venom_orchid', 'venom_orchid',
      'toxic_pollen', 'spore_burst', 'widow_bite', 'spore_lance',
      'green_pulse', 'dew_shield', 'spore_bloom', 'barkguard'] },
];
const STARTER_DECK = ARCHETYPES[0].deck;
const REWARD_POOL = Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'starter');

const RELICS = {
  amber_dew: { name: 'Amber Dew', text: 'Heal 4 HP after every victory.' },
  ancient_root: { name: 'Ancient Root', text: 'First plant each combat starts at SPROUT.' },
  glass_thorn: { name: 'Glass Thorn', text: 'First attack each combat deals +6 damage.' },
  moonstone_seed: { name: 'Moonstone Seed', text: 'All healing is +50%.' },
  spore_crown: { name: 'Spore Crown', text: 'Poison you apply is +2.' },
  verdant_core: { name: 'Verdant Core', text: 'Harvesting a BLOOM grants 1 Energy and draws 1.' },
  sun_lens: { name: 'Sun Lens', text: '+1 Energy on the first turn of each combat.' },
  rootward_totem: { name: 'Rootward Totem', text: 'Plants you grow have +4 HP.' },
  briar_charm: { name: 'Briar Charm', text: 'At the start of your turn, deal 2 damage to ALL enemies.' },
  seed_pouch: { name: 'Seed Pouch', text: 'Draw 1 extra card on the first turn of each combat.' },
  essence_prism: { name: 'Essence Prism', text: 'Victories grant +30% essence.' },
  golden_shears: { name: 'Golden Shears', text: 'Every harvest pays +3 extra.' },
  ember_heart: { name: 'Ember Heart', text: 'Your attacks deal +2 damage.' },
  rain_charm: { name: 'Rain Charm', text: 'Harvesting a plant heals you 2 HP.' },
  thorn_crown: { name: 'Thorn Crown', text: 'When a lane plant is struck, its attacker takes 4 damage.' },
  spore_sac: { name: 'Spore Sac', text: 'Poison on enemies ticks for +2 damage.' },
  amber_locket: { name: 'Amber Locket', text: 'Start each combat with 8 Block.' },
  dew_boots: { name: 'Dew Boots', text: 'Draw 1 extra card each turn after the first.' },
  root_lantern: { name: 'Root Lantern', text: 'Victories grant +15 essence.' },
  bloom_mirror: { name: 'Bloom Mirror', text: 'Harvesting a BLOOM or OVERGROWTH heals you 3 HP.' },
};
/* Relic variants: 16 more relics whose effects are descriptors read by
   combat.js hooks, each a different combination of real triggers. */
const RELIC_FX = {
  ember_sigil: { attackPlus: 1 }, frost_sigil: { startBlock: 6 },
  venom_sigil: { poisonTick: 1 }, thorn_sigil: { laneReflect: 3 },
  bloom_sigil: { harvestHeal: 1 }, spore_sigil: { victoryEssence: 10 },
  crystal_sigil: { firstEnergy: 1 }, root_sigil: { plantHp: 3 },
  ember_charm: { strengthStart: 1 }, frost_charm: { blockPerTurn: 3 },
  venom_charm: { poisonApply: 1 }, thorn_charm: { attackPlus: 1, laneReflect: 2 },
  bloom_charm: { healAfterVictory: 3 }, spore_charm: { drawFirst: 1 },
  crystal_charm: { harvestEnergy: 1 }, root_charm: { essenceMult: 1.2 },
};
Object.entries(RELIC_FX).forEach(([id, fx]) => {
  const label = id.replace(/_/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase());
  const parts = [];
  if (fx.attackPlus) parts.push(`attacks +${fx.attackPlus} damage`);
  if (fx.startBlock) parts.push(`start combat with ${fx.startBlock} Block`);
  if (fx.poisonTick) parts.push(`enemy Poison ticks +${fx.poisonTick}`);
  if (fx.laneReflect) parts.push(`lane attackers take ${fx.laneReflect} damage`);
  if (fx.harvestHeal) parts.push(`harvest heals ${fx.harvestHeal} HP`);
  if (fx.victoryEssence) parts.push(`victories +${fx.victoryEssence} essence`);
  if (fx.firstEnergy) parts.push(`+${fx.firstEnergy} Energy on turn one`);
  if (fx.plantHp) parts.push(`plants +${fx.plantHp} HP`);
  if (fx.strengthStart) parts.push(`start combat with +${fx.strengthStart} Strength`);
  if (fx.blockPerTurn) parts.push(`gain ${fx.blockPerTurn} Block each turn`);
  if (fx.poisonApply) parts.push(`Poison you apply +${fx.poisonApply}`);
  if (fx.healAfterVictory) parts.push(`heal ${fx.healAfterVictory} HP after victory`);
  if (fx.drawFirst) parts.push(`draw ${fx.drawFirst} extra on turn one`);
  if (fx.harvestEnergy) parts.push('harvesting BLOOM+ grants 1 Energy');
  if (fx.essenceMult) parts.push('victory essence +20%');
  RELICS[id] = { name: label, text: parts.join(', ').replace(/^./, ch => ch.toUpperCase()) + '.' };
});
/* Companion pets: pick one at run start, gain more in pet groves,
   events and elite rewards, carry at most 2. Skills fire automatically
   on a readable cooldown and level up after each act boss. */
const PETS = {
  glow_moth: { name: 'Glow Moth', icon: '🦋', skill: 'Lumen Gift', every: 3,
    color: '#ffe9a8', text: 'Every 3rd turn: gain 1 Energy (+1 per level).' },
  dew_sprite: { name: 'Dew Sprite', icon: '💧', skill: 'Morning Dew', every: 1,
    color: '#a8d8ff', text: 'Each turn: heal 2 HP (+1 per level).' },
  thorn_pup: { name: 'Thorn Pup', icon: '🐶', skill: 'Briar Bite', every: 1,
    color: '#b6e35b', text: 'Each turn: deal 4 damage to a random enemy (+2 per level).' },
  spore_bat: { name: 'Spore Bat', icon: '🦇', skill: 'Spore Puff', every: 2,
    color: '#c98aff', text: 'Every 2nd turn: apply 2 Poison to ALL enemies (+1 per level).' },
  root_mole: { name: 'Root Mole', icon: '🦡', skill: 'Burrow Guard', every: 1,
    color: '#eaa65c', text: 'Each turn: gain 5 Block (+2 per level).' },
  pollen_bee: { name: 'Pollen Bee', icon: '🐝', skill: 'Pollen Run', every: 3,
    color: '#e8d44d', text: 'Every 3rd turn: draw 1 card and gain 6 essence.' },
};
function grantPet() {
  if (!G || G.pets.length >= 2) return null;
  const pool = Object.keys(PETS).filter(id => !G.pets.some(p => p.id === id));
  if (!pool.length) return null;
  const id = pool[Math.floor(G.rng() * pool.length)];
  G.pets.push({ id, level: 1, cooldown: 0 });
  return id;
}
function relicFx(key) {
  return Object.entries(RELIC_FX)
    .filter(([id]) => typeof hasRelic === 'function' && hasRelic(id))
    .reduce((sum, [, fx]) => sum + (fx[key] || 0), 0);
}
