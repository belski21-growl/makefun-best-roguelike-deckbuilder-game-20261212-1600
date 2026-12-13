/* ROOTBOUND art: every illustration is original inline SVG drawn by code.
   Visual language: bioluminescent underground greenhouse, teal fog, glowing
   amber flowers, blue-violet mushrooms, dark premium card frames. */
'use strict';
const Art = (() => {
  let uid = 0;
  const nid = () => 'g' + (++uid);

  /* ---------- greenhouse backdrop ---------- */
  function backdrop() {
    const a = nid(), b = nid(), c = nid();
    let panes = '', vines = '', shrooms = '', flowers = '', ferns = '';
    for (let i = 0; i < 7; i++) {
      const x = 40 + i * 185;
      panes += `<path d="M${x} 720 L${x} 210 Q${x + 88} 40 ${x + 176} 210 L${x + 176} 720" fill="none" stroke="rgba(150,220,200,.20)" stroke-width="7"/>`;
      panes += `<path d="M${x + 88} 720 L${x + 88} 96" stroke="rgba(150,220,200,.13)" stroke-width="4"/>`;
    }
    for (let i = 0; i < 9; i++) {
      const x = 30 + i * 150, sway = (i % 3) * 26 - 26;
      vines += `<path d="M${x} -10 Q${x + sway} 150 ${x - sway} 300 Q${x + sway} 430 ${x} 560" fill="none" stroke="rgba(24,58,42,.9)" stroke-width="${7 + (i % 3) * 3}" stroke-linecap="round"/>`;
      for (let j = 0; j < 5; j++) {
        const y = 60 + j * 105, dir = (i + j) % 2 ? 1 : -1;
        vines += `<path d="M${x} ${y} q${34 * dir} -14 ${52 * dir} 8 q-30 16 -52 -8" fill="rgba(38,92,62,.85)"/>`;
      }
    }
    const shroom = (x, y, s, col) =>
      `<g transform="translate(${x} ${y}) scale(${s})">
         <path d="M-6 0 Q-4 -34 0 -44 Q4 -34 6 0Z" fill="#bfe6dd"/>
         <path d="M-34 -40 Q0 -86 34 -40 Q16 -30 0 -34 Q-16 -30 -34 -40Z" fill="${col}"/>
         <circle cx="-14" cy="-52" r="4" fill="rgba(255,255,255,.75)"/><circle cx="12" cy="-60" r="3" fill="rgba(255,255,255,.7)"/>
       </g>`;
    shrooms = shroom(96, 714, 1.25, '#2e7fd9') + shroom(168, 720, .8, '#7a4fd0') +
      shroom(1130, 716, 1.35, '#3a5fd9') + shroom(1046, 722, .85, '#9a4fd0') +
      shroom(330, 724, .62, '#2e9fd9') + shroom(920, 724, .6, '#8456a5');
    const glowFlower = (x, y, s) => {
      let petals = '';
      for (let i = 0; i < 6; i++) {
        const ang = i * 60;
        petals += `<path d="M0 0 Q10 -34 0 -58 Q-10 -34 0 0" transform="rotate(${ang})" fill="rgba(255,170,110,.88)"/>`;
      }
      return `<g transform="translate(${x} ${y}) scale(${s})">
        <circle r="46" fill="rgba(255,170,90,.20)"/><circle r="26" fill="rgba(255,190,110,.28)"/>
        ${petals}<circle r="10" fill="#ffe9a8"/></g>`;
    };
    flowers = glowFlower(268, 196, 1.15) + glowFlower(1018, 168, 1.3) +
      glowFlower(640, 108, .72) + glowFlower(470, 300, .55) + glowFlower(838, 316, .6);
    for (let i = 0; i < 6; i++) {
      const x = 120 + i * 205;
      ferns += `<path d="M${x} 724 Q${x - 40} 640 ${x - 74} 606 M${x} 724 Q${x} 630 ${x - 8} 588 M${x} 724 Q${x + 42} 642 ${x + 76} 604" stroke="rgba(30,84,58,.95)" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    }
    return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#16302e"/><stop offset=".45" stop-color="#1d4540"/>
          <stop offset=".78" stop-color="#12291f"/><stop offset="1" stop-color="#08150f"/>
        </linearGradient>
        <radialGradient id="${b}" cx=".5" cy=".38" r=".62">
          <stop offset="0" stop-color="rgba(190,240,220,.34)"/><stop offset=".6" stop-color="rgba(120,200,180,.10)"/>
          <stop offset="1" stop-color="rgba(0,0,0,0)"/>
        </radialGradient>
        <linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(2,8,6,.72)"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#${a})"/>
      ${panes}
      <ellipse cx="640" cy="330" rx="620" ry="360" fill="url(#${b})"/>
      <path d="M470 720 Q600 560 640 470 Q690 560 830 720Z" fill="rgba(190,225,205,.10)"/>
      ${vines}${flowers}${ferns}${shrooms}
      <rect width="1280" height="720" fill="url(#${c})"/>
    </svg>`;
  }

  /* ---------- the botanist ---------- */
  function botanist() {
    const a = nid();
    return `<svg viewBox="0 0 200 260" aria-label="The last botanist">
      <defs><linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2f6b4c"/><stop offset="1" stop-color="#12291d"/></linearGradient></defs>
      <ellipse cx="100" cy="248" rx="62" ry="10" fill="rgba(0,0,0,.5)"/>
      <path d="M100 30 Q140 44 146 96 L158 238 Q100 254 42 238 L54 96 Q60 44 100 30Z" fill="url(#${a})"/>
      <path d="M100 30 Q140 44 146 96 L150 160 Q100 140 50 160 L54 96 Q60 44 100 30Z" fill="rgba(117,242,181,.14)"/>
      <path d="M66 78 Q100 40 134 78 Q128 118 100 122 Q72 118 66 78Z" fill="#e8c39a"/>
      <path d="M66 78 Q72 44 100 42 Q128 44 134 78 Q122 58 100 58 Q78 58 66 78Z" fill="#4a2c18"/>
      <path d="M60 84 Q58 30 100 22 Q142 30 140 84 Q124 52 100 50 Q76 52 60 84Z" fill="#1c4630"/>
      <path d="M60 84 Q76 52 100 50 Q124 52 140 84 L134 92 Q120 62 100 60 Q80 62 66 92Z" fill="#d9b86c"/>
      <circle cx="86" cy="88" r="4.5" fill="#241a12"/><circle cx="114" cy="88" r="4.5" fill="#241a12"/>
      <path d="M78 78 q8 -5 16 0 M106 78 q8 -5 16 0" stroke="#4a2c18" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M90 106 Q100 112 110 106" stroke="#8a5a3a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M64 124 Q100 140 136 124 L140 146 Q100 162 60 146Z" fill="#c25a8a"/>
      <path d="M70 128 Q100 142 130 128 L136 168 Q100 182 64 168Z" fill="#6b4a2a"/>
      <path d="M64 132 L136 196" stroke="#3a2410" stroke-width="10"/>
      <rect x="58" y="168" width="84" height="15" rx="6" fill="#4a3018"/>
      <rect x="72" y="183" width="22" height="28" rx="6" fill="#8a5f30"/>
      <rect x="106" y="183" width="22" height="28" rx="6" fill="#75502a"/>
      <circle cx="83" cy="197" r="6" fill="#b6e35b"/><circle cx="117" cy="197" r="6" fill="#eaa65c"/>
      <path d="M146 110 Q172 140 168 196" stroke="#e8c39a" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M168 60 L176 240" stroke="#5a4026" stroke-width="9" stroke-linecap="round"/>
      <path d="M168 60 Q150 30 172 12 Q186 36 168 60Z" fill="#75f2b5"/>
      <path d="M168 60 Q192 40 196 18 Q176 22 168 60Z" fill="#b6e35b"/>
      <circle cx="170" cy="58" r="9" fill="#ffe9a8"/><circle cx="170" cy="58" r="17" fill="rgba(255,233,168,.28)"/>
      <path d="M54 116 Q34 150 42 196" stroke="#e8c39a" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M42 196 q-4 22 12 30 q14 -12 6 -32Z" fill="#d9b86c"/>
    </svg>`;
  }

  /* ---------- enemies ---------- */
  function thornling() {
    return `<svg viewBox="0 0 220 240" aria-label="Thornling">
      <ellipse cx="110" cy="228" rx="66" ry="10" fill="rgba(0,0,0,.5)"/>
      <path d="M52 226 Q46 160 30 128 M168 226 Q176 158 192 126" stroke="#2c5a3a" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M110 226 Q104 176 110 140" stroke="#35704a" stroke-width="17" fill="none" stroke-linecap="round"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map(ang =>
        `<path d="M110 104 L${110 + 78 * Math.cos(ang * Math.PI / 180)} ${104 + 78 * Math.sin(ang * Math.PI / 180)} L${110 + 30 * Math.cos((ang + 22) * Math.PI / 180)} ${104 + 30 * Math.sin((ang + 22) * Math.PI / 180)}Z" fill="#4d8a3a"/>`).join('')}
      <circle cx="110" cy="104" r="56" fill="#5da244"/>
      <circle cx="110" cy="104" r="56" fill="none" stroke="#2c5a3a" stroke-width="5"/>
      <path d="M66 78 Q110 52 154 78 Q146 128 110 140 Q74 128 66 78Z" fill="#79c25a"/>
      <circle cx="88" cy="98" r="9" fill="#1d1206"/><circle cx="132" cy="98" r="9" fill="#1d1206"/>
      <circle cx="91" cy="95" r="3" fill="#ffe9a8"/><circle cx="135" cy="95" r="3" fill="#ffe9a8"/>
      <path d="M78 128 Q110 112 142 128 L132 146 L118 132 L104 148 L90 132Z" fill="#f1ebdd"/>
      <path d="M44 150 Q14 168 8 202 M176 150 Q206 168 212 202" stroke="#35704a" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M8 202 l-6 22 M14 204 l4 22 M212 202 l6 22 M206 204 l-4 22" stroke="#d9b86c" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  }
  function sporeWraith() {
    return `<svg viewBox="0 0 220 240" aria-label="Spore Wraith">
      <ellipse cx="110" cy="230" rx="58" ry="9" fill="rgba(0,0,0,.45)"/>
      <path d="M110 34 Q164 60 162 132 Q160 196 138 228 L122 196 L104 230 L88 196 L70 226 Q56 180 58 128 Q58 58 110 34Z" fill="rgba(132,86,165,.82)"/>
      <path d="M110 34 Q164 60 162 132 Q130 104 110 108 Q88 104 58 128 Q58 58 110 34Z" fill="rgba(190,150,230,.55)"/>
      <path d="M38 78 Q110 6 182 78 Q146 62 110 66 Q74 62 38 78Z" fill="#5b3a8a"/>
      <path d="M38 78 Q110 6 182 78 Q150 52 110 54 Q70 52 38 78Z" fill="#7a4fb0"/>
      <circle cx="76" cy="46" r="7" fill="#d8a7ff"/><circle cx="132" cy="34" r="5.5" fill="#d8a7ff"/>
      <circle cx="152" cy="58" r="4.5" fill="#d8a7ff"/>
      <ellipse cx="88" cy="104" rx="9" ry="14" fill="#14081f"/><ellipse cx="132" cy="104" rx="9" ry="14" fill="#14081f"/>
      <circle cx="88" cy="100" r="3.4" fill="#b6e35b"/><circle cx="132" cy="100" r="3.4" fill="#b6e35b"/>
      <ellipse cx="110" cy="140" rx="13" ry="19" fill="#14081f"/>
      <path d="M60 150 Q26 168 20 206 M160 150 Q194 168 200 206" stroke="rgba(150,105,195,.9)" stroke-width="13" fill="none" stroke-linecap="round"/>
      ${[[36, 196], [62, 216], [158, 214], [186, 194], [110, 222]].map(([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="5" fill="#b6e35b" opacity=".85"/>`).join('')}
    </svg>`;
  }
  function rootStalker() {
    return `<svg viewBox="0 0 240 240" aria-label="Root Stalker">
      <ellipse cx="120" cy="230" rx="80" ry="10" fill="rgba(0,0,0,.5)"/>
      ${[[-88, 60], [-70, 96], [88, 60], [70, 96]].map(([dx, dy]) =>
        `<path d="M120 140 Q${120 + dx} ${140 + dy * .4} ${120 + dx * 1.25} 228" stroke="#4a3018" stroke-width="13" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M120 62 Q176 78 182 132 Q176 182 120 190 Q64 182 58 132 Q64 78 120 62Z" fill="#5a4026"/>
      <path d="M120 62 Q176 78 182 132 Q140 104 120 108 Q98 104 58 132 Q64 78 120 62Z" fill="#75502a"/>
      <path d="M84 84 Q70 44 44 30 M156 84 Q170 44 196 30 M120 66 Q118 30 100 12" stroke="#4a3018" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M44 30 q-16 -4 -24 8 q14 8 24 -8 M196 30 q16 -4 24 8 q-14 8 -24 -8 M100 12 q-14 -10 -26 -2 q10 12 26 2" fill="#4d8a3a"/>
      <circle cx="94" cy="126" r="10" fill="#ff7a6b"/><circle cx="146" cy="126" r="10" fill="#ff7a6b"/>
      <circle cx="94" cy="126" r="4" fill="#1d0a06"/><circle cx="146" cy="126" r="4" fill="#1d0a06"/>
      <path d="M86 160 Q120 146 154 160 L144 180 L128 164 L112 182 L96 164Z" fill="#e8dcc0"/>
      <path d="M70 108 Q120 92 170 108" stroke="#35704a" stroke-width="7" fill="none"/>
      <circle cx="120" cy="96" r="8" fill="#75f2b5"/><circle cx="120" cy="96" r="16" fill="rgba(117,242,181,.25)"/>
    </svg>`;
  }
  function graftedSentinel() {
    return `<svg viewBox="0 0 240 260" aria-label="The Grafted Sentinel">
      <ellipse cx="120" cy="250" rx="76" ry="10" fill="rgba(0,0,0,.55)"/>
      <path d="M78 250 L88 150 L152 150 L162 250Z" fill="#3a2a18"/>
      <path d="M60 160 Q52 84 120 66 Q188 84 180 160 Q150 186 120 186 Q90 186 60 160Z" fill="#4a5a54"/>
      <path d="M60 160 Q52 84 120 66 Q188 84 180 160 L168 168 Q176 96 120 80 Q64 96 72 168Z" fill="#66786e"/>
      <path d="M92 96 h56 v44 q-28 16 -56 0Z" fill="#2c3a34"/>
      <rect x="100" y="110" width="40" height="8" rx="4" fill="#75f2b5"/>
      <path d="M120 66 Q104 30 74 18 M120 66 Q120 26 104 6 M120 66 Q140 32 170 20" stroke="#4a3018" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M74 18 q-20 -8 -30 6 q16 12 30 -6 M170 20 q20 -8 30 6 q-16 12 -30 -6" fill="#35704a"/>
      <path d="M58 128 Q18 150 14 208 M182 128 Q222 150 226 208" stroke="#4a5a54" stroke-width="24" fill="none" stroke-linecap="round"/>
      <circle cx="14" cy="214" r="17" fill="#66786e"/><circle cx="226" cy="214" r="17" fill="#66786e"/>
      <path d="M96 186 q24 14 48 0 l-6 34 q-18 10 -36 0Z" fill="#d9b86c"/>
      <circle cx="120" cy="158" r="13" fill="#eaa65c"/><circle cx="120" cy="158" r="24" fill="rgba(234,166,92,.28)"/>
      <path d="M84 210 q36 -14 72 0" stroke="#35704a" stroke-width="8" fill="none"/>
    </svg>`;
  }
  function gardenHeart() {
    const a = nid();
    let petals = '', roots = '';
    for (let i = 0; i < 8; i++) {
      petals += `<path d="M200 118 Q222 44 200 6 Q178 44 200 118" transform="rotate(${i * 45} 200 118)" fill="${i % 2 ? '#a04a7a' : '#c25a8a'}" stroke="#5b2340" stroke-width="3"/>`;
    }
    for (let i = 0; i < 7; i++) {
      const x = 60 + i * 47;
      roots += `<path d="M200 210 Q${x + 30} 258 ${x} 306" stroke="#3d5a2e" stroke-width="${9 + (i % 3) * 3}" fill="none" stroke-linecap="round"/>`;
    }
    return `<svg viewBox="0 0 400 320" aria-label="The Garden Heart">
      <defs><radialGradient id="${a}" cx=".5" cy=".42" r=".55">
        <stop offset="0" stop-color="#ffd9a8"/><stop offset=".55" stop-color="#e07856"/>
        <stop offset="1" stop-color="#8a2e3e"/></radialGradient></defs>
      <ellipse cx="200" cy="308" rx="150" ry="12" fill="rgba(0,0,0,.55)"/>
      ${roots}
      <path d="M96 306 Q110 210 168 178 M304 306 Q290 210 232 178" stroke="#2c5a3a" stroke-width="17" fill="none" stroke-linecap="round"/>
      ${petals}
      <circle cx="200" cy="118" r="74" fill="url(#${a})"/>
      <path d="M200 176 Q158 138 158 104 Q158 74 184 74 Q198 74 200 90 Q202 74 216 74 Q242 74 242 104 Q242 138 200 176Z" fill="#ff5a4e"/>
      <path d="M200 176 Q158 138 158 104 Q158 74 184 74 Q198 74 200 90 Q202 74 216 74 Q242 74 242 104 Q242 138 200 176Z" fill="none" stroke="#7a1420" stroke-width="4"/>
      <circle cx="178" cy="112" r="7" fill="#2a0606"/><circle cx="222" cy="112" r="7" fill="#2a0606"/>
      <path d="M164 96 l24 8 M236 96 l-24 8" stroke="#2a0606" stroke-width="6" stroke-linecap="round"/>
      ${[[96, 120], [304, 110], [120, 210], [286, 216], [200, 236]].map(([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="6" fill="#b6e35b"/><circle cx="${x}" cy="${y}" r="13" fill="rgba(182,227,91,.25)"/>`).join('')}
      <path d="M84 190 Q40 210 30 258 M316 190 Q360 210 370 258" stroke="#35704a" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M30 258 l-8 26 M40 260 l2 26 M370 258 l8 26 M360 260 l-2 26" stroke="#d9b86c" stroke-width="7" stroke-linecap="round"/>
    </svg>`;
  }
  const enemyArt = { thornling, spore_wraith: sporeWraith, root_stalker: rootStalker,
    grafted_sentinel: graftedSentinel, garden_heart: gardenHeart };

  /* ---------- planted growth stages ---------- */
  function plant(stage, hue) {
    const c1 = hue || '#75f2b5';
    if (stage === 0) return `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="30" ry="8" fill="rgba(0,0,0,.4)"/>
      <path d="M50 88 Q42 62 50 44 Q58 62 50 88Z" fill="#8a5f30"/>
      <path d="M50 52 Q34 40 26 46 Q36 60 50 56 M50 52 Q66 40 74 46 Q64 60 50 56" fill="${c1}"/>
      <circle cx="50" cy="42" r="6" fill="#ffe9a8"/></svg>`;
    if (stage === 1) return `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="92" rx="32" ry="8" fill="rgba(0,0,0,.4)"/>
      <path d="M50 92 Q46 58 50 34" stroke="#35704a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M50 66 Q24 58 14 40 Q38 38 50 58 M50 56 Q76 48 86 30 Q62 28 50 48" fill="${c1}"/>
      <path d="M50 40 Q38 22 50 8 Q62 22 50 40Z" fill="#b6e35b"/><circle cx="50" cy="26" r="6" fill="#ffe9a8"/></svg>`;
    let petals = '';
    for (let i = 0; i < 6; i++)
      petals += `<path d="M50 38 Q59 16 50 2 Q41 16 50 38" transform="rotate(${i * 60} 50 38)" fill="${c1}"/>`;
    return `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="34" ry="8" fill="rgba(0,0,0,.4)"/>
      <path d="M50 94 Q45 66 50 44" stroke="#35704a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M50 76 Q22 70 12 50 Q38 48 50 68 M50 70 Q78 64 88 44 Q62 42 50 62" fill="#4d8a3a"/>
      <circle cx="50" cy="38" r="30" fill="rgba(255,233,168,.22)"/>${petals}
      <circle cx="50" cy="38" r="10" fill="#ffe9a8"/><circle cx="50" cy="38" r="5" fill="#eaa65c"/></svg>`;
  }

  /* ---------- card art motifs ---------- */
  const MOTIFS = {
    strike: c => `<path d="M128 8 L92 78 L104 88 L142 26Z" fill="${c}"/><path d="M142 26 L128 8 L116 34Z" fill="#eafff2"/><path d="M84 84 L116 108" stroke="#d9b86c" stroke-width="11" stroke-linecap="round"/><path d="M96 100 L76 122" stroke="#5a4026" stroke-width="10" stroke-linecap="round"/><path d="M36 104 Q66 76 92 84 M164 104 Q134 76 112 86" stroke="#4d8a3a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    shield: c => `<path d="M100 12 Q146 30 148 44 Q146 96 100 116 Q54 96 52 44 Q54 30 100 12Z" fill="${c}"/><path d="M100 26 Q132 40 133 48 Q131 86 100 102 Q69 86 67 48 Q68 40 100 26Z" fill="rgba(0,0,0,.28)"/><path d="M100 40 Q84 66 100 92 Q116 66 100 40Z" fill="#eafff2"/>`,
    seed: c => `<path d="M100 104 Q92 70 100 48" stroke="#35704a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M100 66 Q64 58 48 30 Q84 30 100 56 M100 56 Q136 48 152 20 Q116 20 100 46" fill="${c}"/><ellipse cx="100" cy="106" rx="42" ry="10" fill="#4a3018"/><circle cx="100" cy="42" r="8" fill="#ffe9a8"/>`,
    snare: c => `<path d="M36 108 Q60 40 100 66 Q140 40 164 108 M52 108 Q76 58 100 80 Q124 58 148 108" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M64 62 l-14 -16 M136 62 l14 -16 M100 74 v-24" stroke="#d9b86c" stroke-width="7" stroke-linecap="round"/>`,
    pulse: c => `<circle cx="100" cy="62" r="20" fill="${c}"/><circle cx="100" cy="62" r="36" fill="none" stroke="${c}" stroke-width="6" opacity=".65"/><circle cx="100" cy="62" r="52" fill="none" stroke="${c}" stroke-width="5" opacity=".35"/><path d="M100 42 Q86 62 100 82 Q114 62 100 42Z" fill="#eafff2"/>`,
    moon: c => `<path d="M126 16 Q76 34 76 66 Q76 102 126 112 Q88 124 58 96 Q30 68 48 36 Q68 6 126 16Z" fill="${c}"/><circle cx="140" cy="40" r="7" fill="#ffe9a8"/><circle cx="158" cy="76" r="5" fill="#ffe9a8"/><path d="M118 96 Q104 74 118 56 Q132 74 118 96Z" fill="#ffabd6"/>`,
    orchid: c => `<path d="M100 112 Q96 76 100 56" stroke="#35704a" stroke-width="8" fill="none"/><path d="M100 58 Q64 30 44 48 Q66 78 100 66 M100 58 Q136 30 156 48 Q134 78 100 66 M100 54 Q84 18 100 6 Q116 18 100 54Z" fill="${c}"/><circle cx="100" cy="58" r="11" fill="#ffe9a8"/><circle cx="72" cy="98" r="6" fill="#b6e35b"/><circle cx="128" cy="98" r="6" fill="#b6e35b"/>`,
    sun: c => `${[0,45,90,135,180,225,270,315].map(a=>`<path d="M100 62 L${100+58*Math.cos(a*Math.PI/180)} ${62+58*Math.sin(a*Math.PI/180)}" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`).join('')}<circle cx="100" cy="62" r="30" fill="#ffe9a8"/><circle cx="100" cy="62" r="19" fill="${c}"/>`,
    spore: c => `<path d="M44 62 Q100 2 156 62 Q124 48 100 52 Q76 48 44 62Z" fill="${c}"/><path d="M88 62 h24 l6 44 h-36Z" fill="#e8dcc0"/>${[[52,92],[76,106],[124,106],[148,92],[100,116]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#b6e35b"/>`).join('')}`,
    flask: c => `<path d="M86 14 h28 M94 14 v34 L64 102 Q62 114 76 114 h48 Q138 114 136 102 L106 48 V14" fill="rgba(190,240,220,.30)" stroke="#c9ffe2" stroke-width="6"/><path d="M78 84 h44 l14 22 q2 8 -10 8 H74 q-12 0 -10 -8Z" fill="${c}"/><circle cx="92" cy="96" r="6" fill="#eafff2"/><circle cx="112" cy="90" r="4.5" fill="#eafff2"/>`,
    harvest: c => `<path d="M52 66 Q100 40 148 66 L138 112 Q100 124 62 112Z" fill="#8a5f30"/><path d="M52 66 Q100 40 148 66" stroke="#d9b86c" stroke-width="9" fill="none"/><circle cx="78" cy="58" r="15" fill="${c}"/><circle cx="106" cy="48" r="17" fill="#ffabd6"/><circle cx="128" cy="60" r="13" fill="#ffe9a8"/><path d="M106 32 q4 -16 18 -20 q0 16 -18 20" fill="#4d8a3a"/>`,
    petals: c => `${[[64,44,-24],[100,30,0],[136,44,24],[76,84,-40],[124,84,40]].map(([x,y,r])=>`<path d="M${x} ${y+30} Q${x+17} ${y} ${x} ${y-26} Q${x-17} ${y} ${x} ${y+30}" transform="rotate(${r} ${x} ${y})" fill="${c}"/>`).join('')}<circle cx="100" cy="66" r="10" fill="#ffe9a8"/>`,
    drain: c => `<path d="M100 108 Q56 72 56 44 Q56 18 82 18 Q98 18 100 34 Q102 18 118 18 Q144 18 144 44 Q144 72 100 108Z" fill="${c}"/><path d="M100 92 Q78 66 100 40 Q122 66 100 92Z" fill="rgba(255,255,255,.4)"/>`,
    vine: c => `<path d="M30 112 Q60 30 100 62 Q140 94 170 18 M30 30 Q70 100 110 74 Q146 52 172 104" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M62 52 q-20 -16 -34 -8 q10 18 34 8 M138 84 q20 14 34 4 q-12 -16 -34 -4" fill="#4d8a3a"/>`,
    armor: c => `<path d="M100 10 L148 30 V66 Q148 102 100 118 Q52 102 52 66 V30Z" fill="${c}"/><path d="M100 24 L134 38 V64 Q134 92 100 104 Q66 92 66 64 V38Z" fill="rgba(0,0,0,.3)"/><path d="M66 52 Q100 38 134 52 M68 78 Q100 64 132 78" stroke="#eafff2" stroke-width="6" fill="none"/>`,
    pollen: c => `${[[62,40,13],[100,26,16],[138,42,12],[76,78,15],[124,80,14],[100,104,11]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".9"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.35}" fill="#fff6d8"/>`).join('')}`,
  };
  function cardArt(motif, color, bg) {
    const a = nid();
    return `<svg viewBox="0 0 200 126" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><radialGradient id="${a}" cx=".5" cy=".42" r=".85">
        <stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/>
      </radialGradient></defs>
      <rect width="200" height="126" fill="url(#${a})"/>
      <path d="M0 126 Q40 84 74 104 Q110 78 146 100 Q178 82 200 104 V126Z" fill="rgba(8,20,14,.55)"/>
      <circle cx="168" cy="24" r="15" fill="rgba(255,233,168,.22)"/>
      ${(MOTIFS[motif] || MOTIFS.seed)(color)}
    </svg>`;
  }

  function relicIcon(id) {
    return { amber_dew: '💧', ancient_root: '🪵', glass_thorn: '🗡️',
      moonstone_seed: '🌙', spore_crown: '🍄', verdant_core: '💚' }[id] || '✦';
  }
  return { backdrop, botanist, enemyArt, plant, cardArt, relicIcon };
})();
