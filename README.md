# Bible JS

Bible JS (short for Bible in JavaScript) is an animated Bible story website for kids, built with Next.js and React. Every story is a 2.5–3 minute flat-vector cartoon with narration and subtitles. It covers stories from Creation to the Cross.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Open a story and press play. The browser's built-in voice narrates, and subtitles are shown.

## Narration and languages

```bash
npm run audio          # writes public/audio/<lang>/<id>.mp3 + .json + .vtt (needs uv and internet)
```

Uses Microsoft neural voices, with no API key. The player switches to the MP3s automatically. Stories can be played in English, Telugu, Tamil, Spanish and Indonesian; translations are in `stories/i18n/`.

## Why SVG + React instead of Three.js

The art style is flat 2D, as in the original Good Samaritan video. Drawing it with SVG components keeps characters crisp at any screen size. Pages stay light: no 3D engine and no video files, apart from the optional audio. Every frame is a pure function of time, so play, pause, seek and fullscreen just work. Stories are plain data, so a new story needs no new animation code.

## Project layout

| Path | What it is |
| --- | --- |
| `app/` | Next.js pages: home grid and `/story/[id]` player |
| `components/Player.tsx` | Clock, narration (MP3 or browser voice), subtitles, controls |
| `components/site/`, `components/three/` | Menu, language, light and dark mode, and the Three.js scenes on the home page |
| `components/scene/` | Stage, Background, Person, Animals, Props, Effects |
| `lib/engine/` | Scene DSL compiler, timeline, colours |
| `stories/` | One file per story (data only) |
| `scripts/` | Story checker, audio generator, still renderer |
| `docs/STORY_PLAN.md` | Scene-by-scene plan for all stories |
| `docs/PROMPTS.md` | Step-by-step prompts to finish the build with Claude Code |
| `reference/` | Style frames from the original video, model sheets, sample frames |
| `CLAUDE.md` | Instructions Claude Code reads automatically |

## Deploy

`npm run build` creates a fully static site in `out/`. Upload it to Vercel, Netlify, GitHub Pages or any web host.
