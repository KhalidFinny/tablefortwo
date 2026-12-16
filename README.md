# Table for Two

A fullscreen 2D tic-tac-toe game played on a wooden picnic table in the park. Pick a friend or the computer, place chunky X/O pieces with an animated hand, and race to three in a row to take the table.

![Table for Two](screenshots/game.jpg)

## Play

- **Player vs Player** — you are X, your friend is O.
- **Player vs Computer** — every new game rolls you X or O with a wood-card randomizer; the computer plays the other mark and opens automatically when it gets X. Difficulty is **Easy** (random move) or **Sharp** (optimal minimax with varied optimal play).
- Click or tap a tile, or use arrow keys and Enter/Space. Three in a row wins; a full board is a draw.
- The table scoreboard tracks **Win / Loss / Draw** for you across marks. End-screen **New Game** continues totals and the streak; **Play Game** from the menu starts a fresh score and streak. The small refresh icon in the scoreboard clears totals without touching the board.
- **Ambient park music** — an original, non-copyright loop with gentle plucked arpeggios, a light melody, soft shaker, and distant birds — starts from the menu after your first interaction. The top-right **Sound settings** button opens **Music** and **Effects** volume sliders, and the speaker button mutes or unmutes everything at once. Button clicks, wooden placements, the randomizer roll/reveal, and win/lose stings use the Effects slider. Volume and mute preferences are saved locally.
- Scores, streak, and audio preferences use `localStorage`; there is no backend.

| Mark randomizer | Sound sliders |
| --- | --- |
| ![Randomizer reveal](screenshots/randomizer.jpg) | ![Sound volume sliders](screenshots/sound.jpg) |

![Mobile](screenshots/mobile.jpg)

## Run locally

```bash
bun install
bun run dev        # http://localhost:3000
bun run build
bun run start
bun run typecheck
bun run lint
```

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict
- Tailwind CSS v4, Untitled UI React primitives (MIT), React Aria
- canvas-confetti
- Bun, Biome

## Structure

```text
src/
  app/                     Next.js entry points, metadata, icons
  shared/
    components/
      base/badges/         Untitled UI Badge primitive
      base/buttons/        Untitled UI Button primitive
      foundations/         Dot icon
    hooks/use-reduced-motion.ts
    utils/                 cx and React component guard
  features/game/
    hooks/                 game state + game audio (music, SFX, volumes)
    lib/                   types, reducer engine, AI, confetti
    components/
      board/               board grid, marks, piece shapes
      hand/                animated placement hand
      hud/                 turn popup, score/actions, sound panel/fullscreen
      menu/                wood-table Play Game dialog
      randomizer/          X/O mark reveal
      screen/              fullscreen orchestration
      table/               table stage, ground, wood, scoreboard, token box
    styles/                painted button class strings
  styles/                  global Tailwind/theme styles
public/audio/              original ambient music loop + caption track
screenshots/               README screenshots
```

All internal imports use `@/*` (`@/features/...`, `@/shared/...`). See [AGENTS.md](AGENTS.md) for contribution notes.
