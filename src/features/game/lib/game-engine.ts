import type { Board, Cell, GameAction, GameState, Mark, Scores, Streak, WinLine } from "./game-types";

export const BOARD_SIZE = 9;
export const WIN_STREAK_TARGET = 3;

export const WIN_LINES: readonly WinLine[] = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

export const emptyBoard = (): Board => Array<Cell>(BOARD_SIZE).fill(null);

export const emptyScores = (): Scores => ({ wins: 0, losses: 0, draws: 0 });

export const initialGameState = (): GameState => ({
    board: emptyBoard(),
    status: { kind: "playing", currentPlayer: "X" },
    playerMark: "X",
    scores: emptyScores(),
    streak: null,
    champion: null,
    hydrated: false,
});

export function findWinner(board: Board): { winner: Mark; line: WinLine } | null {
    for (const line of WIN_LINES) {
        const [a, b, c] = line;
        const mark = board[a];
        if (mark !== null && mark === board[b] && mark === board[c]) {
            return { winner: mark, line };
        }
    }
    return null;
}

export const isBoardFull = (board: Board): boolean => board.every((cell) => cell !== null);

export const winningCells = (line: WinLine | null): ReadonlySet<number> => new Set(line ?? []);

function nextStreak(previous: Streak | null, winner: Mark): Streak {
    return previous?.mark === winner ? { mark: winner, count: previous.count + 1 } : { mark: winner, count: 1 };
}

function finishWithWinner(state: GameState, winner: Mark, line: WinLine): GameState {
    const streak = nextStreak(state.streak, winner);
    const playerWon = winner === state.playerMark;
    const scores = {
        ...state.scores,
        wins: state.scores.wins + (playerWon ? 1 : 0),
        losses: state.scores.losses + (playerWon ? 0 : 1),
    };

    return {
        ...state,
        status: { kind: "won", winner, line },
        scores,
        streak,
        champion: streak.count >= WIN_STREAK_TARGET ? winner : null,
    };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case "hydrate": {
            if (state.hydrated) {
                return state;
            }
            if (!action.payload) {
                return { ...state, hydrated: true };
            }
            const { streak } = action.payload;
            return {
                ...state,
                scores: action.payload.scores,
                streak: streak && streak.count < WIN_STREAK_TARGET ? streak : null,
                champion: null,
                hydrated: true,
            };
        }
        case "move": {
            if (state.status.kind !== "playing") {
                return state;
            }
            const { index } = action;
            if (!Number.isInteger(index) || index < 0 || index >= BOARD_SIZE) {
                return state;
            }
            if (state.board[index] !== null) {
                return state;
            }

            const mark = state.status.currentPlayer;
            const board = state.board.map((cell, cellIndex) => (cellIndex === index ? mark : cell));

            const winner = findWinner(board);
            if (winner) {
                return finishWithWinner({ ...state, board }, winner.winner, winner.line);
            }

            if (isBoardFull(board)) {
                return {
                    ...state,
                    board,
                    status: { kind: "draw" },
                    scores: { ...state.scores, draws: state.scores.draws + 1 },
                    streak: null,
                    champion: null,
                };
            }

            return {
                ...state,
                board,
                status: { kind: "playing", currentPlayer: mark === "X" ? "O" : "X" },
            };
        }
        case "new-game": {
            const championRound = state.champion !== null || (state.streak?.count ?? 0) >= WIN_STREAK_TARGET;
            return {
                ...state,
                board: emptyBoard(),
                status: { kind: "playing", currentPlayer: "X" },
                playerMark: action.playerMark ?? state.playerMark,
                streak: championRound ? null : state.streak,
                champion: null,
            };
        }
        case "reset-scores":
            return { ...state, scores: emptyScores(), streak: null, champion: null };
        default:
            return state;
    }
}
