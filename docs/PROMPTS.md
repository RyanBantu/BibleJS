# Prompts for Claude Code

Unzip the project, open a terminal in the folder, run `npm install`, then start `claude`.
Paste the prompts **one at a time** and let each one finish before the next.
Claude Code reads `CLAUDE.md` automatically.

---

## Prompt 1: Get oriented and polish the engine

```
Read CLAUDE.md, docs/STORY_PLAN.md, stories/nt/good-samaritan.ts and every image in reference/.
reference/original-video/ shows the art style I want (a video Claude made for me earlier).
reference/model-sheets/ shows what the current engine draws.

1. Run `npm install`, `npm run check` and `npx next build` to confirm everything works.
2. Render the model sheets with scripts/render-stills.mjs and compare them to the original video frames.
   Improve the character art to match the original style more closely:
   - Arms: front arm clearly visible, natural shoulders.
   - Crowd: figures with proper heads.
   - Animals: clean silhouettes.
   Keep the engine pure: no state and no Math.random.
3. Add these missing fx: "frogs" (small hopping frogs for the plagues) and "torches" (flickering torch lights for night crowds).
   Add these props: "chariot", "harp", "tambourine", "sceptre".
   Add these held items: "torch", "tambourine", "sceptre", "harp".
   Document them in CLAUDE.md.
4. Re-render the sheets and the Good Samaritan frames and show me before/after.
```

## Prompt 2: Old Testament, stories 1–6

```
Write stories 1–6 from docs/STORY_PLAN.md (creation, adam-and-eve, noahs-ark, tower-of-babel, abraham, joseph)
as stories/ot/<id>.ts.
- Follow the exact pattern of stories/nt/good-samaritan.ts and register them in stories/index.ts in Bible order.
- Each one needs 8–11 scenes and about 320–380 words of warm narration for ages 5–10, so it runs 150–180 seconds.
- Make every scene move: walking, poses changing, camera moves and effects that match the narration timing.
  Nobody should stand still for a whole scene.
- After each story, run `npm run check`, then render 8 stills across it with scripts/render-stills.mjs.
  Look at them and fix problems: characters overlapping or off-screen, wrong facing, empty frames, effects covering faces.
- Finish with `npx next build`.
```

## Prompt 3: Old Testament, stories 7–13

```
Same process as before for stories 7–13 in docs/STORY_PLAN.md:
baby-moses, burning-bush, red-sea, ten-commandments, jericho, ruth, samuel.
The Red Sea needs the `part` fx (open, then close=1 after Israel crosses).
Jericho needs `wall set ... fall 1` + `fx dust` + `fx quake`.
Check, render stills, look at them, fix, then build.
```

## Prompt 4: Old Testament, stories 14–19

```
Same process for stories 14–19: david-and-goliath, elijah, fiery-furnace, daniel-lions, esther, jonah.
Keep violence implied (cut away, distance, silhouette). Goliath falls in a long shot, with no injury shown.
Jonah: the bigfish swallow uses `set open`, and the belly bg is for inside the fish.
Check, render stills, look at them, fix, then build.
```

## Prompt 5: New Testament, stories 20–27

```
Same process for stories 20–27: birth-of-jesus, wise-men, jesus-baptism, fishers-of-men, water-into-wine,
calming-the-storm, feeding-5000, walking-on-water. Use the `jesus` kind for Jesus every time.
Check, render stills, look at them, fix, then build.
```

## Prompt 6: New Testament, stories 29–34

```
Same process for stories 29–34: lost-sheep, prodigal-son, zacchaeus, lazarus, last-supper, the-cross.
The Crucifixion must be gentle for young children: distant shots, silhouettes, darkness, and no wounds or nails shown.
End it with the empty tomb and hope, as described in docs/STORY_PLAN.md.
Then run `npm run check` on ALL stories and fix anything that fails.
```

## Prompt 7: Website polish

```
Polish the website:
1. Home page: a hero banner with an animated scene (use the Stage at a looping time) and stories grouped into
   "In the Beginning", "Moses and the Exodus", "Kings and Prophets", "Jesus Is Born", "Jesus' Miracles",
   "Jesus' Stories" and "The Cross". Make the cards nicer and lazy-load thumbnails below the fold.
2. Player:
   - a chapter list (scenes) on the scrubber
   - autoplay the next story when one ends (with a 5-second countdown)
   - remember the last-watched story in localStorage (wrap it in try/catch)
   - full keyboard and touch controls
   - captions sized for mobile.
3. A "Read the story" panel under the player that shows the full narration text.
4. Mobile and tablet layout checks. Use Playwright screenshots at 390px, 768px and 1440px and fix anything broken.
5. SEO: a meta description per story, Open Graph images (render a frame to PNG at build time), and a sitemap.
6. `npx next build`, and check that `out/` works with `npx serve out`.
```

## Prompt 8: Real narration audio

```
Generate the narration audio:
1. `pip install edge-tts`, then `npm run audio`. If edge-tts can't connect, tell me and I'll run it myself.
2. Check a few MP3s line up with the animation (the player switches to the MP3 automatically when
   public/audio/<id>.json exists).
3. Add a voice choice in the player settings for browser speech (a list of the available English voices).
4. Add soft background music per story mood (gentle, peaceful, adventure, sad, joyful), made with the
   Web Audio API: simple procedural pads, no copyrighted tracks. Add a volume slider, and duck the music
   under the narration.
```

## Prompt 9: Deploy

```
Set up deployment of the static `out/` folder to Vercel (or Netlify), with a GitHub Actions workflow that runs
`npm run check` and `npm run build` on every push. Give me the exact steps to connect my account.
```

---

### Tips

- If a story looks wrong, tell Claude Code which one and roughly when:
  "In noahs-ark around 1:20 the animals walk off screen. Fix it and show me stills."
- To see any moment, ask for stills: `node scripts/render-stills.mjs stills noahs-ark:45 noahs-ark:80`.
- Want more stories later (Jacob's ladder, Gideon, Samson, Nehemiah, Pentecost…)? Add them to docs/STORY_PLAN.md,
  then ask: "Write story X following the plan."
