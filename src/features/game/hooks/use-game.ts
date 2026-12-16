"use client";

import { useCallback, useEffect, useReducer } from "react";
import { gameReducer, initialGameState } from "../lib/game-engine";
import type { GameState, Mark, PersistedGame, Scores, Streak } from "../lib/game-types";

export const STORAGE_KEY = "table-for-two/v1";

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isMark(value: unknown): value is Mark {
    return value === "X" || value === "O";
}

function isCount(value: unknown): value is number {
    return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

export function parsePersistedGame(raw: string): PersistedGame | null {
    let data: unknown;
    try {
        data = JSON.parse(raw);
    } catch {
        return null;
    }
    if (!isRecord(data)) {
        return null;
    }

    const scores = data.scores;
    if (!isRecord(scores)) {
        return null;
    }
    let parsedScores: Scores;
    if (isCount(scores.wins) && isCount(scores.losses) && isCount(scores.draws)) {
        parsedScores = { wins: scores.wins, losses: scores.losses, draws: scores.draws };
    } else if (isCount(scores.x) && isCount(scores.o) && isCount(scores.draws)) {
        // Legacy saves stored raw X/O totals before scores became player-centric.
        parsedScores = { wins: scores.x, losses: scores.o, draws: scores.draws };
    } else {
        return null;
    }

    let streak: Streak | null = null;
    if (data.streak !== null && data.streak !== undefined) {
        if (!isRecord(data.streak) || !isMark(data.streak.mark) || !isCount(data.streak.count) || data.streak.count < 1) {
            return null;
        }
        streak = { mark: data.streak.mark, count: data.streak.count };
    }

    return {
        scores: parsedScores,
        streak,
    };
}

function loadPersistedGame(): PersistedGame | null {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        return raw ? parsePersistedGame(raw) : null;
    } catch {
        return null;
    }
}

function savePersistedGame(game: PersistedGame): void {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(game));
    } catch {
        // Storage can be unavailable (private mode, quota); the game still works in memory.
    }
}

export function describeTurn(state: GameState, playerMark: Mark): string {
    if (state.status.kind === "won") {
        if (state.status.winner === playerMark) {
            return state.champion ? "You win and take the table with three in a row." : "You win.";
        }
        return state.champion ? "Opponent wins and takes the table with three in a row." : "Opponent wins.";
    }
    if (state.status.kind === "draw") {
        return "It's a draw.";
    }
    return state.status.currentPlayer === playerMark ? "Your turn." : "Opponent's turn.";
}

export function useGame() {
    const [state, dispatch] = useReducer(gameReducer, undefined, initialGameState);

    useEffect(() => {
        dispatch({ type: "hydrate", payload: loadPersistedGame() });
    }, []);

    useEffect(() => {
        if (!state.hydrated) {
            return;
        }
        savePersistedGame({ scores: state.scores, streak: state.streak });
    }, [state.hydrated, state.scores, state.streak]);

    const makeMove = useCallback((index: number) => dispatch({ type: "move", index }), []);
    const newGame = useCallback((playerMark?: Mark) => dispatch({ type: "new-game", playerMark }), []);
    const resetScores = useCallback(() => dispatch({ type: "reset-scores" }), []);

    return { state, makeMove, newGame, resetScores };
}
