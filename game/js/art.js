/* ROOTBOUND art: every illustration is original inline SVG drawn by code.
   Visual language: premium dark botanical fantasy. Layered glass greenhouse,
   teal fog, glowing amber flowers, blue-violet mushrooms, ornate dark cards.
   Shading is built from gradients, rim light, texture marks and glow halos. */
'use strict';
const Art = (() => {
  let uid = 0;
  const nid = () => 'g' + (++uid);
  const R = (a, b) => a + ((Math.sin(a * 127.1 + b * 311.7) * 43758.5453) % 1 + 1) % 1 * (b - a);

  /* ---------- shared bits ---------- */
  function sparkles(n, w, h, col) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = R(i * 3 + 1, w), y = R(i * 7 + 2, h), r = 1 + (i % 3);
      s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" fill="${col}" opacity="${.35 + (i % 4) * .15}"/>`;
    }
    return s;
  }
  function fern(x, y, s, col, flip) {
    let fronds = '';
    for (let f = -2; f <= 2; f++) {
      const bend = f * 34, top = -118 + Math.abs(f) * 22;
      fronds += `<path d="M0 0 Q${bend * .4} ${top * .55} ${bend} ${top}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      for (let j = 1; j <= 6; j++) {
        const t = j / 7, px = bend * t * t, py = top * t, len = 30 * (1 - t * .55);
        fronds += `<path d="M${px.toFixed(0)} ${py.toFixed(0)} q${-len} ${-len * .35} ${-len * 1.5} ${len * .15} M${px.toFixed(0)} ${py.toFixed(0)} q${len} ${-len * .35} ${len * 1.5} ${len * .15}" stroke="${col}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".9"/>`;
      }
    }
    return `<g transform="translate(${x} ${y}) scale(${(flip ? -s : s)} ${s})">${fronds}</g>`;
  }
  function mushroom(x, y, s, cap, glow) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="2" rx="40" ry="7" fill="rgba(0,0,0,.45)"/>
      <circle cx="0" cy="-52" r="52" fill="${glow}" opacity=".16"/>
      <path d="M-9 0 Q-13 -38 -6 -58 L6 -58 Q13 -38 9 0 Q0 5 -9 0Z" fill="#cfe8dc"/>
      <path d="M-9 0 Q-13 -38 -6 -58 L0 -58 L0 3 Q-5 4 -9 0Z" fill="#8fb8a8"/>
      <path d="M-46 -52 Q-40 -96 0 -100 Q40 -96 46 -52 Q24 -40 0 -46 Q-24 -40 -46 -52Z" fill="${cap}"/>
      <path d="M-46 -52 Q-40 -96 0 -100 Q-16 -74 -18 -48 Q-34 -44 -46 -52Z" fill="rgba(255,255,255,.28)"/>
      <path d="M-30 -48 Q0 -38 30 -48" stroke="rgba(10,20,30,.45)" stroke-width="4" fill="none"/>
      <circle cx="-20" cy="-74" r="5.5" fill="rgba(255,255,255,.85)"/><circle cx="14" cy="-84" r="4.5" fill="rgba(255,255,255,.8)"/>
      <circle cx="26" cy="-62" r="3.4" fill="rgba(255,255,255,.75)"/><circle cx="-4" cy="-64" r="3" fill="rgba(255,255,255,.7)"/>
    </g>`;
  }
  function glowFlower(x, y, s, petal, core) {
    if (stage === 3) {
      let big = '';
      for (let i = 0; i < 9; i++)
        big += `<path d="M50 42 Q64 8 50 -10 Q36 8 50 42" transform="rotate(${i * 40} 50 42)" fill="${c1}" stroke="rgba(20,40,26,.5)" stroke-width="1.6"/>
          <path d="M50 38 L50 -4" transform="rotate(${i * 40} 50 42)" stroke="rgba(255,248,226,.75)" stroke-width="2"/>`;
      return `<svg viewBox="0 0 100 100">${soil}
        <path d="M50 96 Q40 66 50 48 M50 84 Q14 78 4 52 M50 80 Q86 74 96 48" stroke="#2c5a3a" stroke-width="8" fill="none" stroke-linecap="round"/>
        <path d="M18 66 q-12 -4 -18 6 q12 6 18 -6 M82 62 q12 -4 18 6 q-12 6 -18 -6" fill="#4d8a3a"/>
        <circle cx="50" cy="42" r="44" fill="rgba(255,171,214,.26)"/>${big}
        <circle cx="50" cy="42" r="13" fill="#ffe9a8"/><circle cx="50" cy="42" r="6.5" fill="#eaa65c"/>
        ${sparkles(9, 100, 76, '#ffabd6')}</svg>`;
    }
    let petals = '';
    for (let i = 0; i < 7; i++) {
      petals += `<path d="M0 0 Q13 -40 0 -72 Q-13 -40 0 0" transform="rotate(${i * 51.4})" fill="${petal}" opacity=".92"/>
        <path d="M0 -8 L0 -62" transform="rotate(${i * 51.4})" stroke="rgba(255,240,210,.75)" stroke-width="2.4"/>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <circle r="64" fill="rgba(255,170,90,.15)"/><circle r="40" fill="rgba(255,190,110,.20)"/>
      ${petals}<circle r="13" fill="${core}"/><circle r="6.5" fill="#fff6d8"/>
      ${sparkles(7, 90, 90, '#ffd9a8').replace(/cx="(\d+)"/g, (m, v) => `cx="${v - 45}"`).replace(/cy="(\d+)"/g, (m, v) => `cy="${v - 45}"`)}
    </g>`;
  }
  function lantern(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -120 Q6 -60 0 -26" stroke="#1c3328" stroke-width="5" fill="none"/>
      <circle r="46" fill="rgba(255,196,110,.20)"/>
      <path d="M-17 -24 Q0 -36 17 -24 L13 22 Q0 32 -13 22Z" fill="rgba(255,214,140,.30)" stroke="#d9b86c" stroke-width="3.4"/>
      <path d="M-17 -24 Q0 -14 17 -24 M-14 4 Q0 12 14 4" stroke="#d9b86c" stroke-width="2.6" fill="none"/>
      <circle cy="0" r="10" fill="#ffe9a8"/><circle cy="0" r="5" fill="#fff8e2"/>
      <path d="M0 28 q-4 16 3 26" stroke="#35704a" stroke-width="4" fill="none"/>
      <path d="M3 54 q14 -4 20 6 q-13 6 -20 -6" fill="#4d8a3a"/>
    </g>`;
  }
  function fairy(x, y, s, flip) {
    return `<g transform="translate(${x} ${y}) scale(${(flip ? -s : s)} ${s})" opacity=".92">
      <circle r="30" fill="rgba(190,240,255,.14)"/>
      <path d="M2 -6 Q-34 -34 -44 -14 Q-30 4 -2 2Z" fill="rgba(200,240,255,.5)" stroke="rgba(230,250,255,.8)" stroke-width="1.6"/>
      <path d="M4 2 Q-26 12 -34 30 Q-14 30 4 12Z" fill="rgba(255,210,240,.45)" stroke="rgba(255,235,250,.75)" stroke-width="1.6"/>
      <path d="M6 -14 Q14 -6 12 6 Q16 22 8 36 Q2 22 0 8 Q-2 -6 6 -14Z" fill="#ffe9d6"/>
      <circle cx="7" cy="-20" r="7.5" fill="#ffe9d6"/>
      <path d="M0 -24 Q7 -32 15 -24 Q10 -18 2 -19Z" fill="#eaa65c"/>
      <path d="M12 2 Q26 8 34 2" stroke="#ffe9d6" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="36" cy="1" r="4" fill="#ffe9a8"/><circle cx="36" cy="1" r="9" fill="rgba(255,233,168,.35)"/>
    </g>`;
  }


  function crystalSpire(x, y, s, col) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="4" rx="34" ry="7" fill="rgba(0,0,0,.5)"/>
      <circle cx="0" cy="-70" r="52" fill="${col}" opacity=".16"/>
      <path d="M0 -150 L17 -52 L9 0 L-9 0 L-17 -52Z" fill="${col}" opacity=".88"/>
      <path d="M0 -150 L17 -52 L0 -66 L-17 -52Z" fill="rgba(255,255,255,.55)"/>
      <path d="M0 -66 L9 0 L-9 0Z" fill="rgba(0,0,0,.22)"/>
      <path d="M-17 -52 L-42 -18 L-30 0 L-9 0Z M17 -52 L42 -18 L30 0 L9 0Z" fill="${col}" opacity=".6"/>
      <path d="M0 -138 L0 -74" stroke="rgba(255,255,255,.8)" stroke-width="3.4" stroke-linecap="round"/>
    </g>`;
  }
  function amberBowl(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <circle cx="0" cy="-16" r="40" fill="rgba(255,196,110,.22)"/>
      <path d="M-34 -22 Q0 -6 34 -22 L26 2 Q0 12 -26 2Z" fill="#3a2a18"/>
      <path d="M-34 -22 Q0 -6 34 -22" stroke="#d9b86c" stroke-width="4" fill="none"/>
      <ellipse cx="0" cy="-20" rx="27" ry="7" fill="#ffe9a8"/>
      <ellipse cx="0" cy="-21" rx="16" ry="4.4" fill="#fff8e2"/>
      <path d="M-8 8 L-14 34 M8 8 L14 34" stroke="#2c1e10" stroke-width="6" stroke-linecap="round"/>
    </g>`;
  }
  function foregroundFrame() {
    let leaves = '';
    const leaf = (x, y, s, r, col) =>
      `<path d="M0 0 Q44 -30 96 -14 Q58 30 0 18Z" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${col}"/>`;
    leaves += leaf(-30, 66, 1.7, 24, 'rgba(5,18,12,.92)') + leaf(-46, 150, 1.35, 52, 'rgba(7,24,16,.9)');
    leaves += leaf(1310, 60, -1.7, -24, 'rgba(5,18,12,.92)') + leaf(1326, 150, -1.35, -52, 'rgba(7,24,16,.9)');
    leaves += leaf(-36, 648, 1.9, -18, 'rgba(4,14,10,.94)') + leaf(1316, 648, -1.9, 18, 'rgba(4,14,10,.94)');
    leaves += leaf(120, 724, 1.5, -34, 'rgba(6,20,14,.9)') + leaf(1160, 724, -1.5, 34, 'rgba(6,20,14,.9)');
    return leaves;
  }

  /* ---------- greenhouse backdrop: far glass, mid roots, near flora ---------- */
  function backdrop() {
    const a = nid(), b = nid(), c = nid(), d = nid();
    let far = '', mid = '', vines = '', roots = '';
    for (let i = 0; i < 6; i++) {
      const x = -60 + i * 240;
      far += `<path d="M${x} 720 L${x} 250 Q${x + 118} 30 ${x + 236} 250 L${x + 236} 720" fill="rgba(160,225,210,.05)" stroke="rgba(150,220,200,.17)" stroke-width="9"/>
        <path d="M${x + 118} 720 L${x + 118} 92 M${x} 400 L${x + 236} 400" stroke="rgba(150,220,200,.10)" stroke-width="5"/>
        <path d="M${x + 30} 640 L${x + 150} 300 L${x + 186} 300 L${x + 74} 640Z" fill="rgba(210,245,235,.045)"/>`;
    }
    for (let i = 0; i < 5; i++) {
      const x = 60 + i * 300;
      mid += `<path d="M${x} 720 L${x} 300 Q${x + 128} 96 ${x + 256} 300 L${x + 256} 720" fill="none" stroke="rgba(16,38,30,.85)" stroke-width="15"/>
        <path d="M${x} 720 L${x} 300 Q${x + 128} 96 ${x + 256} 300 L${x + 256} 720" fill="none" stroke="rgba(117,242,181,.13)" stroke-width="4"/>`;
    }
    for (let i = 0; i < 8; i++) {
      const x = 26 + i * 168, sway = (i % 3) * 34 - 34;
      vines += `<path d="M${x} -14 Q${x + sway} 160 ${x - sway} 320 Q${x + sway} 470 ${x - 8} 600" fill="none" stroke="rgba(18,46,32,.95)" stroke-width="${8 + (i % 3) * 3.5}" stroke-linecap="round"/>
        <path d="M${x - 3} -14 Q${x + sway - 3} 160 ${x - sway - 3} 320" fill="none" stroke="rgba(117,242,181,.16)" stroke-width="2.6"/>`;
      for (let j = 0; j < 6; j++) {
        const y = 52 + j * 92, dir = (i + j) % 2 ? 1 : -1, s = 1 - j * .07;
        vines += `<path d="M${x} ${y} q${40 * dir * s} ${-18 * s} ${62 * dir * s} ${6 * s} q${-34 * dir * s} ${22 * s} ${-62 * dir * s} ${-6 * s}" fill="rgba(34,86,56,.92)"/>
          <path d="M${x} ${y} q${34 * dir * s} ${-8 * s} ${58 * dir * s} ${6 * s}" stroke="rgba(182,227,91,.4)" stroke-width="2" fill="none"/>`;
      }
    }
    roots = `<path d="M-30 720 Q60 520 30 330 Q16 210 84 96" stroke="#241408" stroke-width="46" fill="none" stroke-linecap="round"/>
      <path d="M-30 720 Q60 520 30 330 Q16 210 84 96" stroke="#4a3018" stroke-width="30" fill="none" stroke-linecap="round"/>
      <path d="M-18 700 Q66 520 40 340" stroke="rgba(234,166,92,.35)" stroke-width="5" fill="none"/>
      <path d="M1310 720 Q1224 500 1256 310 Q1270 190 1196 84" stroke="#241408" stroke-width="46" fill="none" stroke-linecap="round"/>
      <path d="M1310 720 Q1224 500 1256 310 Q1270 190 1196 84" stroke="#4a3018" stroke-width="30" fill="none" stroke-linecap="round"/>
      <path d="M1298 700 Q1220 500 1246 330" stroke="rgba(234,166,92,.35)" stroke-width="5" fill="none"/>
      <path d="M84 96 Q330 -30 640 26 Q950 -30 1196 84" stroke="#3a2410" stroke-width="24" fill="none" stroke-linecap="round"/>
      <path d="M84 96 Q330 -30 640 26 Q950 -30 1196 84" stroke="rgba(117,242,181,.18)" stroke-width="4" fill="none"/>`;
    return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#10251f"/><stop offset=".38" stop-color="#1e4a42"/>
          <stop offset=".72" stop-color="#14301f"/><stop offset="1" stop-color="#050f0a"/>
        </linearGradient>
        <radialGradient id="${b}" cx=".5" cy=".36" r=".66">
          <stop offset="0" stop-color="rgba(205,248,228,.40)"/><stop offset=".55" stop-color="rgba(120,205,185,.13)"/>
          <stop offset="1" stop-color="rgba(0,0,0,0)"/>
        </radialGradient>
        <linearGradient id="${c}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(2,8,6,.78)"/>
        </linearGradient>
        <radialGradient id="${d}" cx=".5" cy=".46" r=".78">
          <stop offset=".62" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(0,0,0,.52)"/>
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#${a})"/>
      ${far}
      <ellipse cx="640" cy="318" rx="640" ry="370" fill="url(#${b})"/>
      <path d="M452 720 Q596 548 640 452 Q692 548 846 720Z" fill="rgba(205,238,218,.11)"/>
      <path d="M540 720 Q622 600 640 540 Q664 600 742 720Z" fill="rgba(230,250,238,.10)"/>
      ${mid}${vines}
      ${lantern(206, 150, .95)}${lantern(1076, 138, 1.05)}${lantern(640, 104, .72)}
      ${glowFlower(292, 208, 1.18, 'rgba(255,158,102,.94)', '#ffcf87')}
      ${glowFlower(996, 182, 1.34, 'rgba(255,150,120,.94)', '#ffd9a8')}
      ${glowFlower(492, 318, .56, 'rgba(255,171,214,.9)', '#ffe9a8')}
      ${glowFlower(812, 330, .62, 'rgba(255,158,102,.9)', '#ffcf87')}
      ${fairy(150, 392, .92, false)}${fairy(1136, 372, .98, true)}
      ${fern(120, 728, 1.25, 'rgba(24,72,48,.96)', false)}${fern(1166, 728, 1.3, 'rgba(24,72,48,.96)', true)}
      ${fern(356, 730, .82, 'rgba(30,88,58,.92)', false)}${fern(928, 730, .8, 'rgba(30,88,58,.92)', true)}
      ${mushroom(104, 720, 1.3, '#2e7fd9', '#5ab0ff')}${mushroom(186, 726, .82, '#7a4fd0', '#b07aff')}
      ${mushroom(1182, 718, 1.42, '#3a5fd9', '#6f9aff')}${mushroom(1088, 726, .88, '#9a4fd0', '#c98aff')}
      ${mushroom(338, 728, .6, '#2e9fd9', '#5ad0ff')}${mushroom(946, 728, .58, '#8456a5', '#c98aff')}
      ${crystalSpire(238, 452, .92, '#7ad0ff')}${crystalSpire(1052, 446, 1.02, '#b07aff')}
      ${crystalSpire(420, 486, .58, '#ffe9a8')}${crystalSpire(872, 490, .62, '#7af2c9')}
      ${amberBowl(318, 512, .9)}${amberBowl(972, 516, .95)}
      <g opacity=".55">
        <path d="M470 -20 L640 470 L560 470 L360 -20Z" fill="rgba(255,233,168,.10)"/>
        <path d="M700 -20 L900 470 L820 470 L610 -20Z" fill="rgba(190,255,225,.08)"/>
        <path d="M250 -20 L400 470 L340 470 L160 -20Z" fill="rgba(255,210,160,.06)"/>
        <circle cx="640" cy="120" r="150" fill="rgba(255,240,200,.10)"/>
        <circle cx="640" cy="120" r="86" fill="rgba(255,248,226,.13)"/>
      </g>
      ${[150, 330, 520, 760, 950, 1130].map((x, i) =>
        `<path d="M${x} -8 q${i % 2 ? 18 : -18} 90 0 168 q${i % 2 ? -14 : 14} 60 0 118" stroke="rgba(28,74,48,.85)" stroke-width="${7 + (i % 3) * 3}" fill="none" stroke-linecap="round"/>
         <path d="M${x} 60 q30 -8 44 10 q-26 12 -44 -10 M${x} 150 q-30 -8 -44 10 q26 12 44 -10" fill="rgba(52,110,70,.9)"/>`).join('')}
      ${roots}
      ${glowFlower(86, 560, .9, 'rgba(255,150,120,.95)', '#ffd9a8')}
      ${glowFlower(1206, 548, .98, 'rgba(255,171,214,.95)', '#ffe9a8')}
      ${fern(210, 736, 1.5, 'rgba(16,54,36,.97)', false)}${fern(1078, 736, 1.55, 'rgba(16,54,36,.97)', true)}
      <ellipse cx="640" cy="306" rx="560" ry="52" fill="rgba(8,24,18,.66)"/>
      <ellipse cx="640" cy="298" rx="520" ry="42" fill="rgba(64,140,110,.30)"/>
      <path d="M150 300 Q640 262 1130 300" stroke="rgba(182,227,91,.5)" stroke-width="3.4" fill="none"/>
      <path d="M250 318 Q640 286 1030 318 M380 332 Q640 308 900 332" stroke="rgba(117,242,181,.28)" stroke-width="2.6" fill="none"/>
      ${[300, 460, 640, 820, 980].map(x => `<path d="M${x} 272 L${x - 26} 336" stroke="rgba(10,30,22,.5)" stroke-width="4"/>`).join('')}
      <ellipse cx="330" cy="560" rx="430" ry="86" fill="rgba(190,235,220,.07)"/>
      <ellipse cx="960" cy="486" rx="460" ry="78" fill="rgba(190,235,220,.06)"/>
      ${sparkles(46, 1280, 620, '#ffe9a8')}
      ${sparkles(30, 1280, 560, '#a8f7c9')}
      <rect width="1280" height="720" fill="url(#${c})"/>
      ${foregroundFrame()}
      <rect width="1280" height="720" fill="url(#${d})"/>
    </svg>`;
  }

  /* ---------- the botanist: hooded keeper of the last seed ---------- */
  function botanist() {
    const a = nid(), b = nid(), c = nid();
    return `<svg viewBox="0 0 220 290" aria-label="The last botanist">
      <defs>
        <linearGradient id="${a}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5da244"/><stop offset=".55" stop-color="#35704a"/><stop offset="1" stop-color="#1e4630"/>
        </linearGradient>
        <linearGradient id="${b}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f2d3ac"/><stop offset="1" stop-color="#c98f5e"/>
        </linearGradient>
        <radialGradient id="${c}" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fff8e2"/><stop offset=".45" stop-color="#ffe9a8"/><stop offset="1" stop-color="rgba(255,205,110,0)"/>
        </radialGradient>
      </defs>
      <ellipse cx="104" cy="278" rx="72" ry="11" fill="rgba(0,0,0,.55)"/>
      <circle cx="186" cy="52" r="44" fill="url(#${c})" opacity=".8"/>
      <path d="M104 26 Q152 40 160 104 L176 268 Q104 286 34 268 L48 104 Q56 40 104 26Z" fill="url(#${a})"/>
      <path d="M104 26 Q152 40 160 104 L164 168 Q104 146 44 168 L48 104 Q56 40 104 26Z" fill="rgba(117,242,181,.13)"/>
      <path d="M62 150 Q58 214 66 264 M146 150 Q152 214 144 264 M104 158 L104 272" stroke="rgba(4,16,10,.55)" stroke-width="5" fill="none"/>
      <path d="M48 104 Q56 40 104 26" stroke="rgba(182,227,91,.65)" stroke-width="4" fill="none"/>
      <path d="M34 268 Q104 286 176 268 L172 252 Q104 268 38 252Z" fill="#d9b86c" opacity=".85"/>
      <path d="M70 84 Q104 42 138 84 Q132 130 104 136 Q76 130 70 84Z" fill="url(#${b})"/>
      <path d="M70 84 Q76 130 104 136 Q92 112 90 84 Q88 60 96 48 Q76 58 70 84Z" fill="rgba(120,70,35,.28)"/>
      <path d="M64 92 Q60 30 104 18 Q148 30 144 92 Q130 52 104 50 Q78 52 64 92Z" fill="#173c28"/>
      <path d="M64 92 Q78 52 104 50 Q130 52 144 92 L136 100 Q124 62 104 60 Q84 62 72 100Z" fill="#d9b86c"/>
      <path d="M72 100 Q84 62 104 60 Q88 76 84 104Z" fill="rgba(0,0,0,.35)"/>
      <path d="M78 58 Q104 44 130 58 Q118 50 104 50 Q90 50 78 58Z" fill="#4a2c18"/>
      <path d="M80 96 q9 -6 18 -1 M112 95 q9 -5 17 1" stroke="#3a2410" stroke-width="3.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="89" cy="104" rx="4.6" ry="5.6" fill="#1d1206"/><ellipse cx="120" cy="104" rx="4.6" ry="5.6" fill="#1d1206"/>
      <circle cx="90.6" cy="102" r="1.7" fill="#ffe9a8"/><circle cx="121.6" cy="102" r="1.7" fill="#ffe9a8"/>
      <path d="M104 106 q-3 10 2 14" stroke="#a87444" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M93 128 Q104 134 115 127" stroke="#7a4a2a" stroke-width="3.6" fill="none" stroke-linecap="round"/>
      <circle cx="80" cy="118" r="6" fill="rgba(230,130,110,.35)"/><circle cx="128" cy="118" r="6" fill="rgba(230,130,110,.3)"/>
      <path d="M66 138 Q104 156 142 138 L148 164 Q104 184 60 164Z" fill="#a04a7a"/>
      <path d="M66 138 Q104 156 142 138 L144 150 Q104 168 64 150Z" fill="#c25a8a"/>
      <path d="M132 158 q14 26 6 52 l-16 -6 q6 -24 2 -42Z" fill="#8a3a66"/>
      <path d="M72 164 Q104 180 136 164 L142 206 Q104 220 66 206Z" fill="#5a4026"/>
      <path d="M66 170 L142 232" stroke="#2e1c0c" stroke-width="11"/>
      <path d="M66 170 L142 232" stroke="#d9b86c" stroke-width="2.4" stroke-dasharray="7 6"/>
      <rect x="60" y="202" width="92" height="17" rx="7" fill="#3a2410"/>
      <rect x="96" y="204" width="20" height="13" rx="3" fill="none" stroke="#d9b86c" stroke-width="3.4"/>
      <rect x="70" y="219" width="25" height="33" rx="7" fill="#8a5f30"/>
      <rect x="70" y="219" width="25" height="11" rx="5" fill="#5a4026"/>
      <circle cx="82" cy="241" r="6.5" fill="#b6e35b"/><circle cx="82" cy="241" r="12" fill="rgba(182,227,91,.28)"/>
      <rect x="118" y="219" width="25" height="33" rx="7" fill="#75502a"/>
      <rect x="118" y="219" width="25" height="11" rx="5" fill="#4a3018"/>
      <circle cx="130" cy="241" r="6.5" fill="#eaa65c"/><circle cx="130" cy="241" r="12" fill="rgba(234,166,92,.3)"/>
      <path d="M152 128 Q184 158 182 216" stroke="#2c5a3e" stroke-width="21" fill="none" stroke-linecap="round"/>
      <path d="M152 128 Q184 158 182 216" stroke="rgba(182,227,91,.35)" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="182" cy="220" r="11" fill="url(#${b})"/>
      <path d="M186 66 L194 272" stroke="#4a3018" stroke-width="10" stroke-linecap="round"/>
      <path d="M183 66 L191 272" stroke="#8a5f30" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M186 66 Q162 34 184 8 Q202 38 186 66Z" fill="#4d8a3a"/>
      <path d="M186 66 Q214 44 218 16 Q194 24 186 66Z" fill="#75f2b5"/>
      <path d="M186 66 Q172 40 150 38 Q166 62 186 66Z" fill="#b6e35b"/>
      <circle cx="186" cy="60" r="12" fill="#ffe9a8"/><circle cx="186" cy="60" r="5.5" fill="#fff8e2"/>
      <path d="M56 132 Q32 168 40 222" stroke="#2c5a3e" stroke-width="20" fill="none" stroke-linecap="round"/>
      <circle cx="41" cy="226" r="10.5" fill="url(#${b})"/>
      <path d="M41 226 q-6 26 12 36 q16 -14 7 -38Z" fill="#d9b86c"/>
      <path d="M41 226 q8 16 12 36" stroke="#8a6a30" stroke-width="3" fill="none"/>
      <circle cx="53" cy="248" r="5" fill="#75f2b5"/>
      <path d="M52 140 Q30 118 22 92 Q52 96 64 124Z" fill="#35704a"/>
      <path d="M52 140 Q38 120 30 100" stroke="#b6e35b" stroke-width="3" fill="none"/>
      <path d="M156 140 Q178 118 186 92 Q156 96 144 124Z" fill="#2c5a3e"/>
      <path d="M156 140 Q170 120 178 100" stroke="#75f2b5" stroke-width="3" fill="none"/>
      <path d="M78 176 Q72 224 80 262 M130 176 Q138 224 130 262" stroke="rgba(182,227,91,.30)" stroke-width="3.4" fill="none"/>
      <path d="M84 66 Q80 92 86 112 M124 66 Q128 92 122 112" stroke="#6b4423" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M104 18 Q104 6 116 -2" stroke="#4d8a3a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M116 -2 q18 -8 28 4 q-16 10 -28 -4" fill="#75f2b5"/>
      <circle cx="104" cy="146" r="8" fill="#ffe9a8"/><circle cx="104" cy="146" r="15" fill="rgba(255,233,168,.3)"/>
      <path d="M104 138 l0 16 M96 146 l16 0" stroke="#8a6a30" stroke-width="2.6"/>
    </svg>`;
  }

  /* ---------- enemies ---------- */
  function thornling() {
    const a = nid();
    let thorns = '';
    for (let i = 0; i < 12; i++) {
      const ang = i * 30 * Math.PI / 180, ang2 = (i * 30 + 15) * Math.PI / 180;
      thorns += `<path d="M110 106 L${(110 + 92 * Math.cos(ang)).toFixed(0)} ${(106 + 92 * Math.sin(ang)).toFixed(0)} L${(110 + 40 * Math.cos(ang2)).toFixed(0)} ${(106 + 40 * Math.sin(ang2)).toFixed(0)}Z" fill="${i % 2 ? '#3d7a2e' : '#558f38'}" stroke="#24491c" stroke-width="2"/>`;
    }
    return `<svg viewBox="0 0 220 244" aria-label="Thornling">
      <defs><radialGradient id="${a}" cx=".42" cy=".36" r=".78">
        <stop offset="0" stop-color="#9ad86a"/><stop offset=".6" stop-color="#5da244"/><stop offset="1" stop-color="#2c5a24"/>
      </radialGradient></defs>
      <ellipse cx="110" cy="232" rx="72" ry="11" fill="rgba(0,0,0,.55)"/>
      <circle cx="110" cy="106" r="96" fill="rgba(140,220,90,.10)"/>
      <path d="M54 230 Q46 164 28 130 M166 230 Q174 162 192 128" stroke="#24491c" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="M54 230 Q46 164 28 130" stroke="#4d8a3a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M110 230 Q102 178 110 142" stroke="#2c5a3a" stroke-width="19" fill="none" stroke-linecap="round"/>
      ${thorns}
      <circle cx="110" cy="106" r="58" fill="url(#${a})"/>
      <path d="M64 82 Q110 52 156 82 Q148 134 110 146 Q72 134 64 82Z" fill="rgba(255,255,220,.16)"/>
      ${[[78, 74], [140, 70], [66, 118], [152, 120], [110, 58]].map(([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="5" fill="rgba(36,73,28,.55)"/>`).join('')}
      <path d="M70 92 l34 10 M150 92 l-34 10" stroke="#1d3a14" stroke-width="7" stroke-linecap="round"/>
      <circle cx="88" cy="106" r="10" fill="#140c04"/><circle cx="132" cy="106" r="10" fill="#140c04"/>
      <circle cx="88" cy="106" r="4.4" fill="#ffd94d"/><circle cx="132" cy="106" r="4.4" fill="#ffd94d"/>
      <circle cx="89.6" cy="104.4" r="1.6" fill="#fff6d8"/><circle cx="133.6" cy="104.4" r="1.6" fill="#fff6d8"/>
      <path d="M74 138 Q110 120 146 138 L136 160 L121 142 L107 162 L92 142 L82 158Z" fill="#f6efdc"/>
      <path d="M74 138 Q110 120 146 138" stroke="#7a1420" stroke-width="5" fill="none"/>
      <path d="M42 154 Q12 172 6 208 M178 154 Q208 172 214 208" stroke="#2c5a3a" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="M6 208 l-7 24 M15 210 l3 24 M214 208 l7 24 M205 210 l-3 24" stroke="#e8dcc0" stroke-width="7" stroke-linecap="round"/>
    </svg>`;
  }
  function sporeWraith() {
    const a = nid();
    return `<svg viewBox="0 0 220 244" aria-label="Spore Wraith">
      <defs><linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="rgba(205,165,245,.95)"/><stop offset=".55" stop-color="rgba(132,86,165,.9)"/>
        <stop offset="1" stop-color="rgba(70,40,110,.55)"/>
      </linearGradient></defs>
      <ellipse cx="110" cy="234" rx="62" ry="10" fill="rgba(0,0,0,.5)"/>
      <circle cx="110" cy="122" r="98" fill="rgba(160,110,230,.13)"/>
      <path d="M110 36 Q168 62 166 136 Q164 200 140 232 L124 198 L106 234 L90 198 L70 230 Q54 184 56 130 Q56 60 110 36Z" fill="url(#${a})"/>
      <path d="M110 36 Q168 62 166 136 Q132 106 110 110 Q86 106 56 130 Q56 60 110 36Z" fill="rgba(235,215,255,.34)"/>
      <path d="M76 120 Q70 176 82 216 M144 120 Q150 176 138 216" stroke="rgba(50,24,84,.5)" stroke-width="6" fill="none"/>
      <path d="M30 82 Q110 2 190 82 Q150 62 110 66 Q70 62 30 82Z" fill="#4a2c78"/>
      <path d="M30 82 Q110 2 190 82 Q152 48 110 50 Q68 48 30 82Z" fill="#7a4fb0"/>
      <path d="M52 66 Q110 22 168 66" stroke="rgba(235,215,255,.55)" stroke-width="4" fill="none"/>
      <circle cx="74" cy="46" r="8" fill="#e2baff"/><circle cx="132" cy="32" r="6.4" fill="#e2baff"/>
      <circle cx="156" cy="58" r="5.2" fill="#e2baff"/><circle cx="100" cy="40" r="4.4" fill="#e2baff"/>
      <ellipse cx="87" cy="106" rx="10" ry="16" fill="#10051c"/><ellipse cx="133" cy="106" rx="10" ry="16" fill="#10051c"/>
      <circle cx="87" cy="102" r="4" fill="#b6e35b"/><circle cx="133" cy="102" r="4" fill="#b6e35b"/>
      <circle cx="87" cy="102" r="8.5" fill="rgba(182,227,91,.28)"/><circle cx="133" cy="102" r="8.5" fill="rgba(182,227,91,.28)"/>
      <ellipse cx="110" cy="146" rx="14" ry="21" fill="#10051c"/>
      <path d="M98 132 q12 -7 24 0" stroke="rgba(16,5,28,.8)" stroke-width="5" fill="none"/>
      <path d="M58 152 Q20 170 12 212 M162 152 Q200 170 208 212" stroke="rgba(150,105,195,.95)" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M12 212 l-5 20 M20 214 l3 20 M208 212 l5 20 M200 214 l-3 20" stroke="#d8a7ff" stroke-width="6" stroke-linecap="round"/>
      ${[[34, 200, 6], [62, 222, 5], [158, 220, 5.6], [188, 198, 6], [110, 228, 5], [44, 160, 4], [178, 158, 4.4]].map(([x, y, r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#b6e35b"/><circle cx="${x}" cy="${y}" r="${r * 2.1}" fill="rgba(182,227,91,.22)"/>`).join('')}
    </svg>`;
  }
  function rootStalker() {
    const a = nid();
    return `<svg viewBox="0 0 240 244" aria-label="Root Stalker">
      <defs><radialGradient id="${a}" cx=".42" cy=".34" r=".8">
        <stop offset="0" stop-color="#9a7444"/><stop offset=".6" stop-color="#5a4026"/><stop offset="1" stop-color="#2e1c0c"/>
      </radialGradient></defs>
      <ellipse cx="120" cy="234" rx="86" ry="11" fill="rgba(0,0,0,.55)"/>
      <circle cx="120" cy="126" r="100" fill="rgba(234,166,92,.09)"/>
      ${[[-92, 58], [-72, 98], [92, 58], [72, 98]].map(([dx, dy]) =>
        `<path d="M120 142 Q${120 + dx} ${142 + dy * .4} ${120 + dx * 1.28} 232" stroke="#33200e" stroke-width="16" fill="none" stroke-linecap="round"/>
         <path d="M120 142 Q${120 + dx} ${142 + dy * .4} ${120 + dx * 1.28} 232" stroke="#6b4a2a" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M120 60 Q180 76 186 134 Q180 188 120 196 Q60 188 54 134 Q60 76 120 60Z" fill="url(#${a})"/>
      <path d="M120 60 Q180 76 186 134 Q142 104 120 108 Q96 104 54 134 Q60 76 120 60Z" fill="rgba(255,225,180,.18)"/>
      <path d="M76 96 Q92 150 84 184 M164 96 Q148 150 156 184 M120 110 L120 192" stroke="rgba(30,18,8,.55)" stroke-width="5" fill="none"/>
      <path d="M86 82 Q70 40 40 24 M154 82 Q170 40 200 24 M120 64 Q116 26 96 8 M120 64 Q128 28 148 12" stroke="#3a2410" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M40 24 q-20 -6 -30 8 q17 10 30 -8 M200 24 q20 -6 30 8 q-17 10 -30 -8 M96 8 q-16 -12 -30 -4 q12 14 30 4 M148 12 q16 -12 30 -4 q-12 14 -30 4" fill="#4d8a3a"/>
      <path d="M72 116 l38 12 M168 116 l-38 12" stroke="#1d1006" stroke-width="8" stroke-linecap="round"/>
      <circle cx="94" cy="132" r="11" fill="#ff5a4e"/><circle cx="146" cy="132" r="11" fill="#ff5a4e"/>
      <circle cx="94" cy="132" r="19" fill="rgba(255,90,78,.3)"/><circle cx="146" cy="132" r="19" fill="rgba(255,90,78,.3)"/>
      <circle cx="94" cy="132" r="4.6" fill="#1d0606"/><circle cx="146" cy="132" r="4.6" fill="#1d0606"/>
      <path d="M82 166 Q120 150 158 166 L147 188 L130 170 L113 190 L96 170Z" fill="#efe3c4"/>
      <path d="M66 110 Q120 92 174 110" stroke="#35704a" stroke-width="8" fill="none"/>
      <circle cx="120" cy="98" r="9" fill="#75f2b5"/><circle cx="120" cy="98" r="18" fill="rgba(117,242,181,.3)"/>
      <circle cx="120" cy="98" r="4" fill="#eafff2"/>
    </svg>`;
  }
  function graftedSentinel() {
    const a = nid(), b = nid();
    return `<svg viewBox="0 0 240 264" aria-label="The Grafted Sentinel">
      <defs>
        <linearGradient id="${a}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#7d9184"/><stop offset=".55" stop-color="#46584e"/><stop offset="1" stop-color="#1c2a22"/>
        </linearGradient>
        <radialGradient id="${b}" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fff0d0"/><stop offset=".5" stop-color="#eaa65c"/><stop offset="1" stop-color="rgba(234,166,92,0)"/>
        </radialGradient>
      </defs>
      <ellipse cx="120" cy="254" rx="82" ry="11" fill="rgba(0,0,0,.6)"/>
      <circle cx="120" cy="160" r="52" fill="url(#${b})" opacity=".75"/>
      <path d="M74 254 L86 148 L154 148 L166 254Z" fill="#2c1e10"/>
      <path d="M86 148 L154 148 L150 196 L90 196Z" fill="#3a2a18"/>
      <path d="M56 164 Q46 80 120 62 Q194 80 184 164 Q152 192 120 192 Q88 192 56 164Z" fill="url(#${a})"/>
      <path d="M56 164 Q46 80 120 62 Q194 80 184 164 L170 174 Q180 94 120 78 Q60 94 70 174Z" fill="rgba(220,255,235,.20)"/>
      <path d="M70 130 Q120 112 170 130 M74 162 Q120 146 166 162" stroke="rgba(10,20,16,.55)" stroke-width="5" fill="none"/>
      <path d="M90 92 h60 v48 q-30 18 -60 0Z" fill="#16241c"/>
      <path d="M90 92 h60 v10 h-60Z" fill="#d9b86c"/>
      <rect x="98" y="112" width="44" height="9" rx="4.5" fill="#75f2b5"/>
      <rect x="98" y="112" width="44" height="9" rx="4.5" fill="none" stroke="rgba(117,242,181,.5)" stroke-width="6" opacity=".5"/>
      <path d="M120 62 Q102 24 68 12 M120 62 Q120 20 102 2 M120 62 Q142 26 174 14" stroke="#3a2410" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M68 12 q-24 -10 -36 6 q19 14 36 -6 M174 14 q24 -10 36 6 q-19 14 -36 -6 M102 2 q-18 -8 -30 2 q14 12 30 -2" fill="#35704a"/>
      <path d="M54 130 Q12 154 8 214 M186 130 Q228 154 232 214" stroke="#3d5046" stroke-width="27" fill="none" stroke-linecap="round"/>
      <path d="M54 130 Q12 154 8 214" stroke="rgba(220,255,235,.22)" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="10" cy="222" r="19" fill="#55685c"/><circle cx="230" cy="222" r="19" fill="#55685c"/>
      <path d="M-2 232 l-4 18 M10 236 l0 18 M22 232 l4 18 M218 232 l-4 18 M230 236 l0 18 M242 232 l4 18" stroke="#d9b86c" stroke-width="6" stroke-linecap="round"/>
      <path d="M94 190 q26 16 52 0 l-7 38 q-19 11 -38 0Z" fill="#d9b86c"/>
      <path d="M94 190 q26 16 52 0 l-3 16 q-23 13 -46 0Z" fill="#b8934a"/>
      <circle cx="120" cy="162" r="15" fill="#eaa65c"/><circle cx="120" cy="162" r="7" fill="#ffe9a8"/>
      <path d="M80 216 q40 -16 80 0" stroke="#35704a" stroke-width="9" fill="none"/>
      <path d="M84 216 q10 -14 24 -16 M156 216 q-10 -14 -24 -16" stroke="#4d8a3a" stroke-width="6" fill="none"/>
    </svg>`;
  }
  function gardenHeart() {
    const a = nid(), b = nid();
    let petals = '', roots = '', veins = '';
    for (let i = 0; i < 10; i++) {
      petals += `<path d="M200 122 Q228 38 200 -6 Q172 38 200 122" transform="rotate(${i * 36} 200 122)"
        fill="${i % 2 ? '#8a3464' : '#c25a8a'}" stroke="#4a1730" stroke-width="3"/>
        <path d="M200 112 L200 8" transform="rotate(${i * 36} 200 122)" stroke="rgba(255,200,225,.5)" stroke-width="2.6"/>`;
    }
    for (let i = 0; i < 8; i++) {
      const x = 44 + i * 45;
      roots += `<path d="M200 216 Q${x + 34} 264 ${x} 312" stroke="#2c4a22" stroke-width="${10 + (i % 3) * 3.5}" fill="none" stroke-linecap="round"/>
        <path d="M200 216 Q${x + 34} 264 ${x} 312" stroke="rgba(182,227,91,.3)" stroke-width="3" fill="none"/>`;
    }
    veins = `<path d="M200 190 Q186 150 196 118 M200 190 Q222 156 214 122 M176 168 Q168 140 178 116 M226 166 Q234 140 224 114"
      stroke="rgba(122,20,32,.75)" stroke-width="4.4" fill="none"/>`;
    return `<svg viewBox="0 0 400 326" aria-label="The Garden Heart">
      <defs>
        <radialGradient id="${a}" cx=".5" cy=".4" r=".58">
          <stop offset="0" stop-color="#ffd9a8"/><stop offset=".5" stop-color="#e07856"/><stop offset="1" stop-color="#6e1e30"/>
        </radialGradient>
        <radialGradient id="${b}" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="rgba(255,120,110,.5)"/><stop offset="1" stop-color="rgba(255,120,110,0)"/>
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="314" rx="158" ry="13" fill="rgba(0,0,0,.6)"/>
      <circle cx="200" cy="132" r="168" fill="url(#${b})"/>
      ${roots}
      <path d="M92 312 Q106 212 166 180 M308 312 Q294 212 234 180" stroke="#24491c" stroke-width="19" fill="none" stroke-linecap="round"/>
      <path d="M92 312 Q106 212 166 180" stroke="rgba(182,227,91,.35)" stroke-width="5" fill="none"/>
      ${petals}
      <circle cx="200" cy="122" r="78" fill="url(#${a})"/>
      <circle cx="200" cy="122" r="78" fill="none" stroke="#5b2340" stroke-width="5"/>
      <path d="M200 196 Q150 152 150 112 Q150 76 181 76 Q197 76 200 94 Q203 76 219 76 Q250 76 250 112 Q250 152 200 196Z" fill="#ff5a4e"/>
      <path d="M200 196 Q150 152 150 112 Q150 76 181 76 Q197 76 200 94 Q203 76 219 76 Q250 76 250 112 Q250 152 200 196Z" fill="none" stroke="#7a1420" stroke-width="5"/>
      <path d="M168 96 Q160 128 178 154" stroke="rgba(255,220,200,.65)" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${veins}
      <path d="M158 104 l30 10 M242 104 l-30 10" stroke="#2a0606" stroke-width="8" stroke-linecap="round"/>
      <circle cx="176" cy="122" r="8.5" fill="#2a0606"/><circle cx="224" cy="122" r="8.5" fill="#2a0606"/>
      <circle cx="176" cy="122" r="3.6" fill="#ffd94d"/><circle cx="224" cy="122" r="3.6" fill="#ffd94d"/>
      <path d="M178 168 Q200 156 222 168 L214 182 L204 170 L194 184 L186 170Z" fill="#f6efdc"/>
      ${[[88, 118, 7], [312, 106, 7.6], [112, 216, 6], [292, 222, 6.4], [200, 246, 6], [140, 60, 5], [266, 54, 5.4]].map(([x, y, r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#b6e35b"/><circle cx="${x}" cy="${y}" r="${r * 2.3}" fill="rgba(182,227,91,.24)"/>`).join('')}
      <path d="M80 196 Q32 218 22 268 M320 196 Q368 218 378 268" stroke="#2c5a3a" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="M22 268 l-9 30 M34 270 l1 30 M378 268 l9 30 M366 270 l-1 30" stroke="#e8dcc0" stroke-width="8" stroke-linecap="round"/>
    </svg>`;
  }

  function lanternLeech() {
    const a = nid();
    return `<svg viewBox="0 0 220 244" aria-label="Lantern Leech">
      <defs><radialGradient id="${a}" cx=".5" cy=".38" r=".7">
        <stop offset="0" stop-color="#ffe9a8"/><stop offset=".55" stop-color="#c98a3a"/><stop offset="1" stop-color="#5a3a14"/>
      </radialGradient></defs>
      <ellipse cx="110" cy="234" rx="64" ry="10" fill="rgba(0,0,0,.55)"/>
      <circle cx="110" cy="118" r="102" fill="rgba(255,196,110,.16)"/>
      <path d="M110 30 Q166 66 160 138 Q154 204 110 226 Q66 204 60 138 Q54 66 110 30Z" fill="url(#${a})"/>
      <path d="M110 30 Q166 66 160 138 Q128 104 110 108 Q92 104 60 138 Q54 66 110 30Z" fill="rgba(255,246,216,.42)"/>
      <path d="M74 96 Q110 82 146 96 M70 138 Q110 124 150 138 M80 178 Q110 166 140 178" stroke="rgba(90,58,20,.55)" stroke-width="6" fill="none"/>
      <path d="M110 30 q-6 -22 10 -34 M110 30 q-18 -14 -34 -8" stroke="#3a2410" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="124" cy="-2" r="7" fill="#ffe9a8"/><circle cx="72" cy="20" r="6" fill="#ffe9a8"/>
      <circle cx="88" cy="112" r="10" fill="#2a1806"/><circle cx="132" cy="112" r="10" fill="#2a1806"/>
      <circle cx="88" cy="112" r="4.4" fill="#75f2b5"/><circle cx="132" cy="112" r="4.4" fill="#75f2b5"/>
      <ellipse cx="110" cy="158" rx="22" ry="15" fill="#4a2408"/>
      <path d="M92 150 l9 13 l8 -11 l8 11 l9 -13" stroke="#f6efdc" stroke-width="6" fill="none"/>
      <circle cx="110" cy="196" r="13" fill="#fff0d0"/><circle cx="110" cy="196" r="24" fill="rgba(255,233,168,.4)"/>
      <path d="M62 160 Q24 182 18 222 M158 160 Q196 182 202 222" stroke="#8a5f30" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M18 222 l-5 18 M28 224 l3 18 M202 222 l5 18 M192 224 l-3 18" stroke="#e8dcc0" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  }
  function pitcherMaw() {
    const a = nid();
    return `<svg viewBox="0 0 220 244" aria-label="Pitcher Maw">
      <defs><linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7ac74f"/><stop offset=".6" stop-color="#3d7a2e"/><stop offset="1" stop-color="#1d3a14"/>
      </linearGradient></defs>
      <ellipse cx="110" cy="234" rx="72" ry="11" fill="rgba(0,0,0,.55)"/>
      <circle cx="110" cy="128" r="98" fill="rgba(140,220,90,.10)"/>
      <path d="M58 234 Q44 140 66 84 L154 84 Q176 140 162 234Z" fill="url(#${a})"/>
      <path d="M58 234 Q44 140 66 84 L96 84 Q84 160 92 234Z" fill="rgba(255,255,220,.18)"/>
      <path d="M84 120 Q90 180 86 228 M136 120 Q130 180 134 228" stroke="rgba(29,58,20,.55)" stroke-width="6" fill="none"/>
      <ellipse cx="110" cy="84" rx="52" ry="20" fill="#2c5a24"/>
      <ellipse cx="110" cy="80" rx="44" ry="15" fill="#b6e35b"/>
      <ellipse cx="110" cy="78" rx="32" ry="10" fill="#e8ffb0"/>
      <path d="M62 84 Q44 30 96 8 Q150 26 158 84 Q110 60 62 84Z" fill="#558f38"/>
      <path d="M62 84 Q44 30 96 8 Q120 44 110 68 Q84 60 62 84Z" fill="rgba(255,255,220,.24)"/>
      <path d="M70 78 l10 20 l10 -16 l10 18 l10 -18 l10 16 l10 -20" stroke="#f6efdc" stroke-width="7" fill="none"/>
      <circle cx="86" cy="150" r="9" fill="#140c04"/><circle cx="134" cy="150" r="9" fill="#140c04"/>
      <circle cx="86" cy="150" r="4" fill="#ffd94d"/><circle cx="134" cy="150" r="4" fill="#ffd94d"/>
      <path d="M70 136 l28 8 M150 136 l-28 8" stroke="#1d3a14" stroke-width="7" stroke-linecap="round"/>
      ${[[52,206,6],[168,206,6],[110,222,5]].map(([x,y,r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#b6e35b"/><circle cx="${x}" cy="${y}" r="${r*2.1}" fill="rgba(182,227,91,.24)"/>`).join('')}
      <path d="M56 176 Q20 196 14 230 M164 176 Q200 196 206 230" stroke="#2c5a3a" stroke-width="15" fill="none" stroke-linecap="round"/>
    </svg>`;
  }
  function briarHound() {
    const a = nid();
    let bristles = '';
    for (let i = 0; i < 9; i++) {
      const x = 52 + i * 15;
      bristles += `<path d="M${x} 96 L${x - 12} ${38 + (i % 3) * 12} L${x + 16} 88Z" fill="${i % 2 ? '#3d7a2e' : '#558f38'}" stroke="#24491c" stroke-width="2"/>`;
    }
    return `<svg viewBox="0 0 240 244" aria-label="Briar Hound">
      <defs><radialGradient id="${a}" cx=".42" cy=".36" r=".8">
        <stop offset="0" stop-color="#8ab86a"/><stop offset=".6" stop-color="#4d7a38"/><stop offset="1" stop-color="#24491c"/>
      </radialGradient></defs>
      <ellipse cx="120" cy="234" rx="88" ry="11" fill="rgba(0,0,0,.55)"/>
      <circle cx="120" cy="130" r="100" fill="rgba(140,220,90,.09)"/>
      <path d="M44 232 L62 150 M196 232 L178 150 M84 232 L92 168 M156 232 L148 168" stroke="#24491c" stroke-width="17" stroke-linecap="round"/>
      <path d="M36 150 Q36 88 120 82 Q204 88 204 150 Q204 196 120 200 Q36 196 36 150Z" fill="url(#${a})"/>
      ${bristles}
      <path d="M36 150 Q36 88 120 82 Q204 88 204 150 Q160 118 120 122 Q80 118 36 150Z" fill="rgba(255,255,220,.16)"/>
      <path d="M64 108 Q40 78 14 84 Q34 118 62 126 M176 108 Q200 78 226 84 Q206 118 178 126" fill="#35704a"/>
      <circle cx="92" cy="140" r="10" fill="#140c04"/><circle cx="148" cy="140" r="10" fill="#140c04"/>
      <circle cx="92" cy="140" r="4.4" fill="#ff5a4e"/><circle cx="148" cy="140" r="4.4" fill="#ff5a4e"/>
      <ellipse cx="120" cy="172" rx="17" ry="12" fill="#1d3a14"/>
      <path d="M84 188 Q120 176 156 188 L146 206 L132 190 L118 208 L104 190 L94 204Z" fill="#f6efdc"/>
      <path d="M204 150 Q234 128 230 92" stroke="#2c5a3a" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M230 92 l14 -22 M230 92 l-16 -18" stroke="#e8dcc0" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  }
  function cinderFern() {
    const a = nid();
    let fronds = '';
    for (let f = -3; f <= 3; f++) {
      const bend = f * 30, top = 26 + Math.abs(f) * 20;
      fronds += `<path d="M110 210 Q${110 + bend * .5} ${top + 70} ${110 + bend} ${top}" stroke="${f % 2 ? '#8a3a1e' : '#c25a2e'}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
      for (let j = 1; j <= 5; j++) {
        const t = j / 6, px = 110 + bend * t * t, py = 210 - (210 - top) * t, len = 26 * (1 - t * .5);
        fronds += `<path d="M${px.toFixed(0)} ${py.toFixed(0)} q${-len} ${-len * .4} ${-len * 1.4} ${len * .1} M${px.toFixed(0)} ${py.toFixed(0)} q${len} ${-len * .4} ${len * 1.4} ${len * .1}" stroke="#e07856" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      }
    }
    return `<svg viewBox="0 0 220 244" aria-label="Cinder Fern">
      <defs><radialGradient id="${a}" cx=".5" cy=".6" r=".6">
        <stop offset="0" stop-color="#ffb3a7"/><stop offset=".55" stop-color="#c25a2e"/><stop offset="1" stop-color="#4a1c0c"/>
      </radialGradient></defs>
      <ellipse cx="110" cy="234" rx="70" ry="11" fill="rgba(0,0,0,.55)"/>
      <circle cx="110" cy="140" r="100" fill="rgba(255,140,90,.13)"/>
      ${fronds}
      <path d="M66 234 Q70 168 110 160 Q150 168 154 234Z" fill="url(#${a})"/>
      <circle cx="92" cy="196" r="8.5" fill="#2a0e04"/><circle cx="128" cy="196" r="8.5" fill="#2a0e04"/>
      <circle cx="92" cy="196" r="3.8" fill="#ffd94d"/><circle cx="128" cy="196" r="3.8" fill="#ffd94d"/>
      <path d="M88 218 Q110 208 132 218 L124 230 L114 219 L104 231 L96 219Z" fill="#f6efdc"/>
      ${[[44,120,5],[176,110,5.4],[60,64,4.4],[164,56,4.8],[110,34,4]].map(([x,y,r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffb3a7"/><circle cx="${x}" cy="${y}" r="${r*2.2}" fill="rgba(255,150,110,.3)"/>`).join('')}
    </svg>`;
  }
  function hollowGardener() {
    const a = nid();
    return `<svg viewBox="0 0 220 264" aria-label="Hollow Gardener">
      <defs><linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4a5a44"/><stop offset=".6" stop-color="#2c3a2a"/><stop offset="1" stop-color="#101a10"/>
      </linearGradient></defs>
      <ellipse cx="110" cy="254" rx="66" ry="10" fill="rgba(0,0,0,.6)"/>
      <circle cx="110" cy="132" r="100" fill="rgba(160,200,150,.09)"/>
      <path d="M110 84 Q156 104 162 176 L172 252 L48 252 L58 176 Q64 104 110 84Z" fill="url(#${a})"/>
      <path d="M110 84 Q156 104 162 176 L146 180 Q140 116 110 100 Q80 116 74 180 L58 176 Q64 104 110 84Z" fill="rgba(230,255,225,.14)"/>
      <path d="M84 150 h52 l6 66 h-64Z" fill="#5a4026"/>
      <path d="M84 150 h52 l2 18 h-56Z" fill="#3a2a18"/>
      <circle cx="110" cy="186" r="9" fill="#75f2b5"/><circle cx="110" cy="186" r="18" fill="rgba(117,242,181,.3)"/>
      <circle cx="110" cy="58" r="34" fill="#c9b896"/>
      <path d="M110 58 m-34 0 a34 34 0 0 1 68 0Z" fill="#8a7a5c"/>
      <ellipse cx="110" cy="34" rx="62" ry="13" fill="#6b5a3a"/>
      <ellipse cx="110" cy="31" rx="62" ry="13" fill="#8a744a"/>
      <path d="M82 24 Q110 2 138 24" stroke="#4d8a3a" stroke-width="8" fill="none"/>
      <circle cx="96" cy="58" r="6.5" fill="#101a10"/><circle cx="124" cy="58" r="6.5" fill="#101a10"/>
      <circle cx="96" cy="58" r="2.8" fill="#b6e35b"/><circle cx="124" cy="58" r="2.8" fill="#b6e35b"/>
      <path d="M96 78 Q110 70 124 78" stroke="#3a2c18" stroke-width="5" fill="none"/>
      <path d="M62 128 Q24 158 20 210 M158 128 Q196 150 200 196" stroke="#2c3a2a" stroke-width="19" fill="none" stroke-linecap="round"/>
      <path d="M200 196 L214 140 M200 196 L178 148" stroke="#c9d6ce" stroke-width="8" stroke-linecap="round"/>
      <circle cx="200" cy="198" r="9" fill="#d9b86c"/>
      <path d="M20 210 l-6 22 M30 212 l3 22" stroke="#e8dcc0" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  }
  function prunedWarden() {
    const a = nid();
    return `<svg viewBox="0 0 240 264" aria-label="The Pruned Warden">
      <defs><linearGradient id="${a}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#5a7a4a"/><stop offset=".55" stop-color="#33502c"/><stop offset="1" stop-color="#14240f"/>
      </linearGradient></defs>
      <ellipse cx="120" cy="254" rx="84" ry="11" fill="rgba(0,0,0,.6)"/>
      <circle cx="120" cy="140" r="104" fill="rgba(140,220,90,.11)"/>
      <path d="M52 254 L64 150 L176 150 L188 254Z" fill="#241a0e"/>
      <path d="M40 168 Q34 74 120 58 Q206 74 200 168 Q164 198 120 198 Q76 198 40 168Z" fill="url(#${a})"/>
      <path d="M40 168 Q34 74 120 58 Q206 74 200 168 L184 178 Q192 88 120 74 Q48 88 56 178Z" fill="rgba(230,255,225,.18)"/>
      ${[78, 104, 130, 156].map(x => `<path d="M${x} 84 Q${x - 8} 130 ${x} 182" stroke="rgba(16,32,12,.55)" stroke-width="6" fill="none"/>`).join('')}
      <path d="M120 58 L96 6 L120 34 L144 6Z" fill="#d9b86c"/>
      <path d="M84 92 h72 v42 q-36 20 -72 0Z" fill="#101f0c"/>
      <rect x="94" y="106" width="52" height="10" rx="5" fill="#ffb3a7"/>
      <rect x="94" y="106" width="52" height="10" rx="5" fill="none" stroke="rgba(255,150,130,.5)" stroke-width="7" opacity=".5"/>
      <path d="M42 140 Q6 168 4 222 M198 140 Q234 162 236 208" stroke="#33502c" stroke-width="27" fill="none" stroke-linecap="round"/>
      <path d="M236 208 L252 128 M236 208 L208 140" stroke="#c9d6ce" stroke-width="9" stroke-linecap="round"/>
      <circle cx="236" cy="212" r="11" fill="#d9b86c"/>
      <circle cx="8" cy="230" r="18" fill="#46584e"/>
      <path d="M-4 240 l-4 16 M8 244 l0 16 M20 240 l4 16" stroke="#e8dcc0" stroke-width="6" stroke-linecap="round"/>
      <circle cx="120" cy="168" r="14" fill="#b6e35b"/><circle cx="120" cy="168" r="6.5" fill="#eaffd8"/>
      <path d="M76 222 q44 -18 88 0" stroke="#4d8a3a" stroke-width="9" fill="none"/>
    </svg>`;
  }
  /* Variant creatures: family silhouette x element colours x accessory. */
  function creatureArt(def) {
    const a = nid(), art = def.art || { shape: 'moth', colors: ['#b6e35b', '#4d7a38', '#1d3a14'], glow: '#b6e35b', accessory: 0 };
    const [light, mid, dark] = art.colors;
    const bodies = {
      moth: `<path d="M110 84 Q30 30 18 92 Q40 138 104 122 M110 84 Q190 30 202 92 Q180 138 116 122" fill="${mid}" stroke="${dark}" stroke-width="5"/>
        <ellipse cx="110" cy="128" rx="34" ry="66" fill="${light}"/><circle cx="96" cy="104" r="8" fill="#140c04"/><circle cx="124" cy="104" r="8" fill="#140c04"/>
        <path d="M96 66 Q76 34 52 30 M124 66 Q144 34 168 30" stroke="${dark}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <circle cx="50" cy="30" r="9" fill="${art.glow}"/><circle cx="170" cy="30" r="9" fill="${art.glow}"/>`,
      snail: `<path d="M34 210 Q30 150 92 140 L176 140 Q206 150 200 210Z" fill="${light}"/>
        <circle cx="104" cy="112" r="72" fill="${mid}" stroke="${dark}" stroke-width="6"/>
        <path d="M104 52 a60 60 0 1 1 -42 102 a42 42 0 1 0 30 -72 a26 26 0 1 1 -18 44" fill="none" stroke="${dark}" stroke-width="9"/>
        <path d="M176 140 Q190 96 206 84 M158 140 Q160 100 148 82" stroke="${dark}" stroke-width="8" fill="none" stroke-linecap="round"/>
        <circle cx="208" cy="80" r="10" fill="${art.glow}"/><circle cx="146" cy="78" r="10" fill="${art.glow}"/>`,
      frog: `<ellipse cx="110" cy="158" rx="82" ry="62" fill="${mid}"/>
        <ellipse cx="110" cy="182" rx="52" ry="36" fill="${light}"/>
        <circle cx="72" cy="96" r="24" fill="${mid}"/><circle cx="148" cy="96" r="24" fill="${mid}"/>
        <circle cx="72" cy="96" r="11" fill="#140c04"/><circle cx="148" cy="96" r="11" fill="#140c04"/>
        <circle cx="76" cy="92" r="4" fill="#fff"/><circle cx="152" cy="92" r="4" fill="#fff"/>
        <path d="M66 162 Q110 188 154 162" stroke="${dark}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M36 210 q-18 16 -34 8 M184 210 q18 16 34 8" stroke="${dark}" stroke-width="13" fill="none" stroke-linecap="round"/>`,
      bat: `<path d="M104 110 Q36 58 8 96 Q34 108 30 140 Q62 128 78 158 L104 138 M116 110 Q184 58 212 96 Q186 108 190 140 Q158 128 142 158 L116 138" fill="${mid}" stroke="${dark}" stroke-width="5"/>
        <ellipse cx="110" cy="142" rx="38" ry="54" fill="${light}"/>
        <path d="M84 104 L74 64 L102 88 M136 104 L146 64 L118 88" fill="${mid}" stroke="${dark}" stroke-width="4"/>
        <circle cx="96" cy="128" r="8" fill="#140c04"/><circle cx="124" cy="128" r="8" fill="#140c04"/>
        <path d="M96 158 l7 14 l7 -12 l7 12 l7 -14" stroke="#fff" stroke-width="6" fill="none"/>`,
      crab: `<ellipse cx="110" cy="150" rx="76" ry="54" fill="${mid}"/>
        <ellipse cx="110" cy="136" rx="56" ry="38" fill="${light}"/>
        <circle cx="44" cy="104" r="34" fill="${mid}" stroke="${dark}" stroke-width="5"/>
        <circle cx="176" cy="104" r="34" fill="${mid}" stroke="${dark}" stroke-width="5"/>
        <path d="M44 76 L30 48 M176 76 L190 48" stroke="${dark}" stroke-width="9" stroke-linecap="round"/>
        <path d="M92 118 v-34 M128 118 v-34" stroke="${dark}" stroke-width="8" stroke-linecap="round"/>
        <circle cx="92" cy="78" r="11" fill="${art.glow}"/><circle cx="128" cy="78" r="11" fill="${art.glow}"/>
        <path d="M48 196 l-30 26 M76 204 l-18 28 M172 196 l30 26 M144 204 l18 28" stroke="${dark}" stroke-width="11" stroke-linecap="round"/>`,
      serpent: `<path d="M40 218 Q110 178 180 210 Q196 150 128 138 Q60 126 84 76 Q98 44 140 40" fill="none" stroke="${mid}" stroke-width="42" stroke-linecap="round"/>
        <path d="M40 218 Q110 178 180 210 Q196 150 128 138" fill="none" stroke="${light}" stroke-width="14" stroke-linecap="round" opacity=".65"/>
        <ellipse cx="152" cy="44" rx="38" ry="28" fill="${light}"/>
        <circle cx="164" cy="38" r="8" fill="#140c04"/>
        <path d="M188 50 q26 2 34 -12 M222 38 l12 -10 M222 38 l14 4" stroke="#ff7a6b" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M120 24 l14 -20 l8 24 M96 34 l4 -24 l14 18" fill="${art.glow}"/>`,
      beetle: `<ellipse cx="110" cy="148" rx="72" ry="76" fill="${mid}"/>
        <path d="M110 76 V222 M52 112 Q110 132 168 112" stroke="${dark}" stroke-width="7" fill="none"/>
        <ellipse cx="82" cy="128" rx="26" ry="44" fill="${light}" opacity=".8"/>
        <circle cx="110" cy="66" r="30" fill="${dark}"/>
        <path d="M110 42 Q104 6 76 -8 M110 42 Q128 8 158 2" stroke="${dark}" stroke-width="10" fill="none" stroke-linecap="round"/>
        <circle cx="98" cy="62" r="7" fill="${art.glow}"/><circle cx="122" cy="62" r="7" fill="${art.glow}"/>
        <path d="M46 150 l-34 18 M50 192 l-30 30 M174 150 l34 18 M170 192 l30 30" stroke="${dark}" stroke-width="11" stroke-linecap="round"/>`,
      owl: `<ellipse cx="110" cy="140" rx="66" ry="82" fill="${mid}"/>
        <ellipse cx="110" cy="164" rx="42" ry="54" fill="${light}"/>
        <path d="M56 84 L44 34 L92 62 M164 84 L176 34 L128 62" fill="${mid}" stroke="${dark}" stroke-width="5"/>
        <circle cx="84" cy="104" r="22" fill="#fff6d8"/><circle cx="136" cy="104" r="22" fill="#fff6d8"/>
        <circle cx="84" cy="104" r="10" fill="#140c04"/><circle cx="136" cy="104" r="10" fill="#140c04"/>
        <path d="M98 128 L122 128 L110 146Z" fill="#eaa65c"/>
        <path d="M48 132 Q14 168 30 214 M172 132 Q206 168 190 214" stroke="${dark}" stroke-width="17" fill="none" stroke-linecap="round"/>`,
    };
    const accessory = [
      `<circle cx="110" cy="30" r="13" fill="${art.glow}"/><circle cx="110" cy="30" r="24" fill="${art.glow}" opacity=".3"/>`,
      `<path d="M78 34 L96 8 L110 30 L124 8 L142 34 L132 48 L88 48Z" fill="#d9b86c" stroke="#8a5f30" stroke-width="3"/>`,
      `${[70, 110, 150].map(x => `<circle cx="${x}" cy="26" r="10" fill="${art.glow}"/><path d="M${x} 36 v22" stroke="${dark}" stroke-width="5"/>`).join('')}`,
      `<path d="M62 44 Q110 8 158 44 L146 62 Q110 38 74 62Z" fill="#d9b86c"/><circle cx="110" cy="34" r="12" fill="${art.glow}"/>`,
      `<path d="M52 58 Q110 -18 168 58 Q138 30 110 34 Q82 30 52 58Z" fill="${dark}"/><circle cx="110" cy="18" r="15" fill="${art.glow}"/><circle cx="110" cy="18" r="30" fill="${art.glow}" opacity=".3"/>`,
    ][art.accessory || 0];
    return `<svg viewBox="0 0 220 244" aria-label="${def.name}">
      <defs><radialGradient id="${a}" cx=".5" cy=".38" r=".75">
        <stop offset="0" stop-color="${light}"/><stop offset=".6" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/>
      </radialGradient></defs>
      <ellipse cx="110" cy="234" rx="72" ry="11" fill="rgba(0,0,0,.55)"/>
      <circle cx="110" cy="128" r="100" fill="${art.glow}" opacity=".13"/>
      ${bodies[art.shape] || bodies.moth}${accessory}
      ${sparkles(7, 220, 220, art.glow)}
    </svg>`;
  }
  function petArt(id) {
    const bodies = {
      glow_moth: `<ellipse cx="30" cy="46" rx="27" ry="17" fill="#ffe9a8" transform="rotate(-32 30 46)"/>
        <ellipse cx="90" cy="46" rx="27" ry="17" fill="#ffe9a8" transform="rotate(32 90 46)"/>
        <ellipse cx="34" cy="76" rx="20" ry="13" fill="#eaa65c" transform="rotate(28 34 76)"/>
        <ellipse cx="86" cy="76" rx="20" ry="13" fill="#eaa65c" transform="rotate(-28 86 76)"/>
        <circle cx="28" cy="44" r="6" fill="#c98aff"/><circle cx="92" cy="44" r="6" fill="#c98aff"/>
        <ellipse cx="60" cy="66" rx="13" ry="30" fill="#8a5f30"/>
        <ellipse cx="60" cy="66" rx="7" ry="24" fill="#d9b86c"/>
        <circle cx="60" cy="38" r="14" fill="#5a4026"/>
        <circle cx="54" cy="36" r="3.4" fill="#fff8e2"/><circle cx="66" cy="36" r="3.4" fill="#fff8e2"/>
        <path d="M52 28 Q40 12 28 10 M68 28 Q80 12 92 10" stroke="#ffe9a8" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="27" cy="10" r="5" fill="#ffe9a8"/><circle cx="93" cy="10" r="5" fill="#ffe9a8"/>`,
      dew_sprite: `<ellipse cx="26" cy="52" rx="18" ry="10" fill="rgba(168,216,255,.75)" transform="rotate(-30 26 52)"/>
        <ellipse cx="94" cy="52" rx="18" ry="10" fill="rgba(168,216,255,.75)" transform="rotate(30 94 52)"/>
        <path d="M60 10 Q92 52 92 76 Q92 104 60 104 Q28 104 28 76 Q28 52 60 10Z" fill="#6fb7ff"/>
        <path d="M60 10 Q92 52 92 76 Q92 104 60 104 Q76 70 60 34Z" fill="rgba(255,255,255,.35)"/>
        <path d="M60 12 Q44 0 32 6 Q44 18 60 16 Q76 18 88 6 Q76 0 60 12Z" fill="#4d8a3a"/>
        <circle cx="48" cy="70" r="5" fill="#12304a"/><circle cx="72" cy="70" r="5" fill="#12304a"/>
        <circle cx="50" cy="68" r="1.8" fill="#fff"/><circle cx="74" cy="68" r="1.8" fill="#fff"/>
        <path d="M52 84 Q60 90 68 84" stroke="#12304a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <circle cx="38" cy="82" r="6" fill="rgba(255,171,214,.65)"/><circle cx="82" cy="82" r="6" fill="rgba(255,171,214,.65)"/>`,
      thorn_pup: `<path d="M30 44 L14 14 L46 30Z" fill="#35704a"/><path d="M90 44 L106 14 L74 30Z" fill="#35704a"/>
        <path d="M32 40 L24 24 L42 32Z" fill="#ffabd6"/><path d="M88 40 L96 24 L78 32Z" fill="#ffabd6"/>
        <ellipse cx="60" cy="66" rx="38" ry="34" fill="#8a5f30"/>
        <ellipse cx="60" cy="58" rx="34" ry="28" fill="#a87444"/>
        <path d="M34 40 Q60 22 86 40 Q72 34 60 44 Q48 34 34 40Z" fill="#4d8a3a"/>
        <path d="M60 44 L52 24 L64 34 L70 18 L76 38Z" fill="#b6e35b"/>
        <ellipse cx="60" cy="82" rx="19" ry="14" fill="#f2d3ac"/>
        <ellipse cx="60" cy="74" rx="8" ry="6" fill="#2e1c0c"/>
        <path d="M60 80 L60 88 M60 88 Q52 94 46 89 M60 88 Q68 94 74 89" stroke="#2e1c0c" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="42" cy="60" r="5.4" fill="#1d1206"/><circle cx="78" cy="60" r="5.4" fill="#1d1206"/>
        <circle cx="44" cy="58" r="1.9" fill="#ffe9a8"/><circle cx="80" cy="58" r="1.9" fill="#ffe9a8"/>
        <path d="M24 66 l-12 6 13 5 M96 66 l12 6 -13 5" stroke="#b6e35b" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      spore_bat: `<path d="M52 58 Q22 30 4 44 Q16 52 12 68 Q28 64 34 82 Q44 70 54 74Z" fill="#5b3a75"/>
        <path d="M68 58 Q98 30 116 44 Q104 52 108 68 Q92 64 86 82 Q76 70 66 74Z" fill="#5b3a75"/>
        <ellipse cx="60" cy="70" rx="24" ry="28" fill="#8456a5"/>
        <ellipse cx="60" cy="78" rx="14" ry="17" fill="#c98aff"/>
        <path d="M42 50 L36 24 L54 40Z" fill="#5b3a75"/><path d="M78 50 L84 24 L66 40Z" fill="#5b3a75"/>
        <path d="M44 44 L41 32 L50 40Z" fill="#ffabd6"/><path d="M76 44 L79 32 L70 40Z" fill="#ffabd6"/>
        <path d="M34 38 Q60 12 86 38 Q60 48 34 38Z" fill="#a04a7a"/>
        <circle cx="50" cy="30" r="4" fill="#ffe9a8"/><circle cx="68" cy="26" r="3.2" fill="#ffe9a8"/>
        <circle cx="50" cy="62" r="5" fill="#1d0f2e"/><circle cx="70" cy="62" r="5" fill="#1d0f2e"/>
        <circle cx="52" cy="60" r="1.8" fill="#fff"/><circle cx="72" cy="60" r="1.8" fill="#fff"/>
        <path d="M50 78 Q60 84 70 78 L64 88 L60 80 L56 88Z" fill="#fff8e2"/>`,
      root_mole: `<ellipse cx="60" cy="72" rx="40" ry="34" fill="#6b4423"/>
        <ellipse cx="60" cy="64" rx="34" ry="28" fill="#8a5f30"/>
        <path d="M60 38 Q52 20 38 16 Q50 34 60 38 Q70 34 82 16 Q68 20 60 38Z" fill="#4d8a3a"/>
        <ellipse cx="60" cy="80" rx="20" ry="15" fill="#c98f5e"/>
        <ellipse cx="60" cy="72" rx="9" ry="7" fill="#ff9db0"/>
        <path d="M60 79 L60 86 M60 86 Q52 92 46 87 M60 86 Q68 92 74 87" stroke="#3a2410" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="40" cy="58" r="4.6" fill="#1d1206"/><circle cx="80" cy="58" r="4.6" fill="#1d1206"/>
        <path d="M22 88 Q8 92 6 104 L20 100 L18 112 L32 100Z" fill="#f2d3ac"/>
        <path d="M98 88 Q112 92 114 104 L100 100 L102 112 L88 100Z" fill="#f2d3ac"/>
        <path d="M34 44 Q28 66 36 88 M86 44 Q92 66 84 88" stroke="rgba(46,28,12,.55)" stroke-width="4" fill="none"/>`,
      pollen_bee: `<ellipse cx="34" cy="38" rx="22" ry="12" fill="rgba(234,255,242,.85)" transform="rotate(-34 34 38)"/>
        <ellipse cx="86" cy="38" rx="22" ry="12" fill="rgba(234,255,242,.85)" transform="rotate(34 86 38)"/>
        <ellipse cx="60" cy="70" rx="30" ry="34" fill="#e8d44d"/>
        <path d="M32 62 Q60 74 88 62 L88 78 Q60 90 32 78Z" fill="#3a2410"/>
        <path d="M38 90 Q60 100 82 90 L76 102 Q60 108 44 102Z" fill="#3a2410"/>
        <path d="M60 104 L52 118 L68 118Z" fill="#3a2410"/>
        <circle cx="48" cy="52" r="5.4" fill="#241505"/><circle cx="72" cy="52" r="5.4" fill="#241505"/>
        <circle cx="50" cy="50" r="1.9" fill="#fff"/><circle cx="74" cy="50" r="1.9" fill="#fff"/>
        <path d="M52 64 Q60 70 68 64" stroke="#241505" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <circle cx="38" cy="62" r="6" fill="rgba(255,140,110,.55)"/><circle cx="82" cy="62" r="6" fill="rgba(255,140,110,.55)"/>
        <path d="M48 34 Q40 20 28 16 M72 34 Q80 20 92 16" stroke="#3a2410" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="27" cy="15" r="6" fill="#ffabd6"/><circle cx="93" cy="15" r="6" fill="#ffabd6"/>`,
    };
    const colors = { glow_moth: '#ffe9a8', dew_sprite: '#a8d8ff', thorn_pup: '#b6e35b',
      spore_bat: '#c98aff', root_mole: '#eaa65c', pollen_bee: '#e8d44d' };
    const color = colors[id] || colors.glow_moth;
    return `<svg viewBox="0 0 120 120" aria-label="${id}">
      <circle cx="60" cy="60" r="54" fill="${color}" opacity=".16"/>
      <circle cx="60" cy="60" r="46" fill="none" stroke="${color}" stroke-width="2.4" opacity=".55"/>
      ${bodies[id] || bodies.glow_moth}
      <circle cx="16" cy="24" r="3.6" fill="${color}"/><circle cx="106" cy="20" r="3" fill="${color}"/>
      <circle cx="108" cy="98" r="3.6" fill="${color}"/><circle cx="12" cy="96" r="2.8" fill="${color}"/>
    </svg>`;
  }
  const enemyArt = { thornling, spore_wraith: sporeWraith, root_stalker: rootStalker,
    lantern_leech: lanternLeech, pitcher_maw: pitcherMaw, briar_hound: briarHound,
    cinder_fern: cinderFern, hollow_gardener: hollowGardener,
    grafted_sentinel: graftedSentinel, pruned_warden: prunedWarden,
    garden_heart: gardenHeart };

  /* ---------- planted growth stages ---------- */
  function plant(stage, hue) {
    const c1 = hue || '#75f2b5';
    const soil = `<ellipse cx="50" cy="92" rx="36" ry="9" fill="rgba(0,0,0,.45)"/>
      <path d="M14 92 Q50 78 86 92 Q50 102 14 92Z" fill="#4a3018"/>
      <circle cx="34" cy="90" r="2.6" fill="#8a5f30"/><circle cx="62" cy="88" r="2.2" fill="#8a5f30"/>`;
    if (stage === 0) return `<svg viewBox="0 0 100 100">${soil}
      <circle cx="50" cy="52" r="26" fill="rgba(255,233,168,.16)"/>
      <path d="M50 90 Q40 62 50 42 Q60 62 50 90Z" fill="#8a5f30"/>
      <path d="M50 90 Q44 66 50 48" stroke="#d9b86c" stroke-width="3" fill="none"/>
      <path d="M50 54 Q30 40 20 48 Q32 66 50 58 M50 54 Q70 40 80 48 Q68 66 50 58" fill="${c1}"/>
      <path d="M50 56 Q36 48 24 50 M50 56 Q64 48 76 50" stroke="rgba(10,30,18,.5)" stroke-width="2.4" fill="none"/>
      <circle cx="50" cy="40" r="7" fill="#ffe9a8"/><circle cx="50" cy="40" r="13" fill="rgba(255,233,168,.3)"/></svg>`;
    if (stage === 1) return `<svg viewBox="0 0 100 100">${soil}
      <circle cx="50" cy="44" r="34" fill="rgba(182,227,91,.15)"/>
      <path d="M50 92 Q45 58 50 32" stroke="#2c5a3a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M50 92 Q47 60 50 36" stroke="#75f2b5" stroke-width="2.6" fill="none"/>
      <path d="M50 68 Q20 60 8 38 Q38 36 50 60 M50 58 Q80 50 92 28 Q62 26 50 50" fill="${c1}"/>
      <path d="M50 62 Q30 52 14 42 M50 54 Q70 44 86 34" stroke="rgba(10,30,18,.45)" stroke-width="2.6" fill="none"/>
      <path d="M50 42 Q36 22 50 6 Q64 22 50 42Z" fill="#b6e35b"/>
      <path d="M50 38 L50 12" stroke="rgba(60,90,20,.6)" stroke-width="2.4"/>
      <circle cx="50" cy="26" r="6.5" fill="#ffe9a8"/><circle cx="50" cy="26" r="12" fill="rgba(255,233,168,.3)"/></svg>`;
    let petals = '';
    for (let i = 0; i < 7; i++)
      petals += `<path d="M50 40 Q61 15 50 0 Q39 15 50 40" transform="rotate(${i * 51.4} 50 40)" fill="${c1}" stroke="rgba(20,40,26,.45)" stroke-width="1.4"/>
        <path d="M50 36 L50 6" transform="rotate(${i * 51.4} 50 40)" stroke="rgba(255,248,226,.7)" stroke-width="1.8"/>`;
    return `<svg viewBox="0 0 100 100">${soil}
      <path d="M50 94 Q44 68 50 46" stroke="#2c5a3a" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M50 78 Q18 72 6 50 Q38 48 50 70 M50 72 Q82 66 94 44 Q62 42 50 64" fill="#3d7a3a"/>
      <path d="M50 74 Q30 66 12 54 M50 68 Q70 60 88 48" stroke="rgba(182,227,91,.55)" stroke-width="2.6" fill="none"/>
      <circle cx="50" cy="40" r="38" fill="rgba(255,233,168,.22)"/>${petals}
      <circle cx="50" cy="40" r="11" fill="#ffe9a8"/><circle cx="50" cy="40" r="5.5" fill="#eaa65c"/>
      ${sparkles(6, 100, 70, '#ffe9a8')}</svg>`;
  }

  /* ---------- card art motifs: small scenes, not flat icons ---------- */
  const MOTIFS = {
    strike: c => `<path d="M140 4 L96 80 L110 92 L152 24Z" fill="${c}"/><path d="M152 24 L140 4 L126 36Z" fill="#eafff2"/>
      <path d="M140 4 L110 92" stroke="rgba(10,30,18,.5)" stroke-width="3"/>
      <path d="M88 88 L122 114" stroke="#d9b86c" stroke-width="12" stroke-linecap="round"/>
      <path d="M102 104 L80 128" stroke="#5a4026" stroke-width="11" stroke-linecap="round"/>
      <circle cx="76" cy="132" r="7" fill="#d9b86c"/>
      <path d="M24 112 Q58 78 92 88 M176 112 Q142 78 112 90" stroke="#4d8a3a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M40 96 q-16 -14 -28 -8 q10 16 28 8 M160 96 q16 -14 28 -8 q-10 16 -28 8" fill="#35704a"/>`,
    shield: c => `<path d="M100 8 Q150 28 152 44 Q150 100 100 122 Q50 100 48 44 Q50 28 100 8Z" fill="${c}"/>
      <path d="M100 8 Q150 28 152 44 Q150 100 100 122 L100 8Z" fill="rgba(0,0,0,.22)"/>
      <path d="M100 22 Q136 38 137 48 Q135 90 100 108 Q65 90 63 48 Q64 38 100 22Z" fill="rgba(0,0,0,.30)"/>
      <path d="M100 22 Q136 38 137 48 Q135 90 100 108" fill="none" stroke="rgba(255,248,226,.65)" stroke-width="3"/>
      <path d="M100 38 Q80 66 100 96 Q120 66 100 38Z" fill="#eafff2"/>
      <path d="M100 44 L100 90" stroke="rgba(30,70,50,.6)" stroke-width="3"/>
      <circle cx="100" cy="66" r="7" fill="#ffe9a8"/>`,
    seed: c => `<path d="M100 108 Q92 72 100 48" stroke="#2c5a3a" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M100 70 Q58 62 40 28 Q82 28 100 58 M100 58 Q142 50 160 16 Q118 16 100 46" fill="${c}"/>
      <path d="M100 64 Q72 54 48 34 M100 54 Q128 44 152 24" stroke="rgba(10,30,18,.5)" stroke-width="3" fill="none"/>
      <ellipse cx="100" cy="110" rx="48" ry="11" fill="#4a3018"/>
      <ellipse cx="100" cy="106" rx="36" ry="8" fill="#6b4a2a"/>
      <circle cx="100" cy="42" r="9" fill="#ffe9a8"/><circle cx="100" cy="42" r="18" fill="rgba(255,233,168,.32)"/>
      <path d="M64 108 q-6 -18 4 -30 M136 108 q6 -18 -4 -30" stroke="#4d8a3a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    snare: c => `<path d="M30 114 Q56 36 100 64 Q144 36 170 114 M48 114 Q74 56 100 80 Q126 56 152 114" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M30 114 Q56 36 100 64" stroke="rgba(255,248,226,.5)" stroke-width="3.4" fill="none"/>
      <path d="M62 60 l-16 -18 M138 60 l16 -18 M100 72 v-26 M76 84 l-20 -8 M124 84 l20 -8" stroke="#e8dcc0" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="100" cy="116" rx="62" ry="9" fill="rgba(0,0,0,.4)"/>
      <path d="M52 112 q-14 -10 -26 -4 q10 12 26 4 M148 112 q14 -10 26 -4 q-10 12 -26 4" fill="#35704a"/>`,
    pulse: c => `<circle cx="100" cy="62" r="54" fill="none" stroke="${c}" stroke-width="5" opacity=".32"/>
      <circle cx="100" cy="62" r="38" fill="none" stroke="${c}" stroke-width="6" opacity=".6"/>
      <circle cx="100" cy="62" r="23" fill="${c}"/>
      <path d="M100 40 Q83 62 100 84 Q117 62 100 40Z" fill="#eafff2"/>
      <path d="M100 48 L100 78" stroke="rgba(30,70,50,.55)" stroke-width="3"/>
      ${[[40, 30], [160, 30], [34, 94], [166, 94]].map(([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="4.4" fill="#ffe9a8"/><circle cx="${x}" cy="${y}" r="9" fill="rgba(255,233,168,.3)"/>`).join('')}`,
    moon: c => `<path d="M132 12 Q76 30 74 66 Q72 104 132 116 Q88 130 54 100 Q24 70 44 34 Q64 2 132 12Z" fill="${c}"/>
      <path d="M132 12 Q76 30 74 66 Q72 104 132 116 Q96 122 66 104 Q92 96 92 64 Q92 34 118 16Z" fill="rgba(255,255,255,.30)"/>
      <circle cx="146" cy="38" r="7.5" fill="#ffe9a8"/><circle cx="164" cy="78" r="5.4" fill="#ffe9a8"/>
      <circle cx="146" cy="38" r="15" fill="rgba(255,233,168,.3)"/>
      <path d="M116 102 Q100 78 116 56 Q132 78 116 102Z" fill="#ffabd6"/>
      <path d="M116 96 L116 64" stroke="rgba(90,30,60,.55)" stroke-width="2.6"/>
      <path d="M84 112 q16 -10 32 0" stroke="#4d8a3a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    orchid: c => `<path d="M100 116 Q95 78 100 56" stroke="#2c5a3a" stroke-width="9" fill="none"/>
      <path d="M100 60 Q58 28 36 48 Q60 84 100 68 M100 60 Q142 28 164 48 Q140 84 100 68 M100 56 Q82 16 100 2 Q118 16 100 56Z" fill="${c}"/>
      <path d="M100 62 Q72 48 46 50 M100 62 Q128 48 154 50 M100 54 L100 10" stroke="rgba(50,16,70,.55)" stroke-width="3" fill="none"/>
      <circle cx="100" cy="60" r="12" fill="#ffe9a8"/><circle cx="100" cy="60" r="5.5" fill="#a04a7a"/>
      <path d="M100 92 Q70 92 56 74 Q84 70 100 84 M100 92 Q130 92 144 74 Q116 70 100 84" fill="#35704a"/>
      <circle cx="68" cy="104" r="6.4" fill="#b6e35b"/><circle cx="132" cy="104" r="6.4" fill="#b6e35b"/>
      <circle cx="68" cy="104" r="13" fill="rgba(182,227,91,.28)"/><circle cx="132" cy="104" r="13" fill="rgba(182,227,91,.28)"/>`,
    sun: c => `${[0, 40, 80, 120, 160, 200, 240, 280, 320].map(a =>
        `<path d="M100 62 Q${100 + 34 * Math.cos(a * Math.PI / 180)} ${62 + 34 * Math.sin(a * Math.PI / 180)} ${100 + 62 * Math.cos(a * Math.PI / 180)} ${62 + 62 * Math.sin(a * Math.PI / 180)}" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}
      <circle cx="100" cy="62" r="34" fill="#ffe9a8"/><circle cx="100" cy="62" r="34" fill="none" stroke="${c}" stroke-width="4"/>
      <circle cx="100" cy="62" r="21" fill="${c}"/><circle cx="92" cy="54" r="6" fill="rgba(255,255,255,.55)"/>
      <path d="M52 116 Q100 100 148 116" stroke="#4d8a3a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    spore: c => `<path d="M38 64 Q100 -2 162 64 Q128 48 100 54 Q72 48 38 64Z" fill="${c}"/>
      <path d="M38 64 Q100 -2 162 64 Q126 40 100 44 Q74 40 38 64Z" fill="rgba(255,255,255,.28)"/>
      <circle cx="74" cy="38" r="6.4" fill="rgba(255,255,255,.85)"/><circle cx="124" cy="28" r="5" fill="rgba(255,255,255,.8)"/>
      <path d="M86 64 h28 l7 48 h-42Z" fill="#e8dcc0"/><path d="M86 64 h14 l2 48 h-23Z" fill="#b8a888"/>
      ${[[46, 94, 6.4], [72, 110, 5.4], [128, 110, 5.4], [154, 94, 6.4], [100, 120, 5]].map(([x, y, r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="#b6e35b"/><circle cx="${x}" cy="${y}" r="${r * 2.1}" fill="rgba(182,227,91,.26)"/>`).join('')}`,
    flask: c => `<path d="M84 12 h32 M93 12 v36 L60 104 Q57 118 74 118 h52 Q143 118 140 104 L107 48 V12" fill="rgba(190,240,220,.26)" stroke="#c9ffe2" stroke-width="6.4"/>
      <path d="M74 86 h52 l14 20 q3 10 -12 10 H72 q-15 0 -12 -10Z" fill="${c}"/>
      <path d="M74 86 h52 l6 9 H68Z" fill="rgba(255,255,255,.4)"/>
      <circle cx="90" cy="100" r="6.4" fill="#eafff2"/><circle cx="112" cy="94" r="4.8" fill="#eafff2"/><circle cx="102" cy="72" r="4" fill="rgba(234,255,242,.8)"/>
      <path d="M100 62 Q88 46 100 32 Q112 46 100 62Z" fill="#75f2b5"/>
      <path d="M78 34 L66 66" stroke="rgba(255,255,255,.55)" stroke-width="5" stroke-linecap="round"/>`,
    harvest: c => `<path d="M46 68 Q100 40 154 68 L142 116 Q100 128 58 116Z" fill="#8a5f30"/>
      <path d="M46 68 Q100 40 154 68 L150 84 Q100 60 50 84Z" fill="#6b4a2a"/>
      <path d="M62 96 h76 M68 110 h64" stroke="rgba(40,24,10,.55)" stroke-width="4"/>
      <path d="M46 68 Q100 40 154 68" stroke="#d9b86c" stroke-width="10" fill="none"/>
      <circle cx="74" cy="58" r="16" fill="${c}"/><circle cx="104" cy="46" r="18" fill="#ffabd6"/><circle cx="128" cy="60" r="14" fill="#ffe9a8"/>
      <circle cx="68" cy="52" r="5" fill="rgba(255,255,255,.6)"/><circle cx="97" cy="39" r="5.6" fill="rgba(255,255,255,.6)"/>
      <path d="M104 30 q4 -18 20 -22 q0 18 -20 22 M74 44 q-4 -16 -18 -20 q0 16 18 20" fill="#4d8a3a"/>`,
    petals: c => `${[[58, 46, -26], [100, 30, 0], [142, 46, 26], [72, 88, -42], [128, 88, 42]].map(([x, y, r]) =>
        `<path d="M${x} ${y + 34} Q${x + 19} ${y} ${x} ${y - 30} Q${x - 19} ${y} ${x} ${y + 34}" transform="rotate(${r} ${x} ${y})" fill="${c}"/>
         <path d="M${x} ${y + 26} L${x} ${y - 22}" transform="rotate(${r} ${x} ${y})" stroke="rgba(90,30,60,.5)" stroke-width="2.6"/>`).join('')}
      <circle cx="100" cy="68" r="11" fill="#ffe9a8"/><circle cx="100" cy="68" r="5" fill="#eaa65c"/>
      <path d="M44 118 Q100 104 156 118" stroke="#35704a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    drain: c => `<path d="M100 114 Q52 76 52 44 Q52 14 81 14 Q98 14 100 32 Q102 14 119 14 Q148 14 148 44 Q148 76 100 114Z" fill="${c}"/>
      <path d="M100 114 Q52 76 52 44 Q52 14 81 14 Q90 14 95 22 Q72 34 74 62 Q76 90 100 114Z" fill="rgba(255,255,255,.30)"/>
      <path d="M100 96 Q76 68 100 40 Q124 68 100 96Z" fill="rgba(255,255,255,.45)"/>
      <path d="M100 88 L100 50" stroke="rgba(90,20,30,.55)" stroke-width="3"/>
      <path d="M64 110 q36 -12 72 0" stroke="#4d8a3a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    vine: c => `<path d="M26 116 Q56 28 100 60 Q144 92 174 14 M26 26 Q66 104 108 76 Q146 52 174 108" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M26 116 Q56 28 100 60" stroke="rgba(255,248,226,.45)" stroke-width="3.6" fill="none"/>
      <path d="M60 50 q-22 -18 -38 -9 q11 20 38 9 M140 86 q22 16 38 5 q-13 -18 -38 -5 M104 66 q-6 -22 -24 -28 q-2 22 24 28" fill="#35704a"/>
      <circle cx="84" cy="92" r="5.4" fill="#ffe9a8"/><circle cx="128" cy="40" r="5.4" fill="#ffe9a8"/>`,
    armor: c => `<path d="M100 6 L152 28 V66 Q152 104 100 122 Q48 104 48 66 V28Z" fill="${c}"/>
      <path d="M100 6 L152 28 V66 Q152 104 100 122 L100 6Z" fill="rgba(0,0,0,.22)"/>
      <path d="M100 20 L138 36 V64 Q138 94 100 108 Q62 94 62 64 V36Z" fill="rgba(0,0,0,.30)"/>
      <path d="M62 52 Q100 38 138 52 M64 80 Q100 66 136 80" stroke="#eafff2" stroke-width="6.4" fill="none"/>
      <path d="M100 44 Q86 66 100 88 Q114 66 100 44Z" fill="#ffe9a8"/>
      <circle cx="100" cy="66" r="6" fill="#eaa65c"/>`,
    pollen: c => `${[[58, 42, 14], [100, 26, 17], [142, 44, 13], [72, 80, 16], [128, 82, 15], [100, 108, 12]].map(([x, y, r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="rgba(255,233,168,.18)"/>
         <circle cx="${x - r * .32}" cy="${y - r * .32}" r="${r * .36}" fill="#fff6d8"/>`).join('')}
      <path d="M52 118 Q100 106 148 118" stroke="#4d8a3a" stroke-width="6" fill="none" stroke-linecap="round"/>`,

    moth: c => `<path d="M100 66 Q52 18 22 40 Q30 84 92 76 M100 66 Q148 18 178 40 Q170 84 108 76" fill="${c}"/>
      <path d="M96 78 Q60 96 44 118 Q82 118 98 92 M104 78 Q140 96 156 118 Q118 118 102 92" fill="${c}" opacity=".72"/>
      <path d="M100 66 Q52 18 22 40 Q58 44 92 70 M100 66 Q148 18 178 40 Q142 44 108 70" fill="rgba(255,255,255,.30)"/>
      <ellipse cx="100" cy="76" rx="10" ry="30" fill="#3a2a18"/>
      <circle cx="100" cy="42" r="10" fill="#5a4026"/>
      <path d="M94 34 Q76 14 58 16 M106 34 Q124 14 142 16" stroke="#3a2a18" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="58" cy="56" r="7" fill="#ffe9a8"/><circle cx="142" cy="56" r="7" fill="#ffe9a8"/>`,
    crystal: c => `<path d="M100 6 L136 58 L118 120 L82 120 L64 58Z" fill="${c}"/>
      <path d="M100 6 L136 58 L100 74 L64 58Z" fill="rgba(255,255,255,.42)"/>
      <path d="M100 74 L118 120 L82 120Z" fill="rgba(0,0,0,.24)"/>
      <path d="M64 58 L30 84 L48 120 L82 120Z M136 58 L170 84 L152 120 L118 120Z" fill="${c}" opacity=".68"/>
      <path d="M100 16 L100 66" stroke="rgba(255,255,255,.75)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="100" cy="92" r="8" fill="#ffe9a8"/><circle cx="100" cy="92" r="16" fill="rgba(255,233,168,.32)"/>`,
    lantern: c => `<path d="M100 2 v22" stroke="#3a2a18" stroke-width="6"/>
      <circle cx="100" cy="70" r="54" fill="rgba(255,196,110,.22)"/>
      <path d="M64 34 Q100 18 136 34 L128 104 Q100 120 72 104Z" fill="rgba(255,214,140,.30)" stroke="${c}" stroke-width="6"/>
      <path d="M64 34 Q100 50 136 34 M68 70 Q100 84 132 70 M72 104 Q100 90 128 104" stroke="${c}" stroke-width="4" fill="none"/>
      <circle cx="100" cy="70" r="19" fill="#ffe9a8"/><circle cx="100" cy="70" r="9" fill="#fff8e2"/>
      <path d="M100 112 q-6 12 2 20 M102 132 q16 -6 24 6 q-15 8 -24 -6" fill="#4d8a3a"/>`,
    wave: c => `<path d="M8 84 Q42 44 78 70 Q104 88 128 58 Q158 22 192 52 L192 126 L8 126Z" fill="${c}" opacity=".82"/>
      <path d="M8 100 Q46 66 84 88 Q118 106 150 78 Q172 58 192 72 L192 126 L8 126Z" fill="rgba(10,30,50,.45)"/>
      <path d="M20 78 Q50 48 80 66 M128 56 Q156 28 186 50" stroke="#eafff2" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="156" cy="30" r="13" fill="#f1ebdd"/><circle cx="150" cy="26" r="11" fill="rgba(20,40,60,.35)"/>
      ${[[40,34],[76,22],[112,36]].map(([x,y]) => `<path d="M${x} ${y} l-7 16" stroke="#a8d8ff" stroke-width="4" stroke-linecap="round"/>`).join('')}`,
    crown: c => `<path d="M34 104 L26 40 L70 74 L100 22 L130 74 L174 40 L166 104Z" fill="${c}"/>
      <path d="M34 104 L26 40 L70 74 L100 22 L100 104Z" fill="rgba(255,255,255,.26)"/>
      <rect x="34" y="100" width="132" height="16" rx="7" fill="#8a6a30"/>
      <circle cx="100" cy="86" r="10" fill="#ff5a4e"/><circle cx="62" cy="92" r="7.5" fill="#75f2b5"/><circle cx="138" cy="92" r="7.5" fill="#a8d8ff"/>
      <path d="M52 118 q48 -12 96 0" stroke="#4d8a3a" stroke-width="6" fill="none"/>`,
  };
  function cardArt(motif, color, bg) {
    const a = nid(), b = nid();
    return `<svg viewBox="0 0 200 126" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="${a}" cx=".5" cy=".4" r=".92">
          <stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/>
        </radialGradient>
        <linearGradient id="${b}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="rgba(255,255,255,.14)"/><stop offset=".4" stop-color="rgba(255,255,255,0)"/>
          <stop offset="1" stop-color="rgba(0,0,0,.42)"/>
        </linearGradient>
      </defs>
      <rect width="200" height="126" fill="url(#${a})"/>
      <circle cx="100" cy="58" r="52" fill="rgba(255,240,200,.10)"/>
      <path d="M-6 126 Q36 82 74 102 Q110 76 148 98 Q182 80 206 102 V126Z" fill="rgba(6,18,12,.62)"/>
      <path d="M-6 126 Q36 82 74 102" stroke="rgba(182,227,91,.35)" stroke-width="3" fill="none"/>
      ${fern(16, 128, .52, 'rgba(20,60,40,.9)', false)}
      ${fern(188, 128, .52, 'rgba(20,60,40,.9)', true)}
      <path d="M34 126 L34 52 Q100 -6 166 52 L166 126" fill="none" stroke="rgba(255,240,200,.34)" stroke-width="5"/>
      <path d="M46 126 L46 58 Q100 8 154 58 L154 126" fill="rgba(255,255,255,.05)"/>
      ${crystalSpire(26, 128, .42, '#7ad0ff')}${crystalSpire(176, 128, .46, '#b07aff')}
      <circle cx="172" cy="22" r="16" fill="rgba(255,233,168,.20)"/>
      ${sparkles(9, 200, 110, '#ffe9a8')}
      <circle cx="100" cy="60" r="58" fill="rgba(255,240,200,.13)"/>
      <g transform="translate(-24 -16) scale(1.24)">${(MOTIFS[motif] || MOTIFS.seed)(color)}</g>
      <path d="M8 118 Q100 96 192 118" stroke="rgba(255,233,168,.35)" stroke-width="3" fill="none"/>
      <rect width="200" height="126" fill="url(#${b})"/>
    </svg>`;
  }

  function relicIcon(id) {
    return { amber_dew: '💧', ancient_root: '🪵', glass_thorn: '🗡️',
      moonstone_seed: '🌙', spore_crown: '🍄', verdant_core: '💚',
      sun_lens: '☀️', rootward_totem: '🗿', briar_charm: '🌹',
      seed_pouch: '👝', essence_prism: '🔮', golden_shears: '✂️',
      ember_sigil: '🔥', frost_sigil: '❄️', venom_sigil: '☠️', thorn_sigil: '🌹',
      bloom_sigil: '🌸', spore_sigil: '🍄', crystal_sigil: '💎', root_sigil: '🪵',
      ember_charm: '🧡', frost_charm: '🧊', venom_charm: '🟣', thorn_charm: '🌿',
      bloom_charm: '🌺', spore_charm: '✨', crystal_charm: '🔷', root_charm: '🏮' }[id] || '✦';
  }
  return { backdrop, botanist, enemyArt, creatureArt, petArt, plant, cardArt, relicIcon };
})();
