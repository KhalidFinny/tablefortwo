import type { RefObject } from "react";
import { cx } from "@/shared/utils/cx";
import type { Mark } from "../../lib/game-types";
import { PieceShape } from "../board/piece-shape";
import { WoodSurface } from "./wood-surface";

const PILE_LAYOUTS: Record<Mark, readonly string[]> = {
    X: [
        "top-[29%] left-[14%] rotate-[-6deg]",
        "top-[4%] left-[4%] rotate-[-17deg]",
        "top-[7%] right-[4%] rotate-[21deg]",
        "bottom-[16%] left-[3%] rotate-[15deg]",
        "bottom-[4%] right-[5%] rotate-[-19deg]",
    ],
    O: [
        "top-[28%] left-[12%] rotate-[7deg]",
        "top-[6%] left-[6%] rotate-[-14deg]",
        "top-[9%] right-[5%] rotate-[18deg]",
        "bottom-[8%] right-[6%] rotate-[-16deg]",
    ],
};

function Piece({ mark, layout }: { mark: Mark; layout: string }) {
    return (
        <span
            data-piece-mark={mark}
            className={cx(
                "pointer-events-none absolute flex aspect-square w-[74%] items-center justify-center drop-shadow-[0_2px_2px_rgba(50,30,10,0.38)]",
                layout,
            )}
        >
            <PieceShape mark={mark} className={cx("h-full w-full", mark === "X" ? "text-brand-600" : "text-neutral-800")} />
        </span>
    );
}

function TokenCompartment({ mark, remaining, slotRef }: { mark: Mark; remaining: number; slotRef: RefObject<HTMLDivElement | null> }) {
    const layouts = PILE_LAYOUTS[mark].slice(0, Math.max(0, remaining));

    return (
        <div
            ref={slotRef}
            data-piece-compartment={mark}
            className="relative flex-1 overflow-hidden rounded-lg bg-[#f0e0bd] shadow-[inset_0_2px_5px_rgba(60,40,20,0.35)]"
        >
            {layouts.map((layout) => (
                <Piece key={layout} mark={mark} layout={layout} />
            ))}
        </div>
    );
}

interface TokenBoxProps {
    slotRefs: Record<Mark, RefObject<HTMLDivElement | null>>;
    remaining: Record<Mark, number>;
}

export function TokenBox({ slotRefs, remaining }: TokenBoxProps) {
    return (
        <div
            aria-hidden="true"
            className="relative h-full w-full overflow-hidden rounded-xl border-[3px] border-[#7c4c2a] bg-[#9c6439] shadow-[0_10px_18px_-10px_rgba(35,24,12,0.55)]"
        >
            <WoodSurface planks={2} />
            <div className="relative z-10 flex h-full flex-col gap-1 p-1 sm:gap-1.5 sm:p-1.5">
                <TokenCompartment mark="X" remaining={remaining.X} slotRef={slotRefs.X} />
                <TokenCompartment mark="O" remaining={remaining.O} slotRef={slotRefs.O} />
            </div>
        </div>
    );
}
