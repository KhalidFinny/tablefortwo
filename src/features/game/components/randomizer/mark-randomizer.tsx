"use client";

import { useEffect, useState } from "react";
import { cx } from "@/shared/utils/cx";
import type { Mark } from "../../lib/game-types";
import { MarkIcon } from "../board/mark-icon";
import { WoodSurface } from "../table/wood-surface";

const ROLL_DELAYS = [70, 85, 105, 130, 165, 210, 260] as const;
const REVEAL_HOLD = 520;
const FADE_OUT = 170;

interface MarkRandomizerProps {
    mark: Mark;
    reducedMotion: boolean;
    onTick?: (step: number) => void;
    onReveal?: (mark: Mark) => void;
    onDone: () => void;
}

type Phase = "rolling" | "revealed" | "leaving";

export function MarkRandomizer({ mark, reducedMotion, onTick, onReveal, onDone }: MarkRandomizerProps) {
    const [shownMark, setShownMark] = useState<Mark>(mark === "X" ? "O" : "X");
    const [phase, setPhase] = useState<Phase>("rolling");

    useEffect(() => {
        if (reducedMotion) {
            onDone();
            return;
        }
        const timers: number[] = [];
        let current: Mark = mark === "X" ? "O" : "X";
        let total = 0;

        ROLL_DELAYS.forEach((delay, index) => {
            total += delay;
            timers.push(
                window.setTimeout(() => {
                    current = current === "X" ? "O" : "X";
                    setShownMark(current);
                    onTick?.(index);
                    if (index === ROLL_DELAYS.length - 1) {
                        setPhase("revealed");
                        onReveal?.(mark);
                    }
                }, total),
            );
        });

        timers.push(window.setTimeout(() => setPhase("leaving"), total + REVEAL_HOLD));
        timers.push(window.setTimeout(() => onDone(), total + REVEAL_HOLD + FADE_OUT));

        return () => {
            for (const timer of timers) {
                window.clearTimeout(timer);
            }
        };
    }, [mark, reducedMotion, onTick, onReveal, onDone]);

    const settled = phase === "revealed";

    return (
        <div
            data-mark-randomizer=""
            tabIndex={-1}
            className={cx(
                "fixed inset-0 z-50 flex items-center justify-center bg-[#172a18]/74 px-5 outline-none transition-opacity duration-[170ms] ease-out",
                phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100",
            )}
        >
            <div className="w-full max-w-[320px] sm:max-w-[340px]">
                <section
                    aria-label="Your mark"
                    className="relative overflow-hidden rounded-[26px] border-[5px] border-[#d92d20] p-4 pt-5 shadow-[0_28px_54px_-18px_rgba(8,18,8,0.8)] sm:p-5 sm:pt-6"
                >
                    <WoodSurface light planks={3} />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[21px] shadow-[inset_0_2px_0_rgba(255,255,255,0.25),inset_0_-4px_10px_rgba(90,55,25,0.18)]"
                    />

                    <div className="relative z-10 flex flex-col items-center gap-3">
                        <p className="text-xs font-semibold tracking-[0.18em] text-[#4a2e1a] uppercase">Your mark</p>

                        <div aria-hidden="true" className="flex items-center gap-3">
                            {(["X", "O"] as const).map((item) => {
                                const active = shownMark === item;
                                return (
                                    <span
                                        key={item}
                                        data-randomizer-mark={item}
                                        data-active={active ? "true" : "false"}
                                        className={cx(
                                            "flex size-24 items-center justify-center rounded-2xl border-2 transition-all duration-150 ease-out sm:size-28",
                                            active
                                                ? cx(
                                                      "border-[#d92d20] bg-[#fffaf0] shadow-[0_8px_0_rgba(120,30,20,0.25),0_16px_24px_-12px_rgba(46,31,14,0.45)]",
                                                      settled ? "scale-110" : "scale-105",
                                                  )
                                                : "scale-95 border-[#b0875b] bg-[#f5e7c9] opacity-55",
                                        )}
                                    >
                                        <MarkIcon
                                            mark={item}
                                            className={cx(
                                                "h-[64%] w-[64%] transition-transform duration-150",
                                                active ? "scale-100" : "scale-90",
                                                item === "X" ? "text-brand-600" : "text-neutral-800",
                                            )}
                                        />
                                    </span>
                                );
                            })}
                        </div>

                        <p
                            role="status"
                            aria-live="polite"
                            aria-atomic="true"
                            className="min-h-6 text-lg leading-6 font-semibold tracking-tight text-[#2b1a0e]"
                        >
                            {settled ? `You are ${mark}` : "Randomizing your mark…"}
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}
