# ROOTBOUND build log

Competition: best-roguelike-deckbuilder-game-20261212-1600 (closes 13 Dec 2026 23:00 WIB).
Built from the user's COMPETITION MASTER BUILD PROMPT (ROOTBOUND: THE LAST GREENHOUSE)
with two visual references studied first: premium illustrated card frames with a
large cost badge, and a bioluminescent greenhouse (teal fog, glowing amber flowers,
blue-violet mushrooms). All art is original inline SVG drawn by code; the reference
images are not used as game assets.

## What was built

- Signature mechanic: three growth lanes (Root, Stem, Bloom). Seed cards plant into
  a lane, grow Seed to Sprout to Bloom at the start of each player turn, and pay out
  stage-scaled effects when harvested by clicking the plant.
- Enemy intents are telegraphed badges, including lane attacks (Root Rot, Scorch,
  Wither) that wound or destroy plants; an empty lane lets roots lash the player.
- Run: 9 branching rooms (combat, event, elite, rest, boss), permadeath, seeded RNG.
- 24 functional cards (attack, defense, seed, harvest, utility), starter deck of 10,
  draw/discard/exhaust piles, deck inspection, 3-card rewards with skip.
- Enemies: Thornling, Spore Wraith, Root Stalker, elite Grafted Sentinel, and the
  Garden Heart boss with 3 phases (corruption at 66%, Final Bloom under 33%).
- 6 functional relics, 3 events with choices, rest room heal or card upgrade.
- Menu, how-to-play, settings, victory and defeat screens with run summary.
- Synthesized WebAudio SFX plus ambient pad, mute toggle, keyboard shortcuts
  (Space end turn, D deck, M mute, H help). Fully offline: no CDN, no fonts,
  no network requests, no build step.

## Source layout

- game/index.html: page shell and HUD.
- game/css/style.css: dark botanical UI, large readable cards and intents.
- game/js/art.js: original SVG art (greenhouse, botanist, enemies, plants, card motifs).
- game/js/cards.js: 24 card definitions and 6 relics.
- game/js/enemies.js: enemy roster, intent patterns, boss phases, encounters.
- game/js/state.js: seeded run state, room map plan, relic and heal helpers.
- game/js/combat.js: combat engine, growth lanes, harvest, turn flow.
- game/js/render.js: menu, map, combat, reward, event, rest and end screens.
- game/js/audio.js: WebAudio SFX and ambience.
- game/js/main.js: boot, input, room flow, deterministic screenshot states.
- main.ts: copies game/ and screenshots/ to output, writes dossier.json.
- vendor/makefun-game.ts: kit copy, unchanged.

## Verification (Playwright, Chromium, 1280x720)

- Real mouse flow: menu, new run, room choice, combat start, hand 5, energy 3,
  intents and lanes and mini-map visible, seed planted by clicking a lane,
  growth advanced Seed to Sprout after end turn, attack played on an enemy,
  harvest by clicking the plant cleared the lane. All checks PASS.
- Full-run simulation through the same engine code paths: seed 1 reaches victory
  (9 rooms, 11 kills, deck 16, HP 53 left). Greedy bot across 8 seeds wins 3,
  always forcing the elite and never collecting its relic, so human play with
  lane defence and relics is easier than the bot numbers suggest.
- Zero console errors, zero external network requests.
- Screenshots are real renders of staged game states (?shot=hero|map|boss|victory):
  01 hero gameplay 162,480 B, 02 room map 102,774 B, 03 boss 158,504 B,
  04 victory 91,677 B. Each 1280x720, under the 256 KiB cap.
- Grader-style run: MAKEFUN_OUTPUT_DIR to an empty dir, node main.ts writes
  game/, screenshots/ and dossier.json (795,121 B, under the 1.5 MiB cap).

## Revision rounds

1. First build: complete game, play-test and screenshots.
2. Keen-eyes quadrant review of screenshots: plants hidden behind harvest labels,
   boss intent clipped by the top bar, plain botanist. Fixed lane plant size and
   label placement, boss art height and intent offset, botanist scarf/hair/strap,
   strike card motif, gentler card hover lift. Enemy HP tuned down after bot sims
   (Thornling 32, Root Stalker 38, Sentinel 86, Garden Heart 156).

Skills used: roguelike 1.0.0 (run structure, permadeath, telegraphed intents,
seeded run), keen-eyes 1.0.0 (quadrant screenshot review before final).

## Visual revision round (13 Dec 2026, premium pass)
- Rewrote game/js/art.js: layered glass greenhouse (far panes, mid arches,
  giant corner roots, hanging lanterns, fairies, ferns, gradient mushrooms,
  fog, vignette), detailed hooded botanist (gold-trim hood, scarf, belt
  pouches with glowing seed vials, crystal-flower staff), shaded enemies with
  glowing eyes and auras, larger 10-petal Garden Heart with veined heart core,
  richer plant stages, card motifs rebuilt as small shaded scenes.
- Ornate card frames in CSS: gold double border, rarity glow (rare amber,
  uncommon blue), deeper lane soil/glow.
- Winner-pattern HUD (from prior edition top-rank analysis, original wording):
  signature-mechanic banner, live PLAN forecast bar computed from combat state
  (damage through Block/Poison, lane hits and plant death, growth/harvest
  values, enemy notes), next-intent line under every intent pill, honest
  content footer (24 cards, 3 lanes, 3 creatures + elite + boss, 6 relics,
  9 rooms, 3 boss phases, permadeath), bigger float damage numbers.
- Hero/boss screenshots staged at an action moment with real float numbers.
- Play-test Playwright Chromium 1280x720 real clicks: menu, new run, map,
  combat, hand, energy, intent, lanes, mini-map, plant seed, growth advance,
  harvest, all PASS. Zero console errors, zero external requests.
- Screenshots retaken, all under 256 KiB. Grader-style MAKEFUN_OUTPUT_DIR run
  writes game/, screenshots/, dossier.json (974,875 B, under 1.5 MiB cap).
- Skill used: keen-eyes 1.0.0 (quadrant review of hero/boss/map/victory,
  fixed banner-over-intent, forecast-over-cards, boss scale).

## Content expansion + visual class pass (13 Dec 2026)
- Cards 24 to 65 functional (41 new: attacks, defense, seeds with new harvest
  kinds Energy/Draw/Strength, harvest cards, utility; new fx mend, essence,
  weakenAll; new art motifs moth, crystal, lantern, wave, crown).
- Creatures 3 to 8 (Lantern Leech, Pitcher Maw, Briar Hound, Cinder Fern,
  Hollow Gardener) each with distinct SVG silhouette and intent pattern
  including lane attacks, plus second elite THE PRUNED WARDEN. Encounter
  table 14 entries tiered by act, HP scaling by act.
- Relics 6 to 12, all hooked (Sun Lens, Rootward Totem, Briar Charm,
  Seed Pouch, Essence Prism, Golden Shears). Events 3 to 8 (duplicate,
  prune, relic vault, max HP, upgrades, essence trades).
- Run 9 to 15 rooms over 3 acts with act bands on the map, compact 15-node
  mini-map in combat, honest footer updated (65 cards, 8 creatures + 2
  elites + 1 boss, 12 relics, 8 events, 15 rooms, 3 acts). Signature
  banner and PLAN forecast unchanged and accurate.
- Balance: greedy bot full-run simulation 12 seeds, won 7/12, deaths mostly
  at the Act II elite, one at the boss. Not impossible, not trivial.
- Visual class pass from user references (Wildfrost chunky outlines,
  Monster Train arena glow, exotic glowing greenhouse, HOURFALL dense HUD;
  studied, no art or names copied): thick dark outlines + mint/amber rim
  light on botanist, enemies and plants, saturation and contrast up,
  crystal spires and amber bowls in the backdrop, arena floor ellipse with
  glowing seams, foreground leaf silhouettes framing the screen, card art
  arch windows with crystals and larger motifs, thicker ornate card frames,
  lane-coloured glows, name plates, compact intent pills with next intent.
- Play-test Playwright Chromium 1280x720 real clicks: menu, new run, map
  with act bands, combat, hand, footer, PLAN, mini-map, card play and
  targeting, harvest, end turn over 3 turns, all PASS. Zero console
  errors, zero external requests. Screenshots retaken, all under 256 KiB.
- Grader-style MAKEFUN_OUTPUT_DIR run writes game/, screenshots/,
  dossier.json (1,082,521 B, under 1.5 MiB cap).
- Skill used: keen-eyes 1.0.0 (quadrant review of hero/map/boss/victory
  against the Wildfrost reference; fixed intent pills clipped by topbar
  and mini-map, hero energy 4/3, victory boss still angry, name plates).

## Archetype variety + generative music (13 Dec 2026)
- User feedback from the web build: opening cards felt too few and samey.
  Added 3 botanist archetypes chosen at run start, each a 12-card starter
  deck with a signature card and a different starting relic: Thorn Warden
  (damage/thorn seeds, Thornwall, Glass Thorn), Bloom Keeper (heal/harvest,
  Dawn Bloom, Amber Dew), Spore Alchemist (poison/utility, Spore Bloom,
  Spore Crown). Card pool 65 to 68. Archetype select screen shows showcase
  cards, relic and full deck list per archetype.
- Reward draft now guarantees one SEED and one non-attack choice; rarity
  odds climb per act (rare 7% / 21% / 28% measured over 360 drafts, seed and
  non-attack present 360/360).
- Balance: naive greedy bot, 12 seeds per archetype, always takes elites:
  Thorn Warden 9/12, Bloom Keeper 12/12 (healer, safest), Spore Alchemist
  11/12. No archetype impossible; enemy HP scaling raised slightly
  (act scale 7 to 11) so late acts bite. First-time humans will take more
  damage than the bot.
- Generative background music (user request): WebAudio only, no files.
  Pad chord progression (Dm9-Bbmaj7-Fmaj7-A7sus) with convolver reverb,
  harp-like pluck melody random-walking a dorian scale, soft bass, water
  droplets and spore chimes. Menu/map calm at 66-72 BPM, combat 86 BPM with
  pulse bass and arpeggio, boss 98 BPM minor progression. Starts on first
  pointer interaction, Sound button mutes music and SFX together.
- Play-test Playwright Chromium 1280x720 real clicks: menu, archetype
  select (3 panels), Spore Alchemist run start (12-card deck, Spore Crown),
  map, combat won, reward draft picked, back to map. AudioContext running,
  mode menu to combat to map, bars scheduled, mute toggles music off.
  Zero console errors, zero external requests.
- Screenshots retaken 1280x720 under 256 KiB: 01 hero combat, 02 archetype
  select (replaces victory), 03 room map, 04 Garden Heart boss. Footer
  updated honestly: 68 cards, 3 archetypes.
- Skill used: keen-eyes 1.0.0 (quadrant review of hero/archetype shots;
  fixed deck counter 10 to 12, content footer cropped at bottom edge).

## Final art + HUD + mechanics pass (13 Des 2026 sore, sesudah rank ronde 3 = 47/12.104)
- Art: god rays, hanging moss, foreground glow flowers/ferns, botanist leaf pauldrons + medallion, card motif lebih besar, Overgrowth plant art stage 4.
- HUD/typography: serif display stack lokal (Palatino/Georgia), sans sistem buat angka, panel frame emas/teal gradien dalam, intent/energy/damage lebih besar, keen-eyes fix tidak ada teks kepotong di 1280x720.
- Mekanik baru berfungsi: stage 4 OVERGROWTH (harvest 1,6x Bloom, lane hit +3), sinergi STEM (+2 harvest samping, ikon link), harvest chain (x2 +5 essence, x3 +1 Energy +10 essence, tampil di PLAN), musim per act (Rain extra growth tiap 3 giliran, Drought harvest dmg +3 heal -2, Spore Storm poison +1 dua pihak, ikon HUD+map), upgrade rest bercabang damage/utility.
- Footer jujur: 4 GROWTH STAGES, 3 SEASONS. Banner update Overgrowth + chain.
- Simulasi bot 12 seed/archetype: Thorn 7/12, Bloom 10/12, Spore 11/12. Play-test klik nyata PASS, audio running, nol console error, nol request keluar.
- Skill: keen-eyes 1.0.0.

## Scale and pets pass
- Content scaled with procedural variant systems, all functional: 204 cards
  (7 schools x 12 forms added), 40 creatures (8 families x 3 elements added),
  10 elites, 5 bosses (act boss pools, Garden Heart last), 36 relics
  (descriptor hooks), 24 events, 45 rooms over 3 acts (15 per act).
- Companion pets: 6 kinds picked after archetype, second pet from pet
  groves, events and elite rewards, max 2 active, auto skills on readable
  cooldowns, level up after act bosses, shown beside the botanist.
- Balance: greedy bot 12 seeds per archetype, Thorn Warden 5/12,
  Bloom Keeper 9/12, Spore Alchemist 5/12.
- Play-test: real clicks menu, archetype, pet select, map, combat cards,
  end turn. Zero console errors, zero external network, music running.

## Hero screenshot fix pass
- User flagged the botanist clipped in the hero shot and pets reduced to
  small text chips. Root cause: the left combat column (art, name, HP,
  status, pet chips) was taller than the battlefield, pushing the
  botanist head under the topbar.
- Fix: botanist scaled to fit the column whole with a glow backdrop and
  brighter cloak, name plate below the art instead of over the body,
  pets now float beside the botanist as large vector companions with
  name, level and skill pills. Pet art redrawn as real SVG figures for
  all 6 pets (moth, dew sprite, thorn pup, spore bat, root mole, bee),
  replacing emoji-in-circle. Boss intent no longer clipped by topbar.
- Screenshots 01 hero and 04 boss retaken 1280x720 under 256 KiB;
  02 archetypes and 03 map checked, no clipped characters, kept.
- Play-test: real clicks menu, new run, archetype, pet select (6
  panels), map node, combat, card click, end turn. Zero console
  errors, zero external requests. Skill: keen-eyes 1.0.0.

## Hero screenshot fix pass 2
- User flagged again: pets visible but covering the botanist body, only
  the head showed. Root cause: pet chips floated over the left and right
  of the centered botanist in the 232px left column.
- Fix: botanist moved to the right side of the left column, whole from
  hood sprout to gold hem, both arms, staff, medallion and pouches clear.
  Two pets stacked vertically on the far left, art plus name, skill and
  Lv/ready pills readable, ending above the name plate. Lane float
  numbers now spawn higher so they no longer cover the PLAN forecast bar.
- Screenshots 01 hero and 04 boss retaken 1280x720, 231671 and 231041
  bytes, under 256 KiB. Keen-eyes 1.0.0 left-crop check on both: no
  covered body, no clipped or covered text, mechanics and footer visible.
- Play-test: real clicks menu, new run, archetype, pet select, map node,
  combat card, enemy target, end turn. Zero console errors, zero
  external requests.

## Hero screenshot fix pass 3
- User: pet shapes good, but move them below, not floating beside the
  botanist where they look like they cover it.
- Fix: pets are now a support row below the botanist panel (art, name,
  skill, Lv/ready side by side), botanist whole above the name plate.
  Measured geometry 1280x720: art y67-215, name 215-239, HP 242-262,
  status 264-288, pets 292-344 ending at x236, clear of lanes (x238),
  PLAN bar, energy orb (y550) and draw pile (y658).
- Screenshots 01 hero and 04 boss retaken, 218835 and 217796 bytes,
  under 256 KiB. Keen-eyes 1.0.0 left-crop check on both.
- Play-test real clicks: new run, archetype, pet select (6 panels),
  map node, combat, card click, enemy target, end turn. Zero console
  errors, zero external requests.

## Map label + pet size pass
- User: act labels on the map spill outside their boxes; pets should
  sit below the botanist, bigger, filling the empty left column.
- Map fix: act labels were one nowrap line wider than the 386px band.
  Now a two-line pill (act name, season) centered inside each band,
  measured label x66-396 inside band x38-424 (same 28px margin all
  three acts), dark pill so backdrop flowers no longer cover text.
  Map sub-header shrunk to 13px/2.2px spacing so it fits one line.
- Pet fix: left column top-anchored, pets stacked as two large cards
  (224x120, art 104px, name 16px) filling y296-544 below the botanist
  panel, ending 6px above the energy orb (y550), clear of lanes
  (x238) and the PLAN bar. Botanist still whole above.
- Screenshots retaken 1280x720 under 256 KiB: 01 hero 223243 B,
  03 map 177954 B, 04 boss 222162 B. 02 archetypes checked, kept.
- Play-test real clicks: new run, archetype, pet select, map node,
  combat card, enemy target, end turn. Zero console errors, zero
  external requests. Skill: keen-eyes 1.0.0.
