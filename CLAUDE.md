# Cartoon Bible: project guide for Claude Code

This is an animated Bible story website for children. It's built with Next.js 16 (App Router, static export), React 19 and TypeScript.
Every story is a 2.5–3 minute flat-vector cartoon with narration audio and subtitles.
It covers about 34 major stories, from Creation to the Crucifixion. See `docs/STORY_PLAN.md`.

## How it works (read before changing anything)

- **Rendering:** SVG drawn by React. It doesn't use Three.js, canvas or video files. `components/scene/Stage.tsx` draws one frame for a given time `T`. Every frame is a pure function of `T`, so pausing, seeking and scrubbing always work.
- **Stories are data:** `stories/ot/*.ts` and `stories/nt/*.ts` each export a `Story` (see `lib/engine/types.ts`).
  Register each one in `stories/index.ts` in Bible order.
- **Scene DSL** (compiled by `lib/engine/compile.ts`):
  - `cast`: `id: "kind key=value ..."`. Keys: `x`, `y` (feet; ground = 800), `s` (scale), `o` (opacity), `f=l` (face left), `pose=`, `z=` (layer), `robe=`, `sash=`, `skin=`, `hair=`, `beard=none|color`, `head=cloth:color|veil:color|crown|crownveil:color|helmet|priest|band:color|halo`, `item=` (held in the front hand: staff, rod, basket, bread, fish, cup, scroll, stone, sling, jar, lamp, tablets, coins, lamb, baby, coat, palm, trumpet, sword, net, leaf, fruit, oil, pot, torch, tambourine, sceptre, harp), `staff=1`, `spear=1`, `wings=1`, `saddle=1`, `bob=6` (float), `text=` (sign), `w=`, `h=`, `n=`, `open=`, `fall=`, `fruit=`, `type=`, `lit=1`, `full=1`.
  - `do`: one command per line, in the form `target verb t0 t1 args`. **Times are fractions of the scene (0–1).** Add an `s` suffix for absolute seconds, for example `2s`.
    - Actor verbs: `walk t0 t1 x [y] [back]`, `move t0 t1 x|- [y|-]`, `fly`, `by t0 t1 dx dy`, `in t0 [t1]`, `out t0 [t1]`, `fade t0 t1 o`, `pose t name`, `face t l|r`, `scale|grow t0 t1 s`, `rot t0 t1 deg`, `glow t0 t1 [v]`, `set t0 t1 key value` (any numeric param, e.g. `tower set 0 1 h 1`, `wall set .5 .8 fall 1`, `fish set .3 .4 open 1`), `jump t0 t1 [h]`, `shake t0 t1 [px]`, `label t0 t1 Words_with_underscores`.
    - Global verbs: `cam t0 t1 zoom cx cy`, `sky t0 t1 <palette>` (crossfades the sky and the tint), `fx <name> t0 t1 key=value...`.
  - Poses: stand, armsup, pray, kneel, kneelpray, kneelup, sit, lie, point, pointup, wave, hold, carry, reach, bless, hug, bow, sad, cower, throw, sling, cheer, shrug, fall, cross, dig, row, sleep, sitpray.
  - Kinds:
    - People: man, woman, elder, shepherd, child, boy, girl, baby, king, queen, angel, soldier, giant, priest, jesus, and god (a radiant light, never a human figure).
    - Animals: sheep, lamb, goat, donkey, camel, horse, lion, ox, pig, elephant, giraffe, rabbit, dove, bird, raven, fish, bigfish, snake.
    - Props: tree (type=round|olive|wide, fruit=), palm, cedar, bush, flowers, wheat, sheaf, reeds, rock, stone/boulder, pebbles, mountain, ark, boat, basketboat, tower, house, inn, tent, stable, manger, wall, gate, city, pyramids, temple, palace, pillar, curtain, throne, statue, furnace, altar, well, table, bread, basket, jar, cup, tablets, star, sun, moon, cloud, tomb, cross, crowd, cloak, branches, fire, sign, rubble, bed, window, pool, campfire, ladder, chariot (faces right, `color=` for the body, wheel turns as it moves; put a `horse` in front), harp (also `lyre`), tambourine, sceptre (`glow` makes the jewel shine).
  - Backgrounds (`bg`): desert, hills, garden, field, sea, shore, river, city, mountain, hill, palace, room, temple, den, deep, belly, stableint, void.
  - Skies: day, morning, golden, dusk, night, storm, dark, dawn, heaven, void.
  - fx: rays, glow, light, dark, rain, storm, lightning, stars, sparkle, hearts, rainbow, flood (`to=`, `down=1`), waves, part (Red Sea, `close=1`), wind, dust, bubbles, fire, firefall, quake, frogs (hopping frogs on the ground: `n=22 y=790 dir=1|-1`), torches (a row of flickering torches: `n=7 x0=300 x1=1620 y=560 s=1`).
- **Site name:** Bible JS (short for Bible in JavaScript). Site words (menu, headings, chapter names) are in `lib/site-words.ts` in all five languages; the chosen language is shared through `components/site/Language.tsx`.
- **Site look:** pages are one landscape: a 3D opening scene, sand, the Red Sea, green hills, then night, joined by `components/site/Ridge.tsx`. Colours and fonts are variables at the top of `app/globals.css`, with a second set under `[data-theme='dark']`; use `--text`, `--on-sky`, `--sand` and so on, never fixed colours, so both modes work. Home page chapters are listed in `lib/site-words.ts`; a chapter runs from its first story id to the next one. The site is for adults as well as children. Do not mention the number of stories in the copy.
- **3D scenes (Three.js):** site pages only, never the stories. `components/three/World3D.tsx` loads, sizes and pauses a scene; `heroWorld.ts` and `seaWorld.ts` build them from parts in `kit.ts`. Every scene gets `night` (0 = light mode, 1 = dark mode) and `scroll` (0..1) and must look right at any mix. `HeroScene.tsx` is the 2D stand-in when a device has no WebGL. With reduced motion, scenes draw a single still frame.
- **Story timeline:** `components/site/Timeline.tsx` and `TimelineNav.tsx`: a rail of chapter dots on screens 768px and wider, a bar along the bottom on upright phones and a corner button on sideways ones; one of the two must always be visible, and one scrollable sheet of every story. It reads its chapters from `lib/chapters.ts`.
- **Phones:** every page must fit 320px to 932px wide, upright and sideways. In media queries set `padding-left`/`padding-right` on `.wrap`, never the `padding` shorthand, which wipes out section spacing. iPhones cannot put a page element in full screen, so the player fills the window there.
- **Christmas mode:** a third mode beside light and dark (`data-theme='christmas'`), on by default from 1 December to 6 January and hidden the rest of the year (`components/site/themeScript.ts`). It builds on the dark colours. Elements with class `xmas-only` / `not-xmas` show or hide with it. The 3D nativity is `components/three/nativity.ts`; scenes get `xmas` (0..1). To test another date, change the computer's clock or mock `Date`.
- **Story cards:** `LiveThumb.tsx` plays the cover scene on hover or focus, using the same Stage.
- **Character style:** `components/scene/Person.tsx` follows `reference/original-video/`: tall column robe with a soft rounded hem, thin arms in the robe colour with small round hands, a small oval head with a hair cap and one eye dot, a light jaw beard, and a narrow belt whose ends stick out a little. Keep new people in this style.
- **Reference story:** `stories/nt/good-samaritan.ts`. Copy its structure for every new story.
- **Timing:** scene length comes from its narration lines (`lib/engine/timeline.ts` `RULES`). A story with about 320–380 words of narration over 8–11 scenes lands at 150–180 s. `npm run check` enforces this.
- **Audio:** `npm run audio` (needs `uv`, which fetches edge-tts and ffmpeg) writes `public/audio/<lang>/<id>.mp3/.json/.vtt` with the same timing rules. It skips narrations whose words and voice have not changed, so it is safe to rerun. The Player uses the MP3 automatically, and falls back to the browser voice when there is none.
- **Languages:** English lives in the story file. Telugu, Tamil, Spanish and Indonesian live in `stories/i18n/<id>.ts` (copy `good-samaritan.ts` there), registered in `stories/i18n/index.ts`. `lines` must have the same scenes and line counts as the story, and `labels` must cover every `label` and `sign text=` word; `npm run check` verifies both. If you change a story's English lines, update its translations too. The language list and fallback pace are in `lib/engine/i18n.ts`.

## Rules

1. **Never break purity:** Stage and its components must not use state, effects or `Math.random`. Use `rng(seed)` from `lib/engine/colors.ts`.
2. Keep the art style of `reference/`: flat shapes, no outlines (except subtle arm edges), warm desert palette, simple faces (one eye dot), soft gradients only for the sky and glows.
3. **Content for children:** be gentle and faithful to Scripture, with no gore. Violence is implied, never shown. Do this by cutting away, showing a silhouette, or using `fx dark`. God is never drawn as a person: use `god` (light), `rays`, `glow` or a voice from the sky. Jesus uses the `jesus` kind.
4. Write narration in simple, warm English for ages 5–10. Use one subtitle per line, each under about 22 words. Quotes are fine.
5. **After writing or changing a story, always:**
   - run `npm run check` (duration and DSL errors)
   - run `node scripts/render-stills.mjs stills <id>:<T> ...` for 6–10 times across the story, then LOOK at the images and fix overlaps, characters off-screen, wrong facing and empty frames
   - run `npx next build` before you say a story is done.
6. Add new kinds, poses or fx to the matching file in `components/scene/`, then document them here.

## Commands

- `npm run dev`: local site at http://localhost:3000
- `npm run check`: validate every story
- `node scripts/render-stills.mjs <outDir> id:T id:T ...`: screenshot frames (model sheets: `sheet-people`, `sheet-poses`, `sheet-animals`, `sheet-props1`, `sheet-props2`, `sheet-items`, `sheet-fx-frogs`, `sheet-fx-torches`, `bg-<bg>-<sky>`; use T=5 so the title card is gone)
- `npm run audio`: generate narration MP3s and VTTs (`ONLY=id1,id2` and `LANGS=te,ta` for a subset; `VOICE=` to try another voice; `TTS_PROVIDER=openai` is optional)
- `npm run build`: static site in `out/`
