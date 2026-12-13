/* ROOTBOUND boot + input: screens, card targeting, room flow, events,
   rest upgrades, keyboard shortcuts and deterministic screenshot states. */
'use strict';
window.SEL = { handIdx: null };
let menuSeed = Math.floor(Math.random() * 900000) + 100000;

function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  document.querySelector('#stage').style.transform =
    `translate(-50%,-50%) scale(${scale})`;
}
function makeFireflies() {
  const box = document.querySelector('#fireflies');
  let html = '';
  for (let i = 0; i < 26; i++) {
    const x = (i * 173) % 1240 + 20, y = 120 + (i * 97) % 520;
    html += `<span class="fly" style="left:${x}px;top:${y}px;
      animation-duration:${7 + (i % 5) * 2.4}s;animation-delay:${(i % 9) * 1.3}s"></span>`;
  }
  box.innerHTML = html;
}
function enterNode(node) {
  G.col = node.col; G.currentNode = node; window.SEL.handIdx = null;
  GameAudio.play('select');
  if (node.type === 'combat' || node.type === 'elite' || node.type === 'boss') {
    G.screen = 'combat';
    Combat.startCombat(node);
    Render.combat();
  } else if (node.type === 'event') {
    G.screen = 'event'; G.event = makeEvent(); Render.eventScreen();
  } else if (node.type === 'rest') {
    G.screen = 'rest'; Render.rest();
  }
}
function finishNode() {
  if (G.currentNode && !G.currentNode.done) {
    G.currentNode.done = true; G.roomsCleared++;
  }
  window.SEL.handIdx = null;
  if (G.col >= 14) { G.screen = 'victory'; Render.endScreen(true); return; }
  G.screen = 'map'; Render.map();
}
function afterCombat() {
  const c = G.combat;
  if (!c.won) { G.screen = 'defeat'; Render.endScreen(false); return; }
  if (c.node.type === 'boss') { finishNode(); return; }
  const relic = c.node.type === 'elite' ? grantRelic() : null;
  G.reward = { choices: Combat.makeRewardChoices(), essence: c.essenceGained || 0, relic };
  G.screen = 'reward';
  GameAudio.play('reward');
  Render.reward();
}
function makeEvent() {
  const events = [
    { icon: '🌧️', title: 'THE RAIN CISTERN',
      text: 'Clean water drips through cracked glass. Something glitters below.',
      choices: [
        { icon: '💧', title: 'Drink Deep', text: 'Heal 14 HP.',
          apply: () => 'You heal ' + healPlayer(14) + ' HP.' },
        { icon: '✦', title: 'Sift the Silt', text: 'Gain 30 essence, lose 6 HP.',
          apply: () => { G.essence += 30; G.hp = Math.max(1, G.hp - 6);
            return '+30 essence. The silt bites back.'; } },
      ] },
    { icon: '🦋', title: 'THE GLASS MOTH',
      text: 'A moth the size of a shield circles a sleeping bloom.',
      choices: [
        { icon: '🌸', title: 'Follow It', text: 'Gain a random relic.',
          apply: () => { const id = grantRelic();
            return id ? 'Relic found: ' + RELICS[id].name + '.' : 'The moth vanishes.'; } },
        { icon: '🂠', title: 'Study Its Wings', text: 'Add a random card to your deck.',
          apply: () => { const id = REWARD_POOL[Math.floor(G.rng() * REWARD_POOL.length)];
            G.deck.push({ id, up: false }); G.cardsCollected++;
            return 'Added ' + CARDS[id].name + ' to your deck.'; } },
      ] },
    { icon: '🍄', title: 'THE SINGING RING',
      text: 'Mushrooms hum in a perfect circle. The song wants a price.',
      choices: [
        { icon: '🎵', title: 'Sing Along', text: 'Lose 8 HP, upgrade a random card.',
          apply: () => { G.hp = Math.max(1, G.hp - 8);
            const pool = G.deck.filter(c => !c.up);
            if (pool.length) pool[Math.floor(G.rng() * pool.length)].up = true;
            return 'A card blooms stronger.'; } },
        { icon: '🌿', title: 'Rest in the Ring', text: 'Heal 10 HP.',
          apply: () => 'You heal ' + healPlayer(10) + ' HP.' },
      ] },

    { icon: '🪞', title: 'THE MIRROR ORCHID',
      text: 'Your reflection tends a garden you do not remember planting.',
      choices: [
        { icon: '🌱', title: 'Take Its Seed', text: 'Duplicate a random card in your deck.',
          apply: () => { const c = G.deck[Math.floor(G.rng() * G.deck.length)];
            G.deck.push({ ...c }); G.cardsCollected++;
            return 'Duplicated ' + CARDS[c.id].name + '.'; } },
        { icon: '✂️', title: 'Prune the Reflection', text: 'Remove a random starter card from your deck.',
          apply: () => { const idx = G.deck.findIndex(c => CARDS[c.id].rarity === 'starter');
            if (idx < 0) return 'Nothing left to prune.';
            const [gone] = G.deck.splice(idx, 1);
            return 'Removed ' + CARDS[gone.id].name + ' from your deck.'; } },
      ] },
    { icon: '🏺', title: 'THE SEED VAULT',
      text: 'A bronze vault hums with stored summers. Its lock wants essence.',
      choices: [
        { icon: '✦', title: 'Pay the Lock', text: 'Pay 40 essence. Gain a random relic.',
          apply: () => { if (G.essence < 40) return 'Not enough essence. The vault stays shut.';
            G.essence -= 40; const id = grantRelic();
            return id ? 'Relic found: ' + RELICS[id].name + '.' : 'The vault is empty.'; } },
        { icon: '🂠', title: 'Crack a Drawer', text: 'Add a random rare card. Lose 7 HP.',
          apply: () => { const rares = REWARD_POOL.filter(id => CARDS[id].rarity === 'rare');
            const id = rares[Math.floor(G.rng() * rares.length)];
            G.deck.push({ id, up: false }); G.cardsCollected++;
            G.hp = Math.max(1, G.hp - 7);
            return 'Added ' + CARDS[id].name + '. The drawer bites.'; } },
      ] },
    { icon: '🌳', title: 'THE ELDER ROOT',
      text: 'A root older than the glass offers you its slow strength.',
      choices: [
        { icon: '💚', title: 'Drink the Sap', text: 'Gain +8 max HP and heal 8.',
          apply: () => { G.maxHp += 8; healPlayer(8);
            return 'Max HP is now ' + G.maxHp + '.'; } },
        { icon: '🌸', title: 'Ask for Teaching', text: 'Upgrade 2 random cards.',
          apply: () => { const pool = G.deck.filter(c => !c.up);
            let n = 0;
            while (pool.length && n < 2) {
              pool.splice(Math.floor(G.rng() * pool.length), 1)[0].up = true; n++;
            }
            return n ? n + ' card(s) bloom stronger.' : 'Every card already blooms.'; } },
      ] },
    { icon: '🦉', title: 'THE ASH OWL',
      text: 'An owl of cinders watches from a burnt trellis, head tilted.',
      choices: [
        { icon: '🔥', title: 'Feed It Essence', text: 'Pay 25 essence. Heal 18 HP.',
          apply: () => { if (G.essence < 25) return 'Not enough essence. The owl blinks.';
            G.essence -= 25; return 'You heal ' + healPlayer(18) + ' HP.'; } },
        { icon: '🪶', title: 'Take a Feather', text: 'Gain 35 essence.',
          apply: () => { G.essence += 35; return '+35 essence. It burns pleasantly.'; } },
      ] },
    { icon: '🌀', title: 'THE SPORE MAELSTROM',
      text: 'A slow whirlwind of glowing spores turns above black soil.',
      choices: [
        { icon: '🌪️', title: 'Step Inside', text: 'Lose 10 HP. Gain a random relic.',
          apply: () => { G.hp = Math.max(1, G.hp - 10); const id = grantRelic();
            return id ? 'Relic found: ' + RELICS[id].name + '.' : 'Only spores.'; } },
        { icon: '🧺', title: 'Harvest the Edge', text: 'Gain 45 essence.',
          apply: () => { G.essence += 45; return '+45 essence, gathered safely.'; } },
      ] },
  ];
  return events[Math.floor(G.rng() * events.length)];
}

window.UI = {
  newRun() {
    GameAudio.unlock();
    Render.archetypes();
  },
  startRun(archetypeId) {
    GameAudio.unlock();
    GameAudio.play('plant');
    const params = new URLSearchParams(location.search);
    const seed = params.has('seed') ? Number(params.get('seed')) : menuSeed;
    menuSeed = Math.floor(Math.random() * 900000) + 100000;
    newRun(seed, archetypeId);
    G.screen = 'map';
    Render.map();
    const arch = ARCHETYPES.find(a => a.id === archetypeId);
    Render.toast(arch.name + ': choose a glowing room. Survive 15 rooms over 3 acts.');
  },
  toMenu() { G = null; Render.menu(menuSeed); },
  chooseNode(col, row) {
    const node = G.columns[col][row];
    if (col === G.col + 1) enterNode(node);
  },
  clickCard(i) {
    GameAudio.unlock();
    const c = G.combat, inst = c.hand[i];
    if (!inst || c.over) return;
    if (!Combat.canPlay(inst)) {
      GameAudio.play('invalid');
      Render.toast('Not enough Energy for ' + CARDS[inst.id].name + '.');
      return;
    }
    const def = CARDS[inst.id];
    if (window.SEL.handIdx === i && !def.target) {
      const res = Combat.playCard(i, null);
      window.SEL.handIdx = null;
      if (!res.ok) Render.toast(res.msg);
      Render.combat();
      if (c.over) setTimeout(afterCombat, 900);
      return;
    }
    window.SEL.handIdx = window.SEL.handIdx === i ? null : i;
    GameAudio.play('select');
    Render.combat();
  },
  clickEnemy(i) {
    const c = G.combat;
    if (window.SEL.handIdx === null) return;
    const res = Combat.playCard(window.SEL.handIdx, { enemy: c.enemies[i] });
    if (res.ok) window.SEL.handIdx = null; else Render.toast(res.msg);
    Render.combat();
    if (c.over) setTimeout(afterCombat, 900);
  },
  clickLane(i) {
    const c = G.combat;
    if (window.SEL.handIdx !== null) {
      const res = Combat.playCard(window.SEL.handIdx, { lane: i });
      if (res.ok) window.SEL.handIdx = null; else Render.toast(res.msg);
      Render.combat();
      if (c.over) setTimeout(afterCombat, 900);
      return;
    }
    if (c.lanes[i]) {
      Combat.harvestLane(i, 0);
      Render.combat();
      if (c.over) setTimeout(afterCombat, 900);
    }
  },
  endTurn() {
    window.SEL.handIdx = null;
    Combat.endTurn();
    Render.combat();
    if (G.combat.over) setTimeout(afterCombat, 900);
  },
  chooseReward(id) {
    if (id) {
      G.deck.push({ id, up: false }); G.cardsCollected++;
      Render.toast(CARDS[id].name + ' added to your deck.');
    }
    G.reward = null;
    finishNode();
  },
  eventChoice(i) {
    const msg = G.event.choices[i].apply();
    GameAudio.play('reward');
    Render.toast(msg);
    G.event = null;
    finishNode();
  },
  restChoice(kind) {
    if (kind === 'heal') {
      const healed = healPlayer(Math.round(G.maxHp * 0.3));
      Render.toast('You rest and heal ' + healed + ' HP.');
      finishNode();
      return;
    }
    const cards = G.deck.map((inst, i) => Render.cardHtml(inst,
      { pickable: !inst.up, onclick: inst.up ? '' : `UI.upgradeBranch(${i})` })).join('');
    Render.modal(`<h2>🌸 CULTIVATE A CARD</h2>
      <p>Choose one card, then pick its branch: ⚔ damage or ✦ utility.</p>
      <div class="deck-grid">${cards}</div>`);
  },
  upgradeBranch(i) {
    const def = CARDS[G.deck[i].id];
    Render.modal(`<h2>🌸 ${def.name.toUpperCase()}</h2>
      <p style="text-align:center">Choose a permanent branch for this card.</p>
      <div class="choice-row" style="justify-content:center">
        <div class="choice-card panel" onclick="UI.upgradeCard(${i},'dmg')">
          <div class="choice-icon">⚔️</div><h3>Damage branch</h3>
          <p>+5 to its damage, block and harvest values.</p></div>
        <div class="choice-card panel" onclick="UI.upgradeCard(${i},'util')">
          <div class="choice-icon">✦</div><h3>Utility branch</h3>
          <p>+3 values, and draw 1 card whenever you play it.</p></div>
      </div>`);
  },
  upgradeCard(i, branch) {
    G.deck[i].up = branch || true;
    Render.closeModal();
    Render.toast(CARDS[G.deck[i].id].name + ' upgraded (' +
      (branch === 'dmg' ? 'damage branch' : 'utility branch') + ').');
    finishNode();
  },
  showDeck() {
    if (!G) { Render.toast('Start a run first.'); return; }
    const counts = {};
    G.deck.forEach(c => { const k = c.id + (c.up ? '+' : ''); counts[k] = (counts[k] || 0) + 1; });
    const cards = Object.entries(counts).map(([k, n]) => {
      const up = k.endsWith('+'), id = up ? k.slice(0, -1) : k;
      return `<div style="text-align:center">${Render.cardHtml({ id, up })}
        <div style="font-weight:900;margin-top:4px">× ${n}</div></div>`;
    }).join('');
    Render.modal(`<h2>🂠 YOUR DECK (${G.deck.length})</h2><div class="deck-grid">${cards}</div>`);
  },
  showPile(kind) {
    const c = G.combat;
    const pile = kind === 'draw' ? c.drawPile : c.discardPile;
    const cards = pile.map(inst => Render.cardHtml(inst)).join('') ||
      '<p style="text-align:center">Empty.</p>';
    Render.modal(`<h2>${kind === 'draw' ? '🂠 DRAW PILE' : 'DISCARD PILE'} (${pile.length})</h2>
      <div class="deck-grid">${cards}</div>`);
  },
  showHelp() {
    Render.modal(`<h2>🌿 HOW TO PLAY</h2>
      <p>You are the last botanist. Cross <b>15 greenhouse rooms over 3 acts</b>, build your deck,
      and defeat <b>THE GARDEN HEART</b>. Death ends the run.</p>
      <ul>
        <li><b>Energy:</b> 3 per turn. Click a card, then its target. Click a
          no-target card twice to play it.</li>
        <li><b>Growth lanes:</b> SEED cards plant into the ROOT, STEM or BLOOM lane.
          Plants grow SEED → SPROUT → BLOOM → <b>OVERGROWTH</b> at the start of
          your turns. Overgrowth harvests 60% harder but draws +3 lane damage.
          A STEM plant feeds side harvests +2. Harvesting 2-3 plants in one
          turn chains essence and energy bonuses. Seasons change per act:
          Rain, Drought, Spore Storm.</li>
        <li><b>Intents:</b> badges above enemies show their next action.
          🥀 intents attack a growth lane. An empty lane lets roots lash you instead.</li>
        <li><b>Poison</b> ticks every turn. <b>Block</b> absorbs damage and resets
          each of your turns. <b>Strength</b> adds to every attack.</li>
        <li>Elites grant <b>relics</b>. Rest rooms heal or upgrade a card.
          Keys: <b>Space</b> end turn, <b>D</b> deck, <b>M</b> mute, <b>H</b> help.</li>
      </ul>`);
  },
  showSettings() {
    Render.modal(`<h2>⚙️ SETTINGS</h2>
      <p>Sound is synthesized locally. The game runs fully offline.</p>
      <button class="big-btn secondary" onclick="UI.toggleMute()">♪ TOGGLE SOUND</button>
      <p style="text-align:center;margin-top:10px">ROOTBOUND: The Last Greenhouse ·
      an original roguelike deckbuilder.</p>`);
  },
  toggleMute() {
    const muted = GameAudio.toggleMute();
    document.querySelector('#btn-mute').textContent = muted ? '♪ Muted' : '♪ Sound';
    Render.toast(muted ? 'Sound muted.' : 'Sound on.');
  },
  closeModal() { Render.closeModal(); },
};

/* Deterministic screenshot states: real game states, staged for the camera. */
function setupShot(name, seed) {
  if (name === 'archetypes') { Render.archetypes(); return; }
  newRun(seed, 'thorn_warden');
  if (name === 'map') {
    [0, 1, 2, 3, 4, 5].forEach(col => {
      G.columns[col][0].done = true;
    });
    G.col = 5; G.roomsCleared = 6; G.hp = 54; G.essence = 96;
    G.relics = ['glass_thorn', 'sun_lens'];
    G.deck.push({ id: 'sunburst_bloom', up: false }, { id: 'ironroot', up: true },
      { id: 'moth_swarm', up: false }, { id: 'glowcap', up: false });
    G.screen = 'map'; Render.map();
    return;
  }
  if (name === 'victory') {
    G.col = 14; G.roomsCleared = 15; G.kills = 19; G.essence = 262; G.hp = 31;
    G.relics = ['glass_thorn', 'verdant_core', 'amber_dew', 'golden_shears'];
    G.deck.push({ id: 'sunburst_bloom', up: true }, { id: 'ancient_seed', up: false },
      { id: 'deep_harvest', up: false }, { id: 'moth_swarm', up: false },
      { id: 'glowcap', up: true }, { id: 'crystal_bark', up: false },
      { id: 'harvest_festival', up: false }, { id: 'war_root', up: false },
      { id: 'amber_spear', up: true }, { id: 'dream_moss', up: false });
    G.screen = 'victory'; Render.endScreen(true);
    return;
  }
  const boss = name === 'boss';
  G.col = boss ? 14 : 7;
  G.roomsCleared = boss ? 14 : 7;
  G.hp = boss ? 48 : 57;
  G.essence = boss ? 238 : 112;
  G.relics = boss ? ['glass_thorn', 'verdant_core', 'spore_crown', 'golden_shears']
    : ['glass_thorn', 'amber_dew', 'sun_lens'];
  G.deck.push({ id: 'sunburst_bloom', up: false }, { id: 'ironroot', up: true },
    { id: 'venom_orchid', up: false }, { id: 'moth_swarm', up: false },
    { id: 'glowcap', up: false }, { id: 'crystal_bark', up: false });
  [0, 1, 2, 3, 4, 5, 6].forEach(col => { G.columns[col][0].done = true; });
  const node = boss
    ? { col: 14, row: 0, type: 'boss', done: false, encounter: ['garden_heart'] }
    : { col: 7, row: 0, type: 'combat', done: false, encounter: ['briar_hound', 'lantern_leech'] };
  G.currentNode = node;
  Combat.startCombat(node);
  const c = G.combat;
  if (boss) { c.enemies[0].hp = 92; c.enemies[0].phase = 1; c.enemies[0].poison = 6; }
  else { c.enemies[0].hp = 27; c.enemies[1].poison = 4; }
  c.lanes[0] = { cardId: 'thorn_seed', stage: 3, hp: 16, maxHp: 16, up: false };
  c.lanes[1] = { cardId: 'ironroot', stage: 1, hp: 9, maxHp: 9, up: true };
  c.lanes[2] = { cardId: 'moonflower', stage: 0, hp: 6, maxHp: 6, up: false };
  c.block = 8; c.strength = 1; c.turn = boss ? 6 : 3; c.energy = 3;
  c.hand = [
    { id: 'sunburst_bloom', up: false }, { id: 'moth_swarm', up: false },
    { id: 'crystal_bark', up: false }, { id: 'harvest_festival', up: false },
    { id: 'venom_orchid', up: false },
  ];
  c.drawPile = G.deck.slice(0, 7).map(x => ({ ...x }));
  c.discardPile = [{ id: 'root_snare', up: false }, { id: 'green_pulse', up: false }];
  G.log = boss
    ? ['The Garden Heart cracks open. Corruption spreads!',
       'Harvest BLOOM plants before WITHER strikes the Bloom lane.']
    : ['Thorn Seed is OVERGROWN. Harvest it for 27 before it draws a strike.',
       'Lantern Leech intends SCORCH on your Stem lane.'];
  G.screen = 'combat';
  Render.combat();
  /* Action moment for the camera: real float numbers from live state. */
  setTimeout(() => {
    Render.floatNum(boss ? '☠ -6' : '-17', c.enemies[0], boss ? '#d8a7ff' : '#ffb3a7');
    Render.floatNum('🌸 +17', 'lane0', '#b6e35b');
  }, 420);
}

document.querySelector('#backdrop').innerHTML = Art.backdrop();
makeFireflies();
fitStage();
window.addEventListener('resize', fitStage);
document.addEventListener('pointerdown', () => GameAudio.unlock(), { once: true });
document.querySelector('#btn-deck').onclick = () => UI.showDeck();
document.querySelector('#btn-mute').onclick = () => UI.toggleMute();
document.querySelector('#btn-help').onclick = () => UI.showHelp();
document.addEventListener('keydown', e => {
  if (e.code === 'Space' && G && G.screen === 'combat') { e.preventDefault(); UI.endTurn(); }
  else if (e.key === 'd' || e.key === 'D') UI.showDeck();
  else if (e.key === 'm' || e.key === 'M') UI.toggleMute();
  else if (e.key === 'h' || e.key === 'H') UI.showHelp();
  else if (e.key === 'Escape') { window.SEL.handIdx = null; Render.closeModal();
    if (G && G.screen === 'combat') Render.combat(); }
});
Combat.hooks.float = Render.floatNum;
Combat.hooks.shake = Render.shake;
Combat.hooks.sound = name => GameAudio.play(name);
const params = new URLSearchParams(location.search);
if (params.has('shot')) setupShot(params.get('shot'), Number(params.get('seed') || 1));
else Render.menu(menuSeed);
window.__rootbound = { get G() { return G; }, UI, Combat, CARDS, ENEMIES, ARCHETYPES, GameAudio, newRun };
