"use client";

import { useEffect, useRef } from "react";
import type { Board, GameStatus, Mark, Scores } from "../../lib/game-types";
import { GameBoard } from "../board/game-board";
import { PlayingHand } from "../hand/playing-hand";
import { ParkGround } from "./park-ground";
import { TableScoreboard } from "./table-scoreboard";
import { TokenBox } from "./token-box";
import { WoodSurface } from "./wood-surface";

export interface TablePlacement {
    id: number;
    mark: Mark;
    index: number;
}

interface GameStageProps {
    board: Board;
    status: GameStatus;
    scores: Scores;
    placement: TablePlacement | null;
    interactive: boolean;
    reducedMotion: boolean;
    onMove: (index: number) => void;
    onPlaced: (id: number) => void;
    onPlacementDone: (id: number) => void;
    onResetScores: () => void;
}

const HAND_DURATION = 780;
const PLACE_AT = 0.68;

export function GameStage({
    board,
    status,
    scores,
    placement,
    interactive,
    reducedMotion,
    onMove,
    onPlaced,
    onPlacementDone,
    onResetScores,
}: GameStageProps) {
    const playAreaRef = useRef<HTMLDivElement>(null);
    const handRef = useRef<HTMLDivElement>(null);
    const xSlotRef = useRef<HTMLDivElement>(null);
    const oSlotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!placement) {
            return;
        }
        const hand = handRef.current;
        const playArea = playAreaRef.current;
        const slot = placement.mark === "X" ? xSlotRef.current : oSlotRef.current;
        const cell = playArea?.querySelector<HTMLElement>(`[data-cell-index="${placement.index}"]`) ?? null;

        if (reducedMotion || !hand || !playArea || !slot || !cell) {
            onPlaced(placement.id);
            onPlacementDone(placement.id);
            return;
        }

        const areaRect = playArea.getBoundingClientRect();
        const slotRect = slot.getBoundingClientRect();
        const cellRect = cell.getBoundingClientRect();
        const startX = slotRect.left + slotRect.width / 2 - areaRect.left;
        const startY = slotRect.top + slotRect.height / 2 - areaRect.top;
        const endX = cellRect.left + cellRect.width / 2 - areaRect.left;
        const endY = cellRect.top + cellRect.height / 2 - areaRect.top;

        const animation = hand.animate(
            [
                {
                    transform: `translate(${startX}px, ${startY}px) translate(-50%, -50%) scale(0.86) rotate(-8deg)`,
                    opacity: 0,
                    offset: 0,
                },
                {
                    transform: `translate(${startX}px, ${startY}px) translate(-50%, -50%) scale(1) rotate(-3deg)`,
                    opacity: 1,
                    offset: 0.14,
                },
                {
                    transform: `translate(${startX + 4}px, ${startY - 8}px) translate(-50%, -50%) scale(1.04) rotate(0deg)`,
                    opacity: 1,
                    offset: 0.24,
                },
                {
                    transform: `translate(${endX}px, ${endY}px) translate(-50%, -50%) scale(1) rotate(0deg)`,
                    opacity: 1,
                    offset: 0.64,
                },
                {
                    transform: `translate(${endX}px, ${endY}px) translate(-50%, -50%) scale(0.92) rotate(0deg)`,
                    opacity: 1,
                    offset: 0.72,
                },
                {
                    transform: `translate(${endX}px, ${endY}px) translate(-50%, -50%) scale(1) rotate(0deg)`,
                    opacity: 1,
                    offset: 0.78,
                },
                {
                    transform: `translate(${startX}px, ${startY}px) translate(-50%, -50%) scale(0.94) rotate(-4deg)`,
                    opacity: 0.95,
                    offset: 0.93,
                },
                {
                    transform: `translate(${startX}px, ${startY}px) translate(-50%, -50%) scale(0.86) rotate(-8deg)`,
                    opacity: 0,
                    offset: 1,
                },
            ],
            { duration: HAND_DURATION, easing: "ease-in-out", fill: "both" },
        );

        const placeTimer = window.setTimeout(() => onPlaced(placement.id), Math.round(HAND_DURATION * PLACE_AT));
        const doneTimer = window.setTimeout(() => onPlacementDone(placement.id), HAND_DURATION + 50);

        return () => {
            window.clearTimeout(placeTimer);
            window.clearTimeout(doneTimer);
            animation.cancel();
        };
    }, [placement, reducedMotion, onPlaced, onPlacementDone]);

    const slotRefs = { X: xSlotRef, O: oSlotRef };
    const showHandToken = placement ? board[placement.index] === null : false;
    const taken: Record<Mark, number> = { X: 0, O: 0 };
    for (const cell of board) {
        if (cell) {
            taken[cell] += 1;
        }
    }
    const reservedMark = placement && showHandToken ? placement.mark : null;
    const remaining: Record<Mark, number> = {
        X: Math.max(0, 5 - taken.X - (reservedMark === "X" ? 1 : 0)),
        O: Math.max(0, 4 - taken.O - (reservedMark === "O" ? 1 : 0)),
    };

    return (
        <div className="relative h-full w-full overflow-hidden bg-[#7ba763]">
            <ParkGround />

            <div className="relative z-10 flex h-full w-full items-center justify-center px-3 pt-[124px] pb-[58px] sm:px-5 sm:pt-[136px] sm:pb-[64px] lg:pt-[144px]">
                <div className="relative w-[min(100%,64vh,580px)]">
                    <div
                        aria-hidden="true"
                        className="relative mx-auto mb-1.5 h-4 w-[88%] overflow-hidden rounded-full border-[3px] border-[#c42a1d] bg-[#a9703f] shadow-[0_10px_16px_-10px_rgba(25,40,16,0.55)] sm:mb-2 sm:h-5"
                    >
                        <WoodSurface planks={1} />
                    </div>

                    <div className="relative rounded-[24px] border-[5px] border-[#d92d20] bg-[#b67c49] p-2.5 shadow-[0_28px_52px_-18px_rgba(20,38,15,0.58)] sm:rounded-[28px] sm:p-3.5 lg:p-4">
                        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[19px] sm:rounded-[23px]">
                            <WoodSurface planks={5} />
                            <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_2px_0_rgba(255,255,255,0.14),inset_0_-4px_10px_rgba(60,30,12,0.22)]" />
                        </div>

                        <div className="relative z-10">
                            <TableScoreboard scores={scores} onResetScores={onResetScores} />

                            <div
                                ref={playAreaRef}
                                className="relative mt-2 grid grid-cols-[minmax(72px,25%)_minmax(0,1fr)] items-stretch gap-2 sm:mt-3 md:grid-cols-[minmax(88px,22%)_minmax(0,1fr)] md:gap-3.5"
                            >
                                <TokenBox slotRefs={slotRefs} remaining={remaining} />
                                <div className="aspect-square min-w-0">
                                    <GameBoard board={board} status={status} interactive={interactive} onMove={onMove} />
                                </div>
                                {placement && !reducedMotion ? (
                                    <PlayingHand mark={placement.mark} showToken={showHandToken} handRef={handRef} />
                                ) : null}
                            </div>
                        </div>
                    </div>

                    <div
                        aria-hidden="true"
                        className="relative mx-auto mt-1.5 h-4 w-[88%] overflow-hidden rounded-full border-[3px] border-[#c42a1d] bg-[#a9703f] shadow-[0_10px_16px_-10px_rgba(25,40,16,0.55)] sm:mt-2 sm:h-5"
                    >
                        <WoodSurface planks={1} />
                    </div>
                </div>
            </div>
        </div>
    );
}
