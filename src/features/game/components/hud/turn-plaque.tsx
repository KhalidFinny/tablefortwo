import { Badge } from "@/shared/components/base/badges/badges";
import { cx } from "@/shared/utils/cx";
import type { GameState, Mark } from "../../lib/game-types";
import { MarkChip } from "../board/mark-chip";
import { WoodSurface } from "../table/wood-surface";

function getHeadline(state: GameState, playerMark: Mark): string {
    if (state.status.kind === "won") {
        if (state.status.winner === playerMark) {
            return state.champion ? "You take the table!" : "You win!";
        }
        return state.champion ? "Opponent takes the table!" : "Opponent wins!";
    }
    if (state.status.kind === "draw") {
        return "It's a draw.";
    }
    return state.status.currentPlayer === playerMark ? "Your turn" : "Opponent's turn";
}

function getStreakBadge(state: GameState, playerMark: Mark): string | null {
    if (state.champion || !state.streak) {
        return null;
    }
    const who = state.streak.mark === playerMark ? "You" : "Opponent";
    return `${who} · ${state.streak.count} in a row`;
}

interface TurnPlaqueProps {
    state: GameState;
    playerMark: Mark;
}

export function TurnPlaque({ state, playerMark }: TurnPlaqueProps) {
    const headline = getHeadline(state, playerMark);
    const activeMark =
        state.status.kind === "won" ? state.status.winner : state.status.kind === "playing" ? state.status.currentPlayer : null;
    const streakBadge = getStreakBadge(state, playerMark);

    return (
        <section
            aria-label="Turn and result"
            className="pointer-events-none relative mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border-2 border-[#7a4a26] shadow-[0_14px_28px_-14px_rgba(18,28,12,0.65)]"
        >
            <WoodSurface light planks={3} />
            <span aria-hidden="true" className="absolute top-2 left-2.5 z-10 size-1.5 rounded-full bg-[#5f3a1f] shadow-xs" />
            <span aria-hidden="true" className="absolute top-2 right-2.5 z-10 size-1.5 rounded-full bg-[#5f3a1f] shadow-xs" />

            <div className="relative z-10 flex items-center justify-between gap-2.5 px-3.5 py-2.5 sm:px-4">
                <div className="flex min-w-0 items-center gap-2.5">
                    {activeMark ? (
                        <MarkChip mark={activeMark} size="md" className="size-9 rounded-lg text-base shadow-xs" />
                    ) : (
                        <span
                            aria-hidden="true"
                            className={cx(
                                "inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#fbf5e7]",
                                "text-base font-semibold leading-none text-[#6b4a2f] shadow-xs",
                            )}
                        >
                            =
                        </span>
                    )}
                    <h1 className="text-base leading-6 font-semibold tracking-tight text-[#2b1a0e] sm:text-xl sm:leading-7">{headline}</h1>
                </div>
                {streakBadge ? (
                    <Badge type="pill-color" color="gray" size="sm" className="bg-[#f5e7c9] text-[#4a2e1a] ring-[#8a5a32]">
                        {streakBadge}
                    </Badge>
                ) : null}
            </div>
        </section>
    );
}
