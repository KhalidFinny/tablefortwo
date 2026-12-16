"use client";

import { Menu01 } from "@untitledui/icons";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/shared/components/base/buttons/button";
import { usePrefersReducedMotion } from "@/shared/hooks/use-reduced-motion";
import { describeTurn, useGame } from "../../hooks/use-game";
import { useGameAudio } from "../../hooks/use-game-audio";
import { chooseComputerMove } from "../../lib/ai";
import { celebrateWin } from "../../lib/celebrate";
import type { Difficulty, GameStatus, Mark, Opponent } from "../../lib/game-types";
import { GAME_CREAM_BUTTON } from "../../styles/game-button-styles";
import { ControlsCard } from "../hud/controls-card";
import { FullscreenButton } from "../hud/fullscreen-button";
import { LiveStatus } from "../hud/live-status";
import { SoundControl } from "../hud/sound-control";
import { TurnPlaque } from "../hud/turn-plaque";
import { GameMenu } from "../menu/game-menu";
import { MarkRandomizer } from "../randomizer/mark-randomizer";
import { GameStage, type TablePlacement } from "../table/game-stage";

function rollMark(opponent: Opponent): Mark {
    return opponent === "computer" && Math.random() < 0.5 ? "O" : "X";
}

export function GameScreen() {
    const { state, makeMove, newGame, resetScores } = useGame();
    const {
        audioRef,
        musicVolume,
        sfxVolume,
        muted,
        setMusicVolume,
        setSfxVolume,
        toggleMute,
        playPlace,
        playRandomizeTick,
        playRandomizeReveal,
        playWin,
        playLose,
    } = useGameAudio();
    const reducedMotion = usePrefersReducedMotion();
    const lastCelebrated = useRef<GameStatus | null>(null);
    const previousBoard = useRef(state.board);
    const [placement, setPlacement] = useState<TablePlacement | null>(null);
    const placementRef = useRef<TablePlacement | null>(null);
    const placementId = useRef(0);
    const [menuOpen, setMenuOpen] = useState(true);
    const [hasStarted, setHasStarted] = useState(false);
    const [opponent, setOpponent] = useState<Opponent>("computer");
    const [difficulty, setDifficulty] = useState<Difficulty>("sharp");
    const [menuOpponent, setMenuOpponent] = useState<Opponent>("computer");
    const [menuDifficulty, setMenuDifficulty] = useState<Difficulty>("sharp");
    const [randomizer, setRandomizer] = useState<{ mark: Mark } | null>(null);
    const playerMark = state.playerMark;
    const wasMenuOpen = useRef(menuOpen);
    const opponentMark: Mark = playerMark === "X" ? "O" : "X";

    useEffect(() => {
        const wasOpen = wasMenuOpen.current;
        wasMenuOpen.current = menuOpen;
        if (!wasOpen || menuOpen || randomizer) {
            return;
        }
        const frame = window.requestAnimationFrame(() => {
            document.querySelector<HTMLButtonElement>('button[data-cell-index][tabindex="0"]')?.focus({ preventScroll: true });
        });
        return () => window.cancelAnimationFrame(frame);
    }, [menuOpen, randomizer]);

    useEffect(() => {
        if (!randomizer) {
            return;
        }
        const frame = window.requestAnimationFrame(() => {
            document.querySelector<HTMLElement>("[data-mark-randomizer]")?.focus({ preventScroll: true });
        });
        return () => window.cancelAnimationFrame(frame);
    }, [randomizer]);

    useEffect(() => {
        const previous = previousBoard.current;
        previousBoard.current = state.board;
        if (state.board.length !== previous.length) {
            return;
        }
        const placedIndex = state.board.findIndex((cell, index) => cell !== null && previous[index] === null);
        const mark = placedIndex >= 0 ? state.board[placedIndex] : null;
        if (mark) {
            playPlace(mark);
        }
    }, [state.board, playPlace]);

    useEffect(() => {
        if (state.status.kind !== "won") {
            return;
        }
        if (lastCelebrated.current === state.status) {
            return;
        }
        lastCelebrated.current = state.status;
        if (state.status.winner === playerMark) {
            playWin();
        } else {
            playLose();
        }
        if (reducedMotion) {
            return;
        }
        const champion = state.champion !== null;
        const timer = window.setTimeout(() => {
            void celebrateWin(champion);
        }, 420);
        return () => window.clearTimeout(timer);
    }, [state.status, state.champion, playerMark, playWin, playLose, reducedMotion]);

    const cancelPlacement = useCallback(() => {
        placementRef.current = null;
        setPlacement(null);
    }, []);

    const handlePlaced = useCallback(
        (id: number) => {
            const current = placementRef.current;
            if (!current || current.id !== id) {
                return;
            }
            makeMove(current.index);
        },
        [makeMove],
    );

    const handlePlacementDone = useCallback((id: number) => {
        if (placementRef.current?.id !== id) {
            return;
        }
        placementRef.current = null;
        setPlacement(null);
    }, []);

    const handleRandomizerDone = useCallback(() => {
        setRandomizer(null);
        window.requestAnimationFrame(() => {
            document.querySelector<HTMLButtonElement>('button[data-cell-index][tabindex="0"]')?.focus({ preventScroll: true });
        });
    }, []);

    const isHumanTurn = opponent === "friend" || state.status.kind !== "playing" || state.status.currentPlayer === playerMark;
    const interactive = menuOpen === false && randomizer === null && placement === null && state.status.kind === "playing" && isHumanTurn;

    function handleMove(index: number) {
        if (!interactive || state.status.kind !== "playing") {
            return;
        }
        if (reducedMotion) {
            makeMove(index);
            return;
        }
        placementId.current += 1;
        const next: TablePlacement = { id: placementId.current, mark: state.status.currentPlayer, index };
        placementRef.current = next;
        setPlacement(next);
    }

    useEffect(() => {
        if (
            menuOpen ||
            randomizer !== null ||
            opponent !== "computer" ||
            state.status.kind !== "playing" ||
            state.status.currentPlayer !== opponentMark
        ) {
            return;
        }
        if (placement !== null) {
            return;
        }
        const timer = window.setTimeout(() => {
            const index = chooseComputerMove(state.board, difficulty, opponentMark);
            if (index === null) {
                return;
            }
            if (reducedMotion) {
                makeMove(index);
                return;
            }
            placementId.current += 1;
            const next: TablePlacement = { id: placementId.current, mark: opponentMark, index };
            placementRef.current = next;
            setPlacement(next);
        }, 180);
        return () => window.clearTimeout(timer);
    }, [menuOpen, randomizer, opponent, opponentMark, difficulty, state.status, state.board, placement, reducedMotion, makeMove]);

    function handlePlayGame() {
        cancelPlacement();
        const nextOpponent = menuOpponent;
        const nextMark = rollMark(nextOpponent);
        setOpponent(nextOpponent);
        setDifficulty(menuDifficulty);
        setHasStarted(true);
        setMenuOpen(false);
        setRandomizer(nextOpponent === "computer" && !reducedMotion ? { mark: nextMark } : null);
        resetScores();
        newGame(nextMark);
    }

    function handleOpenMenu() {
        cancelPlacement();
        setRandomizer(null);
        setMenuOpponent(opponent);
        setMenuDifficulty(difficulty);
        setMenuOpen(true);
    }

    function handleResume() {
        setMenuOpen(false);
    }

    function handleNewGame() {
        cancelPlacement();
        const nextMark = rollMark(opponent);
        setRandomizer(opponent === "computer" && !reducedMotion ? { mark: nextMark } : null);
        newGame(nextMark);
    }

    return (
        <div className="relative h-dvh w-full overflow-hidden bg-[#7ba763]">
            <div className="absolute inset-0">
                <GameStage
                    board={state.board}
                    status={state.status}
                    scores={state.scores}
                    placement={placement}
                    interactive={interactive}
                    reducedMotion={reducedMotion}
                    onMove={handleMove}
                    onPlaced={handlePlaced}
                    onPlacementDone={handlePlacementDone}
                    onResetScores={resetScores}
                />
            </div>

            <div className="pointer-events-none absolute inset-0 z-40 flex flex-col justify-between gap-3 p-3 sm:p-4 lg:p-5">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3">
                        <div className="pointer-events-auto min-w-0">
                            <Button color="secondary" size="md" iconLeading={Menu01} onClick={handleOpenMenu} className={GAME_CREAM_BUTTON}>
                                Menu
                            </Button>
                        </div>
                        <div className="pointer-events-auto flex shrink-0 items-center gap-2">
                            <SoundControl
                                musicVolume={musicVolume}
                                sfxVolume={sfxVolume}
                                muted={muted}
                                onMusicVolumeChange={setMusicVolume}
                                onSfxVolumeChange={setSfxVolume}
                                onToggleMute={toggleMute}
                            />
                            <FullscreenButton />
                        </div>
                    </div>
                    <TurnPlaque state={state} playerMark={playerMark} />
                </div>

                {state.status.kind !== "playing" && placement === null ? (
                    <div className="flex flex-col items-center gap-2.5">
                        <ControlsCard onNewGame={handleNewGame} />
                    </div>
                ) : null}
            </div>

            <LiveStatus message={describeTurn(state, playerMark)} />

            <GameMenu
                open={menuOpen}
                hasStarted={hasStarted}
                opponent={menuOpponent}
                difficulty={menuDifficulty}
                muted={muted}
                onOpponentChange={setMenuOpponent}
                onDifficultyChange={setMenuDifficulty}
                onToggleMute={toggleMute}
                onPlayGame={handlePlayGame}
                onResume={handleResume}
            />

            {randomizer ? (
                <MarkRandomizer
                    key={randomizer.mark}
                    mark={randomizer.mark}
                    reducedMotion={reducedMotion}
                    onTick={playRandomizeTick}
                    onReveal={playRandomizeReveal}
                    onDone={handleRandomizerDone}
                />
            ) : null}

            <audio ref={audioRef} src="/audio/park-ambient.mp3" loop preload="auto" className="hidden">
                <track kind="captions" src="/audio/park-ambient.vtt" />
            </audio>
        </div>
    );
}
