export type Mark = "X" | "O";

export type Opponent = "friend" | "computer";

export type Difficulty = "easy" | "sharp";

export type Cell = Mark | null;

export type Board = readonly Cell[];

export type WinLine = readonly [number, number, number];

export interface Scores {
    wins: number;
    losses: number;
    draws: number;
}

export interface Streak {
    mark: Mark;
    count: number;
}

export type GameStatus = { kind: "playing"; currentPlayer: Mark } | { kind: "won"; winner: Mark; line: WinLine } | { kind: "draw" };

export interface PersistedGame {
    scores: Scores;
    streak: Streak | null;
}

export interface GameState extends PersistedGame {
    board: Board;
    status: GameStatus;
    playerMark: Mark;
    champion: Mark | null;
    hydrated: boolean;
}

export type GameAction =
    | { type: "move"; index: number }
    | { type: "new-game"; playerMark?: Mark }
    | { type: "reset-scores" }
    | { type: "hydrate"; payload: PersistedGame | null };
