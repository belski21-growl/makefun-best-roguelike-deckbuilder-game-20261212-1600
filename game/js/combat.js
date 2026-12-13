/* ROOTBOUND combat engine: cards, energy, three growth lanes, intents.
   Growth lanes are the signature mechanic: plant now, grow each turn,
   harvest for stage-scaled effects, defend lanes from enemy intents. */
'use strict';
const Combat = (() => {
  const hooks = { float: () => {}, shake: () => {}, sound: () => {} };
  const C = () => G.combat;
  function log(msg) { G.log.push(msg); if (G.log.length > 30) G.log.shift(); }

  function startCombat(node) {
    const enemies = node.encounter.map(id => {
      const def = ENEMIES[id];
      const act = actOf(Math.max(0, G.col));
      const inAct = Math.max(0, G.col) % 15;
      const scale = node.type === 'combat' ? act * 14 + inAct
        : node.type === 'elite' ? act * 22 + inAct : act * 14;
      return { id, name: def.name, hp: def.hp + scale, maxHp: def.hp + scale,
        atkBonus: act * 2,
        block: 0, poison: 0, strength: 0, turn: Math.floor(G.rng() * 2),
        boss: !!def.boss, elite: !!def.elite, phase: 0 };
    });
    G.combat = {
      node, enemies,
      drawPile: shuffle(G.deck.map(c => ({ ...c }))),
      hand: [], discardPile: [], exhaustPile: [],
      energy: 3, maxEnergy: 3, block: 0, poison: 0, strength: 0,
      lanes: [null, null, null], turn: 1, harvestsThisTurn: 0,
      firstAttackDone: false, firstPlantDone: false,
      over: false, won: false, busy: false,
    };
    G.log = [];
    log(node.type === 'boss' ? enemies[0].name + ' blocks the way onward. End it, botanist.'
      : node.type === 'elite' ? 'An elite guardian blocks the glass path.'
      : 'Corrupted growth blocks your path.');
    log('Plant seeds in the lanes. They grow each turn. Click a plant to harvest.');
    if (hasRelic('sun_lens')) { G.combat.energy += 1; log('Sun Lens: +1 Energy.'); }
    if (hasRelic('amber_locket')) { G.combat.block += 8; log('Amber Locket: +8 Block.'); }
    G.combat.block += relicFx('startBlock');
    G.combat.energy += relicFx('firstEnergy');
    G.combat.strength += relicFx('strengthStart');
    drawCards(5 + (hasRelic('seed_pouch') ? 1 : 0) + relicFx('drawFirst'));
    petTurn();
  }
  /* Companion pets fire their skill on a fixed cooldown, scaled by level. */
  function petTurn() {
    const c = C();
    if (!c || c.over || !G.pets) return;
    G.pets.forEach(pet => {
      const def = PETS[pet.id], lv = pet.level;
      pet.cooldown = (pet.cooldown || 0) + 1;
      if (pet.cooldown < def.every) return;
      pet.cooldown = 0;
      if (pet.id === 'glow_moth') {
        c.energy += lv; hooks.float(def.icon + ' +' + lv + ' Energy', 'player', def.color);
      } else if (pet.id === 'dew_sprite') {
        const healed = healPlayer(1 + lv);
        hooks.float(def.icon + ' +' + healed + ' HP', 'player', def.color);
      } else if (pet.id === 'thorn_pup') {
        const pool = aliveEnemies();
        if (pool.length) damageEnemy(pool[Math.floor(G.rng() * pool.length)], 2 + lv * 2, false);
      } else if (pet.id === 'spore_bat') {
        aliveEnemies().forEach(e => applyPoison(e, 1 + lv));
      } else if (pet.id === 'root_mole') {
        gainBlock(3 + lv * 2);
      } else if (pet.id === 'pollen_bee') {
        drawCards(1); G.essence += 6;
        hooks.float(def.icon + ' draw 1, +6 essence', 'player', def.color);
      }
      log(def.icon + ' ' + def.name + ' uses ' + def.skill + ' (Lv ' + lv + ').');
    });
    checkVictory();
  }
  function drawCards(n) {
    const c = C();
    for (let i = 0; i < n; i++) {
      if (!c.drawPile.length) {
        if (!c.discardPile.length) return;
        c.drawPile = shuffle(c.discardPile); c.discardPile = [];
        log('Discard shuffled into the draw pile.');
      }
      if (c.hand.length < 10) c.hand.push(c.drawPile.pop());
    }
  }
  function aliveEnemies() { return C().enemies.filter(e => e.hp > 0); }

  function damageEnemy(enemy, amount, isAttack) {
    const c = C();
    if (enemy.hp <= 0) return 0;
    let dmg = amount;
    if (isAttack) {
      dmg += c.strength;
      if (hasRelic('ember_heart')) dmg += 2;
      dmg += relicFx('attackPlus');
      if (!c.firstAttackDone && hasRelic('glass_thorn')) {
        dmg += 6; log('Glass Thorn strikes for +6.');
      }
      c.firstAttackDone = true;
    }
    const blocked = Math.min(enemy.block, dmg);
    enemy.block -= blocked;
    const dealt = dmg - blocked;
    enemy.hp -= dealt;
    hooks.float(dealt > 0 ? '-' + dealt : 'BLOCKED', enemy, dealt > 0 ? '#ffb3a7' : '#a8d8ff');
    hooks.shake(enemy);
    if (enemy.hp <= 0) { G.kills++; log(enemy.name + ' withers away.'); }
    checkBossPhase(enemy);
    return dealt;
  }
  function checkBossPhase(enemy) {
    if (!enemy.boss || enemy.hp <= 0) return;
    const phase = bossPhase(enemy);
    if (phase !== enemy.phase) {
      enemy.phase = phase;
      log(phase === 1 ? enemy.name + ' cracks open. The fight turns vicious!'
        : enemy.name + ' enters its final phase. Brace for a devastating blow!');
      hooks.sound('poison');
    }
  }
  function damagePlayer(amount, source) {
    const c = C();
    const blocked = Math.min(c.block, amount);
    c.block -= blocked;
    const dealt = amount - blocked;
    G.hp -= dealt;
    hooks.float(dealt > 0 ? '-' + dealt : 'BLOCKED', 'player', dealt > 0 ? '#ff7a6b' : '#a8d8ff');
    hooks.shake('player');
    if (dealt > 0) hooks.sound('hurt');
    log(source + ' hits you for ' + dealt + (blocked ? ' (' + blocked + ' blocked)' : '') + '.');
    if (G.hp <= 0) { G.hp = 0; endCombat(false); }
    return dealt;
  }
  function applyPoison(enemy, amount) {
    if (hasRelic('spore_crown')) amount += 2;
    amount += relicFx('poisonApply');
    if (actOf(Math.max(0, G.col)) === 2) amount += 1; // Spore Storm
    enemy.poison += amount;
    hooks.float('☠ ' + amount, enemy, '#d8a7ff');
    log(enemy.name + ' gains ' + amount + ' Poison.');
  }
  function gainBlock(amount) {
    C().block += amount;
    hooks.float('🛡 +' + amount, 'player', '#a8d8ff');
    hooks.sound('block');
  }

  /* ----- growth lanes ----- */
  function plantCard(cardInst, laneIdx) {
    const c = C(), def = CARDS[cardInst.id];
    let stage = 0;
    if (!c.firstPlantDone && hasRelic('ancient_root')) {
      stage = 1; log('Ancient Root: first plant starts at SPROUT.');
    }
    c.firstPlantDone = true;
    const maxHp = [6, 9, 12, 16][stage] + (((hasRelic('rootward_totem') ? 4 : 0) + relicFx('plantHp')) + relicFx('plantHp'));
    c.lanes[laneIdx] = { cardId: cardInst.id, stage, hp: maxHp, maxHp, up: cardInst.up };
    log(def.name + ' planted in the ' + LANE_NAMES[laneIdx] + ' lane (' + STAGE_NAMES[stage] + ').');
    hooks.sound('plant');
  }
  function advancePlant(laneIdx, toBloom) {
    const plant = C().lanes[laneIdx];
    if (!plant) return;
    const next = toBloom ? Math.min(3, plant.stage + 1) : Math.min(3, plant.stage + 1);
    if (next !== plant.stage) {
      plant.stage = next;
      plant.maxHp = [6, 9, 12, 16][next] + (hasRelic('rootward_totem') ? 4 : 0); plant.hp = plant.maxHp;
      log(CARDS[plant.cardId].name + ' grows to ' + STAGE_NAMES[next] + '.');
      hooks.sound('grow');
    }
  }
  function harvestLane(laneIdx, bonus) {
    const c = C(), plant = c.lanes[laneIdx];
    if (!plant || c.over) return false;
    const def = CARDS[plant.cardId];
    const kind0 = def.plant.kind;
    let value = (plant.stage === 3 ? Math.ceil(def.plant.values[2] * 1.6)
      : def.plant.values[plant.stage]) + (bonus || 0)
      + (plant.up === 'dmg' ? 5 : plant.up ? 3 : 0)
      + (hasRelic('golden_shears') && kind0 !== 'energy' && kind0 !== 'draw' && kind0 !== 'strength' ? 3 : 0);
    // Adjacent-lane synergy: a STEM plant feeds its neighbours.
    if (laneIdx !== 1 && c.lanes[1]) {
      const syn = (kind0 === 'energy' || kind0 === 'draw') ? 1 : 2;
      value += syn;
      log('Stem synergy: +' + syn + ' to the ' + LANE_NAMES[laneIdx] + ' harvest.');
    }
    // Seasons: drought feeds damage, starves healing.
    if (actOf(Math.max(0, G.col)) === 1) {
      if (kind0 === 'dmg' || kind0 === 'dmgAll' || kind0 === 'drain') value += 3;
      if (kind0 === 'heal') value = Math.max(1, value - 2);
    }
    const stageName = STAGE_NAMES[plant.stage];
    c.lanes[laneIdx] = null;
    hooks.sound('harvest');
    log('Harvested ' + def.name + ' at ' + stageName + ' for ' + value + '.');
    if (plant.stage >= 2 && hasRelic('verdant_core')) {
      c.energy += 1; drawCards(1);
      log('Verdant Core: +1 Energy, draw 1.');
    }
    if (hasRelic('rain_charm')) healPlayer(2);
    if (relicFx('harvestHeal')) healPlayer(relicFx('harvestHeal'));
    if (plant.stage >= 2 && relicFx('harvestEnergy')) c.energy += relicFx('harvestEnergy');
    if (plant.stage >= 2 && hasRelic('bloom_mirror')) {
      healPlayer(3); log('Bloom Mirror: heal 3 HP.');
    }
    const kind = def.plant.kind;
    if (kind === 'dmg' || kind === 'drain') {
      const target = aliveEnemies().sort((a, b) => a.hp - b.hp)[0];
      if (target) {
        const dealt = damageEnemy(target, value, true);
        if (kind === 'drain') {
          const healed = healPlayer(Math.floor(dealt / 2));
          if (healed) hooks.float('+' + healed + ' HP', 'player', '#8fe388');
        }
      }
    } else if (kind === 'dmgAll') {
      aliveEnemies().forEach(e => damageEnemy(e, value, true));
    } else if (kind === 'block') gainBlock(value);
    else if (kind === 'heal') {
      const healed = healPlayer(value);
      hooks.float('+' + healed + ' HP', 'player', '#8fe388');
    } else if (kind === 'poisonAll') {
      aliveEnemies().forEach(e => applyPoison(e, value));
    } else if (kind === 'energy') {
      c.energy += value; hooks.float('+' + value + ' Energy', 'player', '#ffe9a8');
    } else if (kind === 'draw') {
      drawCards(value); hooks.float('Draw ' + value, 'player', '#a8d8ff');
    } else if (kind === 'strength') {
      c.strength += value; hooks.float('+' + value + ' Strength', 'player', '#ffb3a7');
      log('You gain ' + value + ' Strength.');
    }
    // Harvest chain: 2nd harvest +5 essence, 3rd +1 Energy and +10 essence.
    c.harvestsThisTurn++;
    if (c.harvestsThisTurn === 2) {
      G.essence += 5; hooks.float('⛓ CHAIN +5 essence', 'player', '#ffe9a8');
      log('Harvest chain x2: +5 essence.');
    } else if (c.harvestsThisTurn >= 3) {
      c.energy += 1; G.essence += 10;
      hooks.float('⛓ CHAIN x3 +1 Energy', 'player', '#ffe9a8');
      log('Harvest chain x3: +1 Energy, +10 essence.');
    }
    checkVictory();
    return true;
  }

  /* ----- playing cards ----- */
  function canPlay(cardInst) { return C() && !C().over && cardInst && CARDS[cardInst.id].cost <= C().energy; }
  function playCard(handIdx, target) {
    const c = C(), cardInst = c.hand[handIdx];
    if (!cardInst || c.over) return { ok: false, msg: 'No card selected.' };
    const def = CARDS[cardInst.id];
    if (def.cost > c.energy) return { ok: false, msg: 'Not enough Energy.' };
    if (def.target === 'enemy' && (!target || !target.enemy || target.enemy.hp <= 0))
      return { ok: false, msg: 'Choose an enemy target.' };
    if (def.target === 'lane' && (!target || c.lanes[target.lane]))
      return { ok: false, msg: 'Choose an empty growth lane.' };
    if (def.target === 'plant' && (!target || !c.lanes[target.lane]))
      return { ok: false, msg: 'Choose a planted card.' };
    c.energy -= def.cost;
    c.hand.splice(handIdx, 1);
    hooks.sound(def.type === 'seed' ? 'plant' : def.type === 'attack' ? 'attack' : 'play');
    log('Played ' + def.name + (cardInst.up ? '+' : '') + '.');
    if (def.plant) plantCard(cardInst, target.lane);
    else resolveFx(def, cardInst, target);
    if (cardInst.up === 'util') { drawCards(1); log('Utility branch: draw 1.'); }
    if (def.exhaust) c.exhaustPile.push(cardInst); else c.discardPile.push(cardInst);
    checkVictory();
    return { ok: true };
  }
  function resolveFx(def, cardInst, target) {
    const c = C(), fx = def.fx || {}, up = cardInst.up === 'dmg' ? 5 : cardInst.up ? 3 : 0;
    const hits = fx.hits || 1;
    for (let h = 0; h < hits; h++) {
      if (fx.dmg && target && target.enemy) {
        const dealt = damageEnemy(target.enemy, fx.dmg + up, true);
        if (fx.drain) {
          const healed = healPlayer(Math.floor(dealt / 2));
          if (healed) hooks.float('+' + healed + ' HP', 'player', '#8fe388');
        }
      }
      if (fx.dmgAll) aliveEnemies().forEach(e => damageEnemy(e, fx.dmgAll + up, true));
      if (fx.dmgRandom) {
        const pool = aliveEnemies();
        if (pool.length) damageEnemy(pool[Math.floor(G.rng() * pool.length)], fx.dmgRandom + up, true);
      }
    }
    if (fx.poison && target && target.enemy) applyPoison(target.enemy, fx.poison + (cardInst.up ? 2 : 0));
    if (fx.poisonAll) aliveEnemies().forEach(e => applyPoison(e, fx.poisonAll));
    if (fx.weaken && target && target.enemy) {
      target.enemy.strength -= fx.weaken;
      log(target.enemy.name + ' loses ' + fx.weaken + ' Strength.');
    }
    if (fx.block) gainBlock(fx.block + up);
    if (fx.heal) {
      const healed = healPlayer(fx.heal + up);
      hooks.float('+' + healed + ' HP', 'player', '#8fe388');
    }
    if (fx.strength) { c.strength += fx.strength; log('You gain ' + fx.strength + ' Strength.'); }
    if (fx.energy) c.energy += fx.energy;
    if (fx.advanceAll) [0, 1, 2].forEach(i => advancePlant(i, false));
    if (fx.bloomOne && target) advancePlant(target.lane, true);
    if (fx.harvestAll !== undefined) [0, 1, 2].forEach(i => harvestLane(i, fx.harvestAll));
    if (fx.weakenAll) aliveEnemies().forEach(e => { e.strength -= fx.weakenAll; });
    if (fx.mend) c.lanes.forEach(plant => {
      if (plant) { plant.hp = Math.min(plant.maxHp, plant.hp + fx.mend); }
    });
    if (fx.essence) { G.essence += fx.essence; log('+' + fx.essence + ' essence.'); }
    if (fx.draw) drawCards(fx.draw);
  }

  /* ----- turn flow ----- */
  function endTurn() {
    const c = C();
    if (!c || c.over || c.busy) return;
    c.busy = true;
    c.discardPile.push(...c.hand); c.hand = [];
    log('— Enemy turn —');
    aliveEnemies().forEach(enemy => {
      if (c.over) return;
      enemy.block = 0;
      if (enemy.poison > 0) {
        const tick = enemy.poison + (hasRelic('spore_sac') ? 2 : 0) + relicFx('poisonTick');
        enemy.hp -= tick;
        hooks.float('☠ -' + tick, enemy, '#d8a7ff');
        log(enemy.name + ' takes ' + tick + ' Poison damage.');
        enemy.poison = Math.max(0, enemy.poison - 1);
        if (enemy.hp <= 0) { G.kills++; log(enemy.name + ' succumbs to poison.'); }
        checkBossPhase(enemy);
      }
    });
    if (!checkVictory()) {
      aliveEnemies().forEach(enemy => { if (!c.over) executeIntent(enemy); });
    }
    if (!c.over && !checkVictory()) startPlayerTurn();
    c.busy = false;
  }
  function executeIntent(enemy) {
    const c = C(), intent = intentFor(enemy);
    enemy.turn++;
    const value = intent.value + Math.max(0, enemy.strength) +
      ((intent.kind === 'attack' || intent.kind === 'lane') ? (enemy.atkBonus || 0) : 0);
    if (intent.kind === 'attack') {
      hooks.sound('enemyHit');
      damagePlayer(value, enemy.name + ' (' + intent.label + ')');
    } else if (intent.kind === 'lane') {
      const plant = c.lanes[intent.lane];
      hooks.sound('enemyHit');
      if (plant) {
        const hit = value + (plant.stage === 3 ? 3 : 0);
        if (plant.stage === 3) log('Overgrowth draws the strike: +3 damage to the plant.');
        plant.hp -= hit;
        const reflect = (hasRelic('thorn_crown') ? 4 : 0) + relicFx('laneReflect');
        if (reflect) {
          enemy.hp -= reflect;
          hooks.float('🌹 -' + reflect, enemy, '#ffabd6');
          log('Thorns sting ' + enemy.name + ' for ' + reflect + '.');
          if (enemy.hp <= 0) { G.kills++; log(enemy.name + ' withers away.'); }
        }
        hooks.float('-' + hit, 'lane' + intent.lane, '#d8a7ff');
        hooks.shake('lane' + intent.lane);
        if (plant.hp <= 0) {
          log(intent.label + ' destroys your ' + CARDS[plant.cardId].name + '!');
          c.lanes[intent.lane] = null;
        } else {
          log(intent.label + ' wounds your ' + CARDS[plant.cardId].name +
            ' (' + plant.hp + '/' + plant.maxHp + ' HP).');
        }
      } else {
        const spill = Math.max(1, Math.floor(value / 2));
        log(intent.label + ' strikes the empty ' + LANE_NAMES[intent.lane] +
          ' lane. Roots lash you instead.');
        damagePlayer(spill, enemy.name);
      }
    } else if (intent.kind === 'guard') {
      enemy.block += intent.value;
      log(enemy.name + ' guards for ' + intent.value + ' Block.');
      hooks.sound('block');
    } else if (intent.kind === 'poison') {
      c.poison += intent.value + (actOf(Math.max(0, G.col)) === 2 ? 1 : 0);
      hooks.float('☠ ' + intent.value, 'player', '#d8a7ff');
      log(enemy.name + ' clouds you with ' + intent.value + ' Poison.');
      hooks.sound('poison');
    } else if (intent.kind === 'buff') {
      enemy.strength += intent.value;
      log(enemy.name + ' gains ' + intent.value + ' Strength.');
      hooks.sound('grow');
    }
  }
  function startPlayerTurn() {
    const c = C();
    c.turn++;
    c.block = relicFx('blockPerTurn');
    if (c.poison > 0) {
      G.hp -= c.poison;
      hooks.float('☠ -' + c.poison, 'player', '#d8a7ff');
      log('Poison deals ' + c.poison + ' damage to you.');
      c.poison = Math.max(0, c.poison - 1);
      if (G.hp <= 0) { G.hp = 0; endCombat(false); return; }
    }
    if (hasRelic('briar_charm')) {
      aliveEnemies().forEach(e => damageEnemy(e, 2, false));
      log('Briar Charm stings every enemy for 2.');
      if (checkVictory()) return;
    }
    [0, 1, 2].forEach(i => advancePlant(i, false));
    if (actOf(Math.max(0, G.col)) === 0 && c.turn % 3 === 0) {
      [0, 1, 2].forEach(i => advancePlant(i, false));
      log('🌧️ Rain surge: every plant grows an extra stage.');
    }
    c.harvestsThisTurn = 0;
    c.energy = c.maxEnergy;
    drawCards(hasRelic('dew_boots') ? 6 : 5);
    petTurn();
    if (c.over) return;
    log('— Your turn ' + c.turn + ' —');
  }
  function checkVictory() {
    const c = C();
    if (c && !c.over && aliveEnemies().length === 0) { endCombat(true); return true; }
    return false;
  }
  function endCombat(won) {
    const c = C();
    if (!c || c.over) return;
    c.over = true; c.won = won;
    if (won) {
      let gained = c.enemies.reduce((sum, e) => sum + ENEMIES[e.id].essence, 0);
      if (hasRelic('essence_prism')) gained = Math.round(gained * 1.3);
      if (hasRelic('root_lantern')) gained += 15;
      gained += relicFx('victoryEssence');
      if (relicFx('essenceMult')) gained = Math.round(gained * 1.2);
      G.essence += gained;
      c.essenceGained = gained;
      if (hasRelic('amber_dew')) healPlayer(4);
      if (relicFx('healAfterVictory')) healPlayer(relicFx('healAfterVictory'));
      log('Victory! +' + gained + ' essence.');
      hooks.sound('victory');
    } else {
      log('The greenhouse claims another botanist.');
      hooks.sound('defeat');
    }
  }
  /* Reward draft: always one SEED and one non-attack so every choice
     widens the deck, rarity odds climb each act. */
  function makeRewardChoices() {
    const act = actOf(Math.max(0, G.col));
    const odds = [[0.62, 0.30, 0.08], [0.45, 0.38, 0.17], [0.30, 0.42, 0.28]][act];
    const taken = new Set();
    function pick(filter) {
      const roll = G.rng();
      const rarity = roll < odds[0] ? 'common' : roll < odds[0] + odds[1] ? 'uncommon' : 'rare';
      let pool = REWARD_POOL.filter(id => !taken.has(id) && filter(CARDS[id]));
      const tier = pool.filter(id => CARDS[id].rarity === rarity);
      if (tier.length) pool = tier;
      if (!pool.length) pool = REWARD_POOL.filter(id => !taken.has(id));
      const id = pool[Math.floor(G.rng() * pool.length)];
      taken.add(id);
      return id;
    }
    const choices = [
      pick(def => def.type === 'seed'),
      pick(def => def.type !== 'attack' && def.type !== 'seed'),
      pick(() => true),
    ];
    return shuffle(choices);
  }
  return { hooks, startCombat, playCard, harvestLane, endTurn, canPlay,
    drawCards, makeRewardChoices, log };
})();
