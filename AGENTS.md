# Contributor Guide

Table for Two is a fullscreen 2D tic-tac-toe game built with Next.js App Router, React 19, strict TypeScript, Tailwind CSS v4, and Untitled UI React primitives. Bun runs scripts and Biome handles formatting/linting. Game state is local only (reducer + `localStorage`); there is no backend or secret configuration.

## Structure

- `src/features/<feature>/` holds self-contained feature modules. Game logic lives in `features/game/lib/`, hooks in `features/game/hooks/`, painted class strings in `features/game/styles/`, and components are grouped by responsibility under `features/game/components/{board,hand,hud,menu,randomizer,screen,table}/`. Keep new files in the matching group rather than adding flat files.
- `src/shared/` holds cross-feature code: reusable UI primitives under `shared/components/{base,foundations}/`, hooks under `shared/hooks/`, and utilities under `shared/utils/`. Features import shared code from `@/shared/...` and should not duplicate it.
- `src/app/` contains App Router entry points, metadata, icons, and the OG image. Global styles and tokens live in `src/styles/`.
- Runtime assets live in `public/`; README images live in `screenshots/`.

## Behavior Contracts

- `lib/game-types.ts` defines `Mark`, `GameStatus`, `Scores` (`wins`, `losses`, `draws`), and actions. `lib/game-engine.ts` is the pure reducer for moves, draws, player-centric scores, streaks, and champion state; keep rules there.
- `hooks/use-game.ts` owns hydration/persistence under `table-for-two/v1` and migrates legacy `{ x, o, draws }` saves. `state.playerMark` is the human mark for the current game.
- `components/screen/game-screen.tsx` orchestrates mark rolls, the randomizer reveal, menu flow, the hand placement pipeline, and AI turns. Menu **Play Game** resets scores/streak and rerolls; end-screen **New Game** keeps scores/streak and rerolls; **Resume** keeps the live game. `rollMark` is shared by both new-game paths.
- `lib/ai.ts`: Easy picks a random open tile; Sharp collects all moves tied for the best minimax score and chooses uniformly among them, staying optimal while varying play.
- `components/randomizer/mark-randomizer.tsx` blocks input/AI until the wood-card reveal clears and is skipped for reduced motion and Player vs Player. Respect `prefers-reduced-motion` for animations and confetti.
- Audio is managed by `hooks/use-game-audio.ts`: the original park music loop in `public/audio/park-ambient.mp3` starts from the menu on the first user gesture, while Web Audio synthesizes button clicks, wooden placements, randomizer roll/reveal, and win/lose effects. Music/effects volumes and mute persist under `table-for-two/audio`; `components/hud/sound-control.tsx` provides the accessible sliders and mute toggle. `screenshots/` contains public README images; internal plan/handoff docs are intentionally ignored.

## Commands

```bash
bun install
bun run dev        # http://localhost:3000
bun run typecheck
bun run lint
bun run build
```

Keep TypeScript strict with no suppressions, use the `@/*` path alias, keep Tailwind classes in the shared painted-button styles where applicable, and preserve keyboard accessibility and ARIA labels when editing components.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
