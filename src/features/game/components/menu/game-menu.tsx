"use client";

import { CpuChip01, Play, Users01, VolumeMax, VolumeX } from "@untitledui/icons";
import { type ComponentType, type SVGProps, useEffect, useRef } from "react";
import { Button } from "@/shared/components/base/buttons/button";
import { cx } from "@/shared/utils/cx";
import type { Difficulty, Opponent } from "../../lib/game-types";
import { GAME_CREAM_BUTTON, GAME_PRIMARY_BUTTON } from "../../styles/game-button-styles";
import { WoodSurface } from "../table/wood-surface";

interface GameMenuProps {
    open: boolean;
    hasStarted: boolean;
    opponent: Opponent;
    difficulty: Difficulty;
    muted: boolean;
    onOpponentChange: (opponent: Opponent) => void;
    onDifficultyChange: (difficulty: Difficulty) => void;
    onToggleMute: () => void;
    onPlayGame: () => void;
    onResume: () => void;
}

const FOCUS_RING = "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2b1a0e]";
const OPTION_SELECTED = "border-[#d92d20] bg-[#fbe4da] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_2px_0_rgba(120,30,20,0.24)]";
const OPTION_REST = "border-[#b0875b] bg-[#f5e7c9] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-[#efdcb8]";

interface ModeOptionProps {
    value: Opponent;
    title: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    selected: boolean;
    onSelect: (opponent: Opponent) => void;
}

function ModeOption({ value, title, icon: Icon, selected, onSelect }: ModeOptionProps) {
    return (
        <label className="block h-full cursor-pointer">
            <input
                type="radio"
                name="opponent"
                value={value}
                checked={selected}
                onChange={() => onSelect(value)}
                className="peer sr-only"
            />
            <span
                className={cx(
                    "flex h-full flex-col items-center justify-center gap-2 rounded-xl border-2 px-2.5 py-3 transition-colors",
                    FOCUS_RING,
                    selected ? OPTION_SELECTED : OPTION_REST,
                )}
            >
                <Icon className="size-5 shrink-0 text-[#6b4528]" aria-hidden="true" />
                <span className="text-center text-sm leading-5 font-semibold text-[#2b1a0e]">{title}</span>
            </span>
        </label>
    );
}

interface DifficultyOptionProps {
    value: Difficulty;
    title: string;
    selected: boolean;
    disabled: boolean;
    onSelect: (difficulty: Difficulty) => void;
}

function DifficultyOption({ value, title, selected, disabled, onSelect }: DifficultyOptionProps) {
    return (
        <label className={cx("block h-full", disabled ? "cursor-not-allowed" : "cursor-pointer")}>
            <input
                type="radio"
                name="difficulty"
                value={value}
                checked={selected}
                disabled={disabled}
                onChange={() => onSelect(value)}
                className="peer sr-only"
            />
            <span
                aria-disabled={disabled ? true : undefined}
                className={cx(
                    "flex h-full items-center justify-center rounded-xl border-2 px-3 py-2.5 text-sm font-semibold transition-colors",
                    disabled
                        ? "border-[#c9b48f] bg-[#eadfc6] text-[#5c4630]"
                        : cx("text-[#2b1a0e]", FOCUS_RING, selected ? OPTION_SELECTED : OPTION_REST),
                )}
            >
                {title}
            </span>
        </label>
    );
}

export function GameMenu({
    open,
    hasStarted,
    opponent,
    difficulty,
    muted,
    onOpponentChange,
    onDifficultyChange,
    onToggleMute,
    onPlayGame,
    onResume,
}: GameMenuProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const openRef = useRef(open);
    const hasStartedRef = useRef(hasStarted);
    const onResumeRef = useRef(onResume);
    openRef.current = open;
    hasStartedRef.current = hasStarted;
    onResumeRef.current = onResume;

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) {
            return;
        }
        const focusPlay = () => {
            dialog.scrollTop = 0;
            dialog.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
        };
        const handleCancel = (event: Event) => {
            event.preventDefault();
            if (hasStartedRef.current) {
                onResumeRef.current();
            }
        };
        const handleClose = () => {
            if (!openRef.current) {
                return;
            }
            if (hasStartedRef.current) {
                onResumeRef.current();
                return;
            }
            dialog.showModal();
            focusPlay();
        };
        dialog.addEventListener("cancel", handleCancel);
        dialog.addEventListener("close", handleClose);
        return () => {
            dialog.removeEventListener("cancel", handleCancel);
            dialog.removeEventListener("close", handleClose);
        };
    }, []);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) {
            return;
        }
        if (open) {
            if (!dialog.open) {
                dialog.showModal();
            }
            dialog.scrollTop = 0;
            dialog.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
        } else if (dialog.open) {
            dialog.close();
        }
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="game-menu-title"
            className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-transparent p-0 backdrop:bg-transparent"
        >
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[#172a18]/86" />

            <div className="relative z-10 flex min-h-full items-center justify-center px-4 py-8">
                <div className="w-full max-w-[460px]">
                    <div className="relative z-20 mx-auto -mb-5 flex w-fit items-center gap-2.5 overflow-hidden rounded-xl border-2 border-[#7a4a26] px-4 py-2.5 shadow-[0_10px_22px_-10px_rgba(8,18,8,0.75)]">
                        <WoodSurface light planks={2} />
                        <span aria-hidden="true" className="absolute top-2 left-2.5 z-10 size-1.5 rounded-full bg-[#5f3a1f]" />
                        <span aria-hidden="true" className="absolute top-2 right-2.5 z-10 size-1.5 rounded-full bg-[#5f3a1f]" />
                        <div className="relative z-10 flex items-center gap-2.5 px-2">
                            <span
                                aria-hidden="true"
                                className="flex size-8 items-center justify-center rounded-lg bg-brand-solid text-xs font-bold text-white shadow-[0_2px_0_rgba(120,30,20,0.4)]"
                            >
                                XO
                            </span>
                            <h1 id="game-menu-title" className="text-lg leading-6 font-semibold text-[#2b1a0e]">
                                Table for Two
                            </h1>
                        </div>
                    </div>

                    <section
                        aria-label="Game setup"
                        className="relative overflow-hidden rounded-[26px] border-[5px] border-[#d92d20] p-3 pt-9 shadow-[0_28px_54px_-18px_rgba(8,18,8,0.8)] sm:p-4 sm:pt-10"
                    >
                        <WoodSurface light planks={5} />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[21px] shadow-[inset_0_2px_0_rgba(255,255,255,0.25),inset_0_-4px_10px_rgba(90,55,25,0.18)]"
                        />

                        <div className="relative z-10">
                            <fieldset>
                                <legend className="text-sm font-semibold text-[#3f2816]">Mode</legend>
                                <div className="mt-2 grid grid-cols-2 gap-2.5">
                                    <ModeOption
                                        value="friend"
                                        title="Player vs Player"
                                        icon={Users01}
                                        selected={opponent === "friend"}
                                        onSelect={onOpponentChange}
                                    />
                                    <ModeOption
                                        value="computer"
                                        title="Player vs Computer"
                                        icon={CpuChip01}
                                        selected={opponent === "computer"}
                                        onSelect={onOpponentChange}
                                    />
                                </div>
                            </fieldset>

                            <fieldset className="mt-4">
                                <legend className="text-sm font-semibold text-[#3f2816]">Difficulty</legend>
                                <div className="mt-2 grid grid-cols-2 gap-2.5">
                                    <DifficultyOption
                                        value="easy"
                                        title="Easy"
                                        selected={difficulty === "easy"}
                                        disabled={opponent !== "computer"}
                                        onSelect={onDifficultyChange}
                                    />
                                    <DifficultyOption
                                        value="sharp"
                                        title="Sharp"
                                        selected={difficulty === "sharp"}
                                        disabled={opponent !== "computer"}
                                        onSelect={onDifficultyChange}
                                    />
                                </div>
                            </fieldset>

                            <div className="mt-5 flex flex-col gap-2.5">
                                <Button
                                    color="primary"
                                    size="xl"
                                    iconLeading={Play}
                                    onClick={onPlayGame}
                                    className={cx(GAME_PRIMARY_BUTTON, "w-full")}
                                >
                                    Play Game
                                </Button>
                                {hasStarted ? (
                                    <Button color="secondary" size="lg" onClick={onResume} className={cx(GAME_CREAM_BUTTON, "w-full")}>
                                        Resume game
                                    </Button>
                                ) : null}
                            </div>
                        </div>
                    </section>
                </div>
                <div className="absolute top-4 right-4">
                    <Button
                        color="secondary"
                        size="lg"
                        iconLeading={muted ? VolumeX : VolumeMax}
                        onClick={onToggleMute}
                        aria-label={muted ? "Unmute sound" : "Mute sound"}
                        aria-pressed={muted}
                        className={GAME_CREAM_BUTTON}
                    />
                </div>
            </div>
        </dialog>
    );
}
