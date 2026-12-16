import { RefreshCcw01 } from "@untitledui/icons";
import { Button } from "@/shared/components/base/buttons/button";
import type { Scores } from "../../lib/game-types";

interface TableScoreboardProps {
    scores: Scores;
    onResetScores: () => void;
}

export function TableScoreboard({ scores, onResetScores }: TableScoreboardProps) {
    return (
        <section
            aria-label="Scoreboard"
            className="relative rounded-xl border-2 border-[#8a5a32] bg-[#f5e7c9] px-2 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-2px_0_rgba(123,78,42,0.16)] md:px-4 md:py-2"
        >
            <dl className="grid grid-cols-3 divide-x-2 divide-[#d9c39e]">
                <div className="flex flex-col items-center justify-center gap-0.5 px-2 md:px-4">
                    <dt className="text-xs font-semibold tracking-wide text-[#6b4528] uppercase md:text-sm">Win</dt>
                    <dd className="text-2xl leading-8 font-semibold tabular-nums text-[#2f1d10] md:text-4xl md:leading-10">
                        {scores.wins}
                    </dd>
                </div>
                <div className="flex flex-col items-center justify-center gap-0.5 px-2 md:px-4">
                    <dt className="text-xs font-semibold tracking-wide text-[#6b4528] uppercase md:text-sm">Loss</dt>
                    <dd className="text-2xl leading-8 font-semibold tabular-nums text-[#2f1d10] md:text-4xl md:leading-10">
                        {scores.losses}
                    </dd>
                </div>
                <div className="flex flex-col items-center justify-center gap-0.5 px-2 md:px-4">
                    <dt className="text-xs font-semibold tracking-wide text-[#6b4528] uppercase md:text-sm">Draw</dt>
                    <dd className="text-2xl leading-8 font-semibold tabular-nums text-[#2f1d10] md:text-4xl md:leading-10">
                        {scores.draws}
                    </dd>
                </div>
            </dl>
            <span title="Reset scores" className="absolute top-1/2 right-1.5 -translate-y-1/2">
                <Button
                    color="tertiary"
                    size="xs"
                    iconLeading={RefreshCcw01}
                    onClick={onResetScores}
                    aria-label="Reset scores"
                    className="text-[#8a6844] opacity-70 hover:bg-[#ead7b3] hover:text-[#3b2414] hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-[#2b1a0e] data-icon-only:!p-1.5 *:data-icon:size-3.5"
                />
            </span>
        </section>
    );
}
