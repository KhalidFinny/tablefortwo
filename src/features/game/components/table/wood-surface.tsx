import { cx } from "@/shared/utils/cx";

interface WoodSurfaceProps {
    className?: string;
    planks?: number;
    light?: boolean;
}

const TABLE_TONES = ["#bb814d", "#b27845"];
const SIGN_TONES = ["#d7aa73", "#cf9f66"];

export function WoodSurface({ className, planks = 4, light = false }: WoodSurfaceProps) {
    const plankHeight = 400 / planks;
    const tones = light ? SIGN_TONES : TABLE_TONES;
    const lineColor = light ? "#9c6b3f" : "#875530";
    const grainColor = light ? "#a57549" : "#8b5833";
    const rows = Array.from({ length: planks }, (_, index) => ({
        y: index * plankHeight,
        tone: tones[index % 2],
        seam: index > 0,
    }));

    return (
        <svg
            aria-hidden="true"
            preserveAspectRatio="none"
            viewBox="0 0 600 400"
            className={cx("pointer-events-none absolute inset-0 h-full w-full", className)}
        >
            <rect width="600" height="400" fill={light ? "#d2a069" : "#b67c49"} />
            {rows.map((row) => (
                <g key={row.y}>
                    <rect x="0" y={row.y} width="600" height={plankHeight} fill={row.tone} />
                    {row.seam ? <rect x="0" y={row.y - 1.5} width="600" height="3" fill={lineColor} opacity="0.65" /> : null}
                </g>
            ))}
            <g fill="none" stroke={grainColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.42">
                <path d="M24 44 C150 34 280 56 430 42 S560 48 590 36" />
                <path d="M40 108 C150 98 250 118 380 104 S520 110 578 100" />
                <path d="M18 184 C140 174 270 196 400 182 S540 188 588 178" />
                <path d="M34 248 C160 238 250 258 390 244 S530 250 576 240" />
                <path d="M22 326 C144 316 280 338 410 324 S550 330 584 320" />
                <path d="M48 372 C150 362 300 382 450 368 S562 374 592 364" />
            </g>
            <rect width="600" height="24" fill="#ffffff" opacity="0.08" />
        </svg>
    );
}
