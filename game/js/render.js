/* ROOTBOUND rendering: menu, branching room map, combat battlefield with
   three growth lanes, rewards, events, rest, victory and defeat.
   Big type and high contrast so every screen reads when shrunk. */
'use strict';
const Render = (() => {
  const $ = sel => document.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"]/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  function cardHtml(inst, opts) {
    opts = opts || {};
    const def = CARDS[inst.id];
    const classes = ['card', 'type-' + def.type, def.rarity,
      inst.up ? 'upgraded' : '', opts.selected ? 'selected' : '',
      opts.unplayable ? 'unplayable' : '', opts.pickable ? 'pickable' : ''].join(' ');
    return `<div class="${classes}" ${opts.onclick ? `onclick="${opts.onclick}"` : ''}
      title="${esc(def.name)} — ${esc(def.text.replace(/<[^>]+>/g, ''))}">
      <div class="card-art">${Art.cardArt(def.motif, def.color, def.bg)}</div>
      <div class="cost"><b>${def.cost}</b></div>
      <div class="rarity">${def.rarity.toUpperCase()}</div>
      <div class="card-name">${esc(def.name)}${inst.up === 'dmg' ? ' ⚔' : inst.up === 'util' ? ' ✦' : inst.up ? '+' : ''}</div>
      <div class="card-type">${def.type.toUpperCase()}${def.exhaust ? ' · EXHAUST' : ''}</div>
      <div class="card-text">${def.text}</div>
    </div>`;
  }
  function hud() {
    const el = $('#hud');
    if (!G) { el.innerHTML = ''; $('#deck-count').textContent = '12'; return; }
    const room = G.currentNode
      ? 'Room ' + (G.col + 1) + ' / 45 · Act ' + (actOf(G.col) + 1) + ' · ' + ROOM_META[G.currentNode.type].label
      : 'Choose your path';
    el.innerHTML =
      `<span class="hud-item hud-hp">❤️ ${G.hp} / ${G.maxHp}</span>
       <span class="hud-item hud-ess">✦ ${G.essence} essence</span>
       <span class="hud-item hud-room">🌿 ${room}</span>
       <span class="hud-item" title="${esc(seasonOf(G.col).text)}">${seasonOf(G.col).icon} ${seasonOf(G.col).name}</span>
       <span class="hud-item">${G.relics.length
         ? G.relics.map(id => `<span class="relic-dot" title="${esc(RELICS[id].name)}: ${esc(RELICS[id].text)}">${Art.relicIcon(id)}</span>`).join('')
         : 'No relics yet'}</span>`;
    $('#deck-count').textContent = G.deck.length;
  }
  function archetypes() {
    GameAudio.setMode('menu');
    const panels = ARCHETYPES.map(a => {
      const counts = {};
      a.deck.forEach(id => { counts[id] = (counts[id] || 0) + 1; });
      const deckList = Object.entries(counts)
        .map(([id, n]) => `${esc(CARDS[id].name)}${n > 1 ? ' ×' + n : ''}`).join(' · ');
      return `<div class="arch-panel panel" style="--arch:${a.color}"
          onclick="UI.startRun('${a.id}')">
        <div class="arch-icon">${a.icon}</div>
        <div class="arch-name">${a.name}</div>
        <div class="arch-tag">${esc(a.tagline)}</div>
        <p class="arch-desc">${esc(a.desc)}</p>
        <div class="arch-cards">${a.showcase.map(id =>
          cardHtml({ id, up: false })).join('')}</div>
        <div class="arch-relic">✦ Starts with <b>${esc(RELICS[a.relic].name)}</b>:
          ${esc(RELICS[a.relic].text)}</div>
        <div class="arch-deck">12-card deck: ${deckList}</div>
        <button class="big-btn arch-btn">PLAY ${a.name}</button>
      </div>`;
    }).join('');
    $('#screen').innerHTML = `<div id="arch-screen">
      <div class="screen-title">CHOOSE YOUR BOTANIST</div>
      <div class="screen-sub">THREE ARCHETYPES · THREE WAYS TO GROW · ONE GARDEN HEART</div>
      <div id="arch-row">${panels}</div>
    </div>`;
    hud();
  }
  function petSelect(archetypeId) {
    GameAudio.setMode('menu');
    const arch = ARCHETYPES.find(a => a.id === archetypeId);
    const panels = Object.entries(PETS).map(([id, pet]) =>
      `<div class="pet-panel panel" style="--arch:${pet.color}"
          onclick="UI.choosePet('${archetypeId}','${id}')">
        <div class="pet-art">${Art.petArt(id)}</div>
        <div class="pet-name">${pet.icon} ${pet.name.toUpperCase()}</div>
        <div class="pet-skill">${pet.skill} · every ${pet.every} turn${pet.every > 1 ? 's' : ''}</div>
        <p class="arch-desc">${esc(pet.text)}</p>
        <button class="big-btn arch-btn">CHOOSE ${pet.name.toUpperCase()}</button>
      </div>`).join('');
    $('#screen').innerHTML = `<div id="arch-screen">
      <div class="screen-title">CHOOSE YOUR COMPANION</div>
      <div class="screen-sub">${esc(arch.name)} · ONE PET NOW · FIND A SECOND IN PET GROVES, EVENTS AND ELITE REWARDS · PETS LEVEL UP AFTER ACT BOSSES</div>
      <div id="pet-row">${panels}</div>
    </div>`;
    hud();
  }
  function petsHtml() {
    if (!G.pets || !G.pets.length) return '';
    return `<div id="pets">${G.pets.map(pet => {
      const def = PETS[pet.id];
      const left = Math.max(0, def.every - (pet.cooldown || 0));
      return `<div class="pet-chip panel" title="${esc(def.name)} Lv ${pet.level}: ${esc(def.text)}">
        <div class="pet-chip-art">${Art.petArt(pet.id)}</div>
        <div class="pet-chip-text">
          <div class="pet-chip-name">${esc(def.name)}</div>
          <div class="pet-chip-skill">${esc(def.skill)}</div>
          <div class="pet-chip-level">Lv ${pet.level} · ${left <= 1 ? 'ready' : 'in ' + left}</div>
        </div>
      </div>`;
    }).join('')}</div>`;
  }
  function menu(seed) {
    GameAudio.setMode('menu');
    $('#screen').innerHTML = `<div id="menu">
      <div class="game-title">ROOTBOUND</div>
      <div class="game-subtitle">THE LAST GREENHOUSE</div>
      <div class="tagline">PLANT YOUR STRATEGY. HARVEST YOUR SURVIVAL.</div>
      <div class="menu-card">
        <button class="big-btn" onclick="UI.newRun()">🌱 NEW RUN</button>
        <button class="big-btn secondary" onclick="UI.showHelp()">HOW TO PLAY</button>
        <button class="big-btn secondary" onclick="UI.showSettings()">SETTINGS</button>
        <div class="seed-line">Run seed ${seed} · 45 rooms · 3 acts · 5 bosses · Garden Heart last · permadeath</div>
      </div>
    </div>`;
    hud();
  }
  function nodePos(node) {
    const x = 34 + node.col * 26.2;
    const count = G.columns[node.col].length;
    const y = count === 1 ? 262 : node.row === 0 ? 150 : 374;
    return { x, y };
  }
  function map() {
    GameAudio.setMode('map');
    let lines = '';
    G.columns.forEach((column, col) => {
      if (col === 0) return;
      column.forEach(node => {
        G.columns[col - 1].forEach(prev => {
          const a = nodePos(prev), b = nodePos(node);
          const travelled = prev.done && node.done;
          lines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
            stroke="${travelled ? '#75f2b5' : 'rgba(241,235,221,.34)'}"
            stroke-width="${travelled ? 5 : 3.5}" stroke-dasharray="${travelled ? '' : '7 7'}"/>`;
        });
      });
    });
    const available = new Set(availableNodes().map(n => n.col + ':' + n.row));
    const nodes = G.columns.flat().map(node => {
      const p = nodePos(node), meta = ROOM_META[node.type];
      const cls = ['map-node', node.type, node.done ? 'done' : '',
        available.has(node.col + ':' + node.row) ? 'available' : ''].join(' ');
      const click = available.has(node.col + ':' + node.row)
        ? `onclick="UI.chooseNode(${node.col},${node.row})"` : '';
      return `<div class="${cls}" style="left:${p.x}px;top:${p.y}px" ${click}
        title="${meta.label}"><div class="node-icon">${meta.icon}</div>
        <div class="node-label">${meta.label}</div></div>`;
    }).join('');
    $('#screen').innerHTML = `<div id="map-screen">
      <div class="screen-title">THE GREENHOUSE DEPTHS</div>
      <div class="screen-sub">CHOOSE A GLOWING ROOM · 45 ROOMS · 3 ACTS · A BOSS ENDS EACH ACT · GARDEN HEART LAST</div>
      <div id="map-board"><svg id="map-svg" viewBox="0 0 1220 520">${lines}</svg>
        ${[0, 1, 2].map(act => `<div class="act-band act-${act}" style="left:${act * 393 + 8}px">
          <div class="act-label"><b>${ACT_NAMES[act]}</b>
          <i>${SEASONS[act].icon} ${SEASONS[act].name}</i></div></div>`).join('')}${nodes}</div>
      <div class="map-legend"><span>⚔️ Combat</span><span>👹 Elite (relic)</span>
        <span>✨ Event</span><span>🌿 Rest / Upgrade</span><span>🐾 Pet Grove</span><span>🌺 Boss</span></div>
    </div>`;
    hud();
  }
  function miniMap() {
    const rows = G.columns.map((column, col) => {
      const node = column.find(n => n.done) || column[0];
      const meta = ROOM_META[node.type];
      const cls = col < G.col || (col === G.col && G.currentNode && G.currentNode.done) ? 'done'
        : col === G.col ? 'current' : '';
      return `<div class="mini-node ${cls}" title="${col + 1}. ${meta.label}"><span>${meta.icon}</span>${col + 1}</div>`;
    }).join('');
    return `<div id="mini-map" class="panel"><h4>MAP · ACT ${actOf(Math.max(0, G.col)) + 1}/3</h4><div class="mini-grid">${rows}</div></div>`;
  }
  function intentNext(enemy) {
    const def = ENEMIES[enemy.id];
    const pattern = def.phases ? def.phases[bossPhase(enemy)] : def.pattern;
    return pattern[(enemy.turn + 1) % pattern.length];
  }
  function intentHtml(enemy) {
    const intent = intentFor(enemy), next = intentNext(enemy);
    const icons = { attack: '⚔', lane: '✿', guard: '⛨', poison: '☠', buff: '▲' };
    const value = intent.value + Math.max(0, enemy.strength);
    return `<div class="intent ${intent.kind}" title="Next enemy action">
      ${icons[intent.kind]} ${esc(intent.label)} · <b>${value}</b>
      <span class="intent-next">then ${icons[next.kind]} ${next.value}</span></div>`;
  }
  /* Honest turn forecast, computed from live combat state. */
  function forecastHtml(c) {
    let incoming = 0; const laneHits = [], notes = [];
    c.enemies.filter(e => e.hp > 0).forEach(enemy => {
      const intent = intentFor(enemy);
      const value = intent.value + Math.max(0, enemy.strength);
      if (intent.kind === 'attack') incoming += value;
      else if (intent.kind === 'lane') {
        const plant = c.lanes[intent.lane];
        if (plant) laneHits.push(`${LANE_NAMES[intent.lane]} lane takes ${value}` +
          (plant.hp - value <= 0 ? `, ${CARDS[plant.cardId].name} DIES` : `, plant at ${plant.hp - value} HP`));
        else { incoming += Math.max(1, Math.floor(value / 2));
          laneHits.push(`${LANE_NAMES[intent.lane]} lane empty, roots lash you`); }
      } else if (intent.kind === 'poison') notes.push(`+${value} Poison on you`);
      else if (intent.kind === 'guard') notes.push(`${enemy.name} guards ${value}`);
      else if (intent.kind === 'buff') notes.push(`${enemy.name} +${value} Strength`);
      if (enemy.poison > 0) notes.push(`${enemy.name} ☠-${enemy.poison}`);
    });
    const through = Math.max(0, incoming - c.block) + c.poison;
    const growing = c.lanes.map((plant, i) => {
      if (!plant) return null;
      const def = CARDS[plant.cardId];
      if (plant.stage === 3)
        return `🌺 OVERGROWTH ${def.name} harvest ${Math.ceil(def.plant.values[2] * 1.6)} ${def.plant.kind} (draws +3 lane hits)`;
      return plant.stage < 3
        ? `${def.name} → ${STAGE_NAMES[plant.stage + 1]}`
        : `harvest ${def.name}`;
    }).filter(Boolean);
    const parts = [`<b class="fc-take">END TURN: YOU TAKE ${through}</b>` +
      (incoming ? ` <span>(${incoming} incoming${c.block ? `, ${c.block} Block` : ''}${c.poison ? `, ${c.poison} Poison tick` : ''})</span>` : '')];
    if (laneHits.length) parts.push(`<span class="fc-lane">🥀 ${laneHits.join(' · ')}</span>`);
    if (growing.length) parts.push(`<span class="fc-grow">🌱 ${growing.join(' · ')}</span>`);
    if (notes.length) parts.push(`<span>${notes.join(' · ')}</span>`);
    parts.push(`<span class="fc-grow">⛓ chain ${c.harvestsThisTurn || 0}/3 · ${seasonOf(G.col).icon} ${seasonOf(G.col).name}</span>`);
    return `<div id="forecast"><span class="fc-label">PLAN</span>${parts.join('<span class="fc-sep">|</span>')}</div>`;
  }
  function contentFooter() {
    return `<div id="content-footer">
      <span><b>204</b> CARDS</span><span><b>3</b> ARCHETYPES</span><span><b>6</b> PETS</span>
      <span><b>40</b> CREATURES + <b>10</b> ELITES + <b>5</b> BOSSES</span>
      <span><b>36</b> RELICS</span><span><b>24</b> EVENTS</span><span><b>45</b> ROOMS · <b>3</b> ACTS</span>
      <span><b>4</b> GROWTH STAGES</span><span><b>3</b> SEASONS</span><span>PERMADEATH</span></div>`;
  }
  function statusPills(block, poison, strength) {
    let out = '';
    if (block > 0) out += `<span class="status-pill block">🛡️ ${block} Block</span>`;
    if (poison > 0) out += `<span class="status-pill poison">☠️ ${poison} Poison</span>`;
    if (strength !== 0) out += `<span class="status-pill strength">💪 ${strength > 0 ? '+' : ''}${strength} Strength</span>`;
    return out;
  }
  function combat() {
    GameAudio.setMode(G.currentNode && G.currentNode.type === 'boss' ? 'boss' : 'combat');
    const c = G.combat;
    const selected = window.SEL && window.SEL.handIdx !== null ? c.hand[window.SEL.handIdx] : null;
    const selectedDef = selected ? CARDS[selected.id] : null;
    const threatened = new Set(c.enemies.filter(e => e.hp > 0)
      .map(e => intentFor(e)).filter(i => i.kind === 'lane').map(i => i.lane));
    const enemies = c.enemies.map((enemy, i) => {
      const targetable = selectedDef && selectedDef.target === 'enemy' && enemy.hp > 0;
      return `<div class="enemy ${enemy.boss ? 'boss' : ''} ${enemy.hp <= 0 ? 'dead' : ''}
          ${targetable ? 'targetable' : ''}" id="enemy-${i}" onclick="UI.clickEnemy(${i})">
        ${enemy.hp > 0 ? intentHtml(enemy) : ''}
        <div class="enemy-art">${Art.enemyArt[enemy.id] ? Art.enemyArt[enemy.id]() : Art.creatureArt(ENEMIES[enemy.id])}</div>
        <div class="fighter-name">${esc(enemy.name)}</div>
        <div class="hpbar"><div class="fill" style="width:${Math.max(0, enemy.hp / enemy.maxHp * 100)}%"></div>
          <div class="hptext">❤️ ${Math.max(0, enemy.hp)} / ${enemy.maxHp}</div></div>
        <div class="status-row">${statusPills(enemy.block, enemy.poison, enemy.strength)}</div>
      </div>`;
    }).join('');
    const lanes = c.lanes.map((plant, i) => {
      const plantable = selectedDef && selectedDef.target === 'lane' && !plant;
      const plantTarget = selectedDef && selectedDef.target === 'plant' && plant;
      const def = plant ? CARDS[plant.cardId] : null;
      return `<div class="lane ${LANE_NAMES[i].toLowerCase()} ${plantable || plantTarget ? 'plantable' : ''}
          ${threatened.has(i) ? 'threatened' : ''} ${plant ? 'harvestable' : ''}"
          id="lane-${i}" onclick="UI.clickLane(${i})">
        <div class="lane-head">${['🌰', '🌿', '🌸'][i]} ${LANE_NAMES[i]} LANE</div>
        ${plant ? `<div class="stage-pips">${[0, 1, 2, 3].map(s =>
            `<i class="${s <= plant.stage ? 'on' : ''}"></i>`).join('')}</div>
          <div class="harvest-hint">CLICK TO HARVEST</div>
          <div class="plant">${Art.plant(plant.stage, def.plant.hue)}</div>
          <div class="plant-tag">${esc(def.name)} · ${STAGE_NAMES[plant.stage]} · ❤️ ${plant.hp}</div>`
        : `<div class="empty-hint">Empty soil<br>plant a SEED card here</div>`}
        <div class="soil"></div>
      </div>`;
    }).join('');
    const hand = c.hand.map((inst, i) => cardHtml(inst, {
      selected: window.SEL && window.SEL.handIdx === i,
      unplayable: !Combat.canPlay(inst),
      onclick: `UI.clickCard(${i})`,
    })).join('');
    const hint = !selectedDef ? ''
      : selectedDef.target === 'enemy' ? '⚔️ Choose an enemy target'
      : selectedDef.target === 'lane' ? '🌱 Choose an empty growth lane to plant'
      : selectedDef.target === 'plant' ? '✨ Choose a planted card'
      : 'Click the card again to play it';
    const logLines = G.log.slice(-4).map((line, i, arr) =>
      `<div class="log-line ${i < arr.length - 2 ? 'old' : ''}">${esc(line)}</div>`).join('');
    $('#screen').innerHTML = `<div id="combat">
      <div id="signature-banner">🌱 Plant <b>SEED</b> cards in the three lanes. They grow
        <b>Seed → Sprout → Bloom → Overgrowth</b>. <b>Harvest</b> before intents strike, chain harvests for bonuses.</div>
      <div id="battlefield">
        <div id="combat-log">${logLines}</div>
        <div id="player-side">
          <div id="player-art">${Art.botanist()}</div>
          <div class="fighter-name">THE BOTANIST</div>
          <div class="hpbar player"><div class="fill" style="width:${G.hp / G.maxHp * 100}%"></div>
            <div class="hptext">❤️ ${G.hp} / ${G.maxHp}</div></div>
          <div class="status-row">${statusPills(c.block, c.poison, c.strength)}</div>
          ${petsHtml()}
        </div>
        <div id="enemies">${enemies}</div>
      </div>
      ${miniMap()}
      <div id="lanes">${lanes}${c.lanes[1] && (c.lanes[0] || c.lanes[2])
        ? '<div class="synergy-link" title="Stem synergy: side harvests +2">🔗 STEM SYNERGY +2</div>' : ''}</div>
      ${forecastHtml(c)}
      ${contentFooter()}
      ${hint ? `<div id="target-hint">${hint}</div>` : ''}
      <div id="hand-zone">
        <div id="energy-orb"><div class="energy-num">${c.energy}/${c.maxEnergy}</div>
          <div class="energy-label">ENERGY</div></div>
        <div id="hand">${hand || '<div style="font-size:19px;font-weight:800;padding-bottom:80px">Hand empty. End your turn.</div>'}</div>
        <button id="end-turn" onclick="UI.endTurn()" ${c.over ? 'disabled' : ''}>END TURN ➤</button>
        <button class="pile-btn" id="draw-pile" onclick="UI.showPile('draw')">🂠 Draw ${c.drawPile.length}</button>
        <button class="pile-btn" id="discard-pile" onclick="UI.showPile('discard')">Discard ${c.discardPile.length} 🂡</button>
      </div>
    </div>`;
    hud();
  }
  function reward() {
    GameAudio.setMode('map');
    const r = G.reward;
    $('#screen').innerHTML = `<div class="center-screen">
      <div class="screen-title">🌿 CHAMBER CLEARED</div>
      <div class="screen-sub">+${r.essence} ESSENCE${r.relic ? ' · RELIC FOUND: ' + esc(RELICS[r.relic].name).toUpperCase() : ''}${r.pet ? ' · PET JOINED: ' + esc(PETS[r.pet].name).toUpperCase() : ''} · CHOOSE A CARD</div>
      <div class="reward-row">${r.choices.map(id =>
        cardHtml({ id, up: false }, { onclick: `UI.chooseReward('${id}')` })).join('')}</div>
      <button class="big-btn secondary" onclick="UI.chooseReward(null)">SKIP REWARD</button>
    </div>`;
    hud();
  }
  function eventScreen() {
    const ev = G.event;
    $('#screen').innerHTML = `<div class="center-screen">
      <div class="screen-title">${ev.icon} ${esc(ev.title)}</div>
      <div class="screen-sub">${esc(ev.text)}</div>
      <div class="choice-row">${ev.choices.map((choice, i) =>
        `<div class="choice-card panel" onclick="UI.eventChoice(${i})">
           <div class="choice-icon">${choice.icon}</div><h3>${esc(choice.title)}</h3>
           <p>${esc(choice.text)}</p></div>`).join('')}</div>
    </div>`;
    hud();
  }
  function rest() {
    $('#screen').innerHTML = `<div class="center-screen">
      <div class="screen-title">🌿 THE QUIET ATRIUM</div>
      <div class="screen-sub">REST AMONG SAFE ROOTS, OR SHARPEN YOUR GARDEN</div>
      <div class="choice-row">
        <div class="choice-card panel" onclick="UI.restChoice('heal')">
          <div class="choice-icon">💚</div><h3>Rest</h3>
          <p>Heal ${Math.round(G.maxHp * 0.3)} HP. Current HP ${G.hp} / ${G.maxHp}.</p></div>
        <div class="choice-card panel" onclick="UI.restChoice('upgrade')">
          <div class="choice-icon">🌸</div><h3>Cultivate</h3>
          <p>Upgrade one card in your deck. Upgraded cards hit, block and heal harder.</p></div>
      </div>
    </div>`;
    hud();
  }
  function endScreen(won) {
    GameAudio.setMode('menu');
    const stats = `<div class="end-summary">
      <div class="end-stat panel"><div class="num">${G.roomsCleared}</div><div class="lbl">ROOMS CLEARED</div></div>
      <div class="end-stat panel"><div class="num">${G.kills}</div><div class="lbl">CREATURES FELLED</div></div>
      <div class="end-stat panel"><div class="num">${G.deck.length}</div><div class="lbl">CARDS IN DECK</div></div>
      <div class="end-stat panel"><div class="num">${G.essence}</div><div class="lbl">ESSENCE</div></div>
    </div>`;
    $('#screen').innerHTML = won
      ? `<div class="center-screen">
          <div id="victory-art">${Art.enemyArt.garden_heart()}</div>
          <div class="screen-title">🌺 THE SEED LIVES</div>
          <div class="screen-sub">THE GARDEN HEART IS STILL. THE LAST GREENHOUSE BREATHES AGAIN.</div>
          ${stats}
          <button class="big-btn" onclick="UI.newRun()">🌱 NEW RUN</button>
          <button class="big-btn secondary" onclick="UI.toMenu()">MAIN MENU</button>
        </div>`
      : `<div class="center-screen">
          <div class="screen-title">🥀 ROOTBOUND</div>
          <div class="screen-sub">THE GREENHOUSE CLAIMS ANOTHER BOTANIST IN ROOM ${G.col + 1}</div>
          ${stats}
          <button class="big-btn" onclick="UI.newRun()">🌱 TRY AGAIN</button>
          <button class="big-btn secondary" onclick="UI.toMenu()">MAIN MENU</button>
        </div>`;
    hud();
  }
  function modal(html) {
    const el = $('#modal');
    el.innerHTML = `<div class="modal-box panel">${html}
      <button class="big-btn secondary" onclick="UI.closeModal()">CLOSE</button></div>`;
    el.classList.remove('hidden');
  }
  function closeModal() { $('#modal').classList.add('hidden'); $('#modal').innerHTML = ''; }
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function floatNum(text, where, color) {
    const stage = $('#stage');
    let x = 300, y = 300;
    const target = where === 'player' ? $('#player-side')
      : typeof where === 'string' && where.startsWith('lane') ? $('#lane-' + where.slice(4))
      : where && typeof where === 'object'
        ? document.querySelectorAll('.enemy')[G.combat.enemies.indexOf(where)] : null;
    if (target) {
      const r = target.getBoundingClientRect(), s = stage.getBoundingClientRect();
      const scale = s.width / 1280;
      x = (r.left - s.left) / scale + r.width / scale / 2 - 24;
      y = (r.top - s.top) / scale + (typeof where === 'string' && where.startsWith('lane') ? 14 : 64);
    }
    const el = document.createElement('div');
    el.className = 'float-num'; el.textContent = text;
    el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.color = color || '#fff';
    stage.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
  function shake(where) {
    const target = where === 'player' ? $('#player-side')
      : typeof where === 'string' && where.startsWith('lane') ? $('#lane-' + where.slice(4))
      : where && typeof where === 'object'
        ? document.querySelectorAll('.enemy')[G.combat.enemies.indexOf(where)] : null;
    if (!target) return;
    target.classList.remove('shake'); void target.offsetWidth;
    target.classList.add('shake');
  }
  return { menu, archetypes, petSelect, map, combat, reward, eventScreen, rest, endScreen,
    modal, closeModal, toast, floatNum, shake, cardHtml, hud, esc };
})();
