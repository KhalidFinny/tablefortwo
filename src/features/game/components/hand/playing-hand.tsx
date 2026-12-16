import type { RefObject } from "react";
import type { Mark } from "../../lib/game-types";

interface PlayingHandProps {
    mark: Mark;
    showToken: boolean;
    handRef: RefObject<HTMLDivElement | null>;
}

const SKIN = "#e9b58d";
const SKIN_SHADE = "#dfa47a";
const SKIN_LINE = "#c98b62";

export function PlayingHand({ mark, showToken, handRef }: PlayingHandProps) {
    const sleeve = mark === "X" ? "#d92d20" : "#27303f";
    const sleeveShade = mark === "X" ? "#b42318" : "#1b2230";

    return (
        <div
            ref={handRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-30 w-[clamp(92px,30vw,132px)] opacity-0 will-change-transform"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 200 130"
                className="h-auto w-full overflow-visible drop-shadow-[0_8px_10px_rgba(30,18,8,0.3)]"
            >
                <defs>
                    <filter id="hand-piece-shadow" x="-40%" y="-40%" width="180%" height="180%">
                        <feDropShadow dx="1.5" dy="2.5" stdDeviation="1.8" floodColor="#1b120a" floodOpacity="0.4" />
                    </filter>
                </defs>
                <rect x="0" y="34" width="66" height="62" rx="16" fill={sleeve} />
                <rect x="48" y="34" width="14" height="62" fill={sleeveShade} />
                <rect x="44" y="38" width="5" height="54" rx="2.5" fill="#ffffff" opacity="0.16" />

                <path d="M54 44 C66 28 100 24 122 34 C138 42 144 58 138 72 C132 88 112 100 90 99 C72 98 60 88 54 76 Z" fill={SKIN} />
                <path d="M74 40 C78 22 98 12 116 18 C130 22 132 38 120 46 C110 52 94 46 84 50 Z" fill={SKIN_SHADE} />

                {showToken ? (
                    <g filter="url(#hand-piece-shadow)">
                        {mark === "X" ? (
                            <>
                                <path d="M71 36 L129 94 M129 36 L71 94" stroke="#fbf5e7" strokeWidth="24" strokeLinecap="round" />
                                <path d="M71 36 L129 94 M129 36 L71 94" stroke="#d92d20" strokeWidth="16" strokeLinecap="round" />
                            </>
                        ) : (
                            <>
                                <circle cx="100" cy="65" r="24" fill="none" stroke="#fbf5e7" strokeWidth="22" />
                                <circle cx="100" cy="65" r="24" fill="none" stroke="#27303f" strokeWidth="14" />
                            </>
                        )}
                    </g>
                ) : null}

                <g fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.2">
                    <rect x="108" y="35" width="44" height="14" rx="7" transform="rotate(8 130 42)" />
                    <rect x="114" y="50" width="46" height="14" rx="7" transform="rotate(3 137 57)" />
                    <rect x="114" y="64" width="44" height="14" rx="7" transform="rotate(-2 136 71)" />
                    <rect x="106" y="77" width="40" height="14" rx="7" transform="rotate(-10 126 84)" />
                </g>

                <path d="M66 54 C76 46 92 44 104 48" fill="none" stroke={SKIN_LINE} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
            </svg>
        </div>
    );
}
