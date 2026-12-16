import { findWinner, isBoardFull } from "./game-engine";
import type { Board, Difficulty, Mark } from "./game-types";

const PREFERRED_MOVES = [4, 0, 2, 6, 8, 1, 3, 5, 7] as const;

function availableMoves(board: Board): number[] {
    const empties: number[] = [];
    for (const index of PREFERRED_MOVES) {
        if (board[index] === null) {
            empties.push(index);
        }
    }
    return empties;
}

function withMove(board: Board, index: number, mark: Mark): Board {
    return board.map((cell, cellIndex) => (cellIndex === index ? mark : cell));
}

function otherMark(mark: Mark): Mark {
    return mark === "X" ? "O" : "X";
}

function minimax(board: Board, current: Mark, depth: number, aiMark: Mark): number {
    const winner = findWinner(board);
    if (winner) {
        return winner.winner === aiMark ? 10 - depth : depth - 10;
    }
    if (isBoardFull(board)) {
        return 0;
    }

    const moves = availableMoves(board);
    let best = current === aiMark ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY;

    for (const index of moves) {
        const score = minimax(withMove(board, index, current), otherMark(current), depth + 1, aiMark);
        best = current === aiMark ? Math.max(best, score) : Math.min(best, score);
    }

    return best;
}

export function chooseComputerMove(board: Board, difficulty: Difficulty, mark: Mark): number | null {
    const moves = availableMoves(board);
    if (moves.length === 0) {
        return null;
    }
    if (difficulty === "easy") {
        return moves[Math.floor(Math.random() * moves.length)] ?? null;
    }

    const bestMoves: number[] = [];
    let bestScore = Number.NEGATIVE_INFINITY;

    for (const index of moves) {
        const score = minimax(withMove(board, index, mark), otherMark(mark), 1, mark);
        if (score > bestScore) {
            bestScore = score;
            bestMoves.length = 0;
            bestMoves.push(index);
        } else if (score === bestScore) {
            bestMoves.push(index);
        }
    }

    return bestMoves[Math.floor(Math.random() * bestMoves.length)] ?? null;
}
