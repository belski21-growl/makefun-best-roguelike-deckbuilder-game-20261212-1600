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
  if (G.col >= 8) { G.screen = 'victory'; Render.endScreen(true); return; }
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
  ];
  return events[Math.floor(G.rng() * events.length)];
}

window.UI = {
  newRun() {
    GameAudio.unlock();
    const params = new URLSearchParams(location.search);
    const seed = params.has('seed') ? Number(params.get('seed')) : menuSeed;
    menuSeed = Math.floor(Math.random() * 900000) + 100000;
    newRun(seed);
    G.screen = 'map';
    Render.map();
    Render.toast('Choose a glowing room. Survive 9 rooms.');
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
      { pickable: !inst.up, onclick: inst.up ? '' : `UI.upgradeCard(${i})` })).join('');
    Render.modal(`<h2>🌸 CULTIVATE A CARD</h2>
      <p>Choose one card to upgrade permanently.</p>
      <div class="deck-grid">${cards}</div>`);
  },
  upgradeCard(i) {
    G.deck[i].up = true;
    Render.closeModal();
    Render.toast(CARDS[G.deck[i].id].name + ' upgraded.');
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
      <p>You are the last botanist. Cross <b>9 greenhouse rooms</b>, build your deck,
      and defeat <b>THE GARDEN HEART</b>. Death ends the run.</p>
      <ul>
        <li><b>Energy:</b> 3 per turn. Click a card, then its target. Click a
          no-target card twice to play it.</li>
        <li><b>Growth lanes:</b> SEED cards plant into the ROOT, STEM or BLOOM lane.
          Plants grow SEED → SPROUT → BLOOM at the start of your turns.
          <b>Click a plant to harvest</b> it for stage-scaled effects.</li>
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
  newRun(seed);
  if (name === 'map') {
    [0, 1, 2].forEach(col => {
      G.columns[col][0].done = true;
    });
    G.col = 2; G.roomsCleared = 3; G.hp = 54; G.essence = 46;
    G.relics = ['glass_thorn'];
    G.deck.push({ id: 'sunburst_bloom', up: false }, { id: 'ironroot', up: true });
    G.screen = 'map'; Render.map();
    return;
  }
  if (name === 'victory') {
    G.col = 8; G.roomsCleared = 9; G.kills = 11; G.essence = 148; G.hp = 31;
    G.relics = ['glass_thorn', 'verdant_core', 'amber_dew'];
    G.deck.push({ id: 'sunburst_bloom', up: true }, { id: 'ancient_seed', up: false },
      { id: 'deep_harvest', up: false });
    G.screen = 'victory'; Render.endScreen(true);
    return;
  }
  const boss = name === 'boss';
  G.col = boss ? 8 : 2;
  G.roomsCleared = boss ? 8 : 2;
  G.hp = boss ? 48 : 57;
  G.essence = boss ? 132 : 38;
  G.relics = boss ? ['glass_thorn', 'verdant_core', 'spore_crown'] : ['glass_thorn', 'amber_dew'];
  G.deck.push({ id: 'sunburst_bloom', up: false }, { id: 'ironroot', up: true },
    { id: 'venom_orchid', up: false });
  [0, 1].forEach(col => { G.columns[col][0].done = true; });
  const node = boss
    ? { col: 8, row: 0, type: 'boss', done: false, encounter: ['garden_heart'] }
    : { col: 2, row: 0, type: 'combat', done: false, encounter: ['thornling', 'spore_wraith'] };
  G.currentNode = node;
  Combat.startCombat(node);
  const c = G.combat;
  if (boss) { c.enemies[0].hp = 92; c.enemies[0].phase = 1; c.enemies[0].poison = 6; }
  else { c.enemies[0].hp = 24; c.enemies[1].poison = 4; }
  c.lanes[0] = { cardId: 'thorn_seed', stage: 2, hp: 12, maxHp: 12, up: false };
  c.lanes[1] = { cardId: 'ironroot', stage: 1, hp: 9, maxHp: 9, up: true };
  c.lanes[2] = { cardId: 'moonflower', stage: 0, hp: 6, maxHp: 6, up: false };
  c.block = 8; c.strength = 1; c.turn = boss ? 6 : 3;
  c.hand = [
    { id: 'sunburst_bloom', up: false }, { id: 'botanical_strike', up: false },
    { id: 'barkguard', up: false }, { id: 'deep_harvest', up: false },
    { id: 'venom_orchid', up: false },
  ];
  c.drawPile = G.deck.slice(0, 7).map(x => ({ ...x }));
  c.discardPile = [{ id: 'root_snare', up: false }, { id: 'green_pulse', up: false }];
  G.log = boss
    ? ['The Garden Heart cracks open. Corruption spreads!',
       'Harvest BLOOM plants before WITHER strikes the Bloom lane.']
    : ['Thorn Seed grows to BLOOM. Click it to harvest for 17.',
       'Spore Wraith intends WITHER on your Bloom lane.'];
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
window.__rootbound = { get G() { return G; }, UI, Combat, CARDS, ENEMIES };
