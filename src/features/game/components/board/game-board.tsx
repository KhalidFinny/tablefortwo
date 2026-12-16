"use client";

import { type KeyboardEvent, useId, useRef, useState } from "react";
import { cx } from "@/shared/utils/cx";
import { winningCells } from "../../lib/game-engine";
import type { Board, GameStatus } from "../../lib/game-types";
import { MarkIcon } from "./mark-icon";

const CELL_INDEXES = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const;

interface GameBoardProps {
    board: Board;
    status: GameStatus;
    interactive?: boolean;
    onMove: (index: number) => void;
}

function winningLine(line: readonly [number, number, number]) {
    const start = line[0];
    const end = line[2];
    const startX = (start % 3) * 100 + 50;
    const startY = Math.floor(start / 3) * 100 + 50;
    const endX = (end % 3) * 100 + 50;
    const endY = Math.floor(end / 3) * 100 + 50;
    const directionX = Math.sign(endX - startX);
    const directionY = Math.sign(endY - startY);
    const overshoot = 38;
    return {
        x1: startX - directionX * overshoot,
        y1: startY - directionY * overshoot,
        x2: endX + directionX * overshoot,
        y2: endY + directionY * overshoot,
    };
}

export function GameBoard({ board, status, interactive = true, onMove }: GameBoardProps) {
    const [cursorIndex, setCursorIndex] = useState(4);
    const cellRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const helpId = useId();
    const winning = winningCells(status.kind === "won" ? status.line : null);
    const line = status.kind === "won" ? winningLine(status.line) : null;
    const playing = status.kind === "playing";
    const currentPlayer = playing && interactive ? status.currentPlayer : null;

    function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
        const row = Math.floor(index / 3);
        const col = index % 3;
        let next: number | null = null;

        if (event.key === "ArrowLeft") {
            next = row * 3 + Math.max(0, col - 1);
        } else if (event.key === "ArrowRight") {
            next = row * 3 + Math.min(2, col + 1);
        } else if (event.key === "ArrowUp") {
            next = Math.max(0, row - 1) * 3 + col;
        } else if (event.key === "ArrowDown") {
            next = Math.min(2, row + 1) * 3 + col;
        }

        if (next === null) {
            return;
        }
        event.preventDefault();
        setCursorIndex(next);
        cellRefs.current[next]?.focus();
    }

    const winningStroke = status.kind === "won" ? (status.winner === "X" ? "text-brand-600" : "text-neutral-800") : "";

    return (
        <div className="relative z-10 h-full w-full">
            <fieldset
                aria-describedby={helpId}
                className="relative m-0 h-full min-w-0 rounded-[22px] border-0 bg-brand-solid p-2.5 shadow-[0_22px_45px_-16px_rgba(46,31,14,0.55)] ring-1 ring-black/10 sm:rounded-[26px] sm:p-3.5"
            >
                <legend className="sr-only">Tic-tac-toe board</legend>
                <div className="relative grid h-full w-full grid-cols-3 grid-rows-3 gap-2 sm:gap-2.5">
                    {CELL_INDEXES.map((index) => {
                        const cell = board[index];
                        const row = Math.floor(index / 3) + 1;
                        const col = (index % 3) + 1;
                        const playable = playing && interactive && cell === null;
                        const isWinning = winning.has(index);
                        const label = cell
                            ? `Row ${row}, column ${col}: ${cell}`
                            : `Row ${row}, column ${col}: empty${playable && currentPlayer ? `, place ${currentPlayer}` : ""}`;

                        return (
                            <button
                                key={index}
                                data-cell-index={index}
                                ref={(element) => {
                                    cellRefs.current[index] = element;
                                }}
                                type="button"
                                tabIndex={index === cursorIndex ? 0 : -1}
                                aria-label={label}
                                aria-disabled={playable ? undefined : true}
                                onClick={() => {
                                    setCursorIndex(index);
                                    if (playable) {
                                        onMove(index);
                                    }
                                }}
                                onFocus={() => setCursorIndex(index)}
                                onKeyDown={(event) => handleKeyDown(event, index)}
                                className={cx(
                                    "group relative flex aspect-square h-full w-full items-center justify-center rounded-xl transition duration-150 ease-out sm:rounded-2xl",
                                    "focus-visible:z-10 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#fffaf0]",
                                    isWinning ? "bg-[#fadbd5] shadow-[inset_0_0_0_2px_rgba(217,45,32,0.28)]" : "bg-[#fbf5e7]",
                                    playable &&
                                        "cursor-pointer shadow-[0_3px_0_rgba(120,30,20,0.22),0_6px_12px_-6px_rgba(46,31,14,0.35)] hover:-translate-y-0.5 hover:bg-[#fffaf0] hover:shadow-[0_6px_0_rgba(120,30,20,0.2),0_12px_18px_-8px_rgba(46,31,14,0.4)] motion-reduce:hover:translate-y-0",
                                )}
                            >
                                {cell ? (
                                    <span
                                        className={cx(
                                            "token-enter flex h-full w-full items-center justify-center",
                                            cell === "X" ? "text-brand-600" : "text-neutral-800",
                                        )}
                                    >
                                        <MarkIcon mark={cell} className="h-[64%] w-[64%]" />
                                    </span>
                                ) : null}

                                {playable && currentPlayer ? (
                                    <span
                                        aria-hidden="true"
                                        className={cx(
                                            "pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-150 group-hover:opacity-30 group-focus-visible:opacity-30 motion-reduce:transition-none",
                                            currentPlayer === "X" ? "text-brand-600" : "text-neutral-800",
                                        )}
                                    >
                                        <MarkIcon mark={currentPlayer} className="h-[64%] w-[64%]" />
                                    </span>
                                ) : null}
                            </button>
                        );
                    })}

                    {line ? (
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 300 300"
                            preserveAspectRatio="none"
                            className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
                        >
                            <line
                                x1={line.x1}
                                y1={line.y1}
                                x2={line.x2}
                                y2={line.y2}
                                pathLength={1}
                                stroke="#fbf5e7"
                                strokeWidth="14"
                                strokeLinecap="round"
                                opacity="0.86"
                            />
                            <line
                                x1={line.x1}
                                y1={line.y1}
                                x2={line.x2}
                                y2={line.y2}
                                pathLength={1}
                                stroke="currentColor"
                                strokeWidth="8"
                                strokeLinecap="round"
                                className={cx("winning-line", winningStroke)}
                            />
                        </svg>
                    ) : null}
                </div>
            </fieldset>

            <p id={helpId} className="sr-only">
                Use the arrow keys to move between squares and press Enter or Space to place your mark. You can also click or tap a square.
            </p>
        </div>
    );
}
