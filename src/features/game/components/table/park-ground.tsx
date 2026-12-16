const GROUND_FLOWERS = [
    { x: 96, y: 150, scale: 1, kind: "red" },
    { x: 168, y: 208, scale: 0.82, kind: "white" },
    { x: 66, y: 270, scale: 0.9, kind: "red" },
    { x: 220, y: 310, scale: 1.05, kind: "white" },
    { x: 132, y: 398, scale: 0.8, kind: "red" },
    { x: 286, y: 462, scale: 0.95, kind: "red" },
    { x: 78, y: 546, scale: 1, kind: "white" },
    { x: 206, y: 606, scale: 0.86, kind: "red" },
    { x: 312, y: 704, scale: 1.02, kind: "white" },
    { x: 104, y: 760, scale: 0.95, kind: "red" },
    { x: 216, y: 826, scale: 0.82, kind: "white" },
    { x: 54, y: 846, scale: 0.9, kind: "red" },
    { x: 1340, y: 144, scale: 1, kind: "red" },
    { x: 1268, y: 202, scale: 0.82, kind: "white" },
    { x: 1372, y: 264, scale: 0.9, kind: "red" },
    { x: 1214, y: 314, scale: 1.05, kind: "white" },
    { x: 1304, y: 404, scale: 0.8, kind: "red" },
    { x: 1154, y: 466, scale: 0.95, kind: "red" },
    { x: 1360, y: 552, scale: 1, kind: "white" },
    { x: 1232, y: 610, scale: 0.86, kind: "red" },
    { x: 1128, y: 706, scale: 1.02, kind: "white" },
    { x: 1336, y: 762, scale: 0.95, kind: "red" },
    { x: 1224, y: 828, scale: 0.82, kind: "white" },
    { x: 1388, y: 846, scale: 0.9, kind: "red" },
    { x: 486, y: 58, scale: 0.72, kind: "white" },
    { x: 956, y: 54, scale: 0.78, kind: "red" },
    { x: 430, y: 862, scale: 0.78, kind: "white" },
    { x: 1006, y: 854, scale: 0.74, kind: "red" },
];

const CLOVERS = [
    { x: 52, y: 420 },
    { x: 260, y: 232 },
    { x: 322, y: 574 },
    { x: 172, y: 682 },
    { x: 244, y: 790 },
    { x: 1386, y: 424 },
    { x: 1178, y: 234 },
    { x: 1114, y: 576 },
    { x: 1268, y: 684 },
    { x: 1196, y: 792 },
    { x: 360, y: 92 },
    { x: 1090, y: 94 },
];

function GroundFlower({ x, y, scale, kind }: { x: number; y: number; scale: number; kind: string }) {
    const petals = kind === "red" ? "#d92d20" : "#fbf5e7";
    return (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <ellipse cx="-11" cy="10" rx="18" ry="8" fill="#4c8352" transform="rotate(-28 -11 10)" />
            <ellipse cx="12" cy="9" rx="18" ry="8" fill="#548d58" transform="rotate(24 12 9)" />
            <circle cx="0" cy="-10" r="8" fill={petals} />
            <circle cx="10" cy="-3" r="8" fill={petals} />
            <circle cx="6" cy="9" r="8" fill={petals} />
            <circle cx="-6" cy="9" r="8" fill={petals} />
            <circle cx="-10" cy="-3" r="8" fill={petals} />
            <circle cx="0" cy="0" r="5.5" fill="#fde7b0" />
        </g>
    );
}

const MOWING_STRIPES = [0, 180, 360, 540, 720, 900, 1080, 1260].map((x) => ({ x, light: (x / 180) % 2 === 0 }));

function CloverPatch({ x, y }: { x: number; y: number }) {
    return (
        <g transform={`translate(${x} ${y})`} fill="#5f9654">
            <circle cx="-10" cy="-4" r="7.5" />
            <circle cx="1" cy="-9" r="7.5" />
            <circle cx="9" cy="0" r="7.5" />
            <circle cx="0" cy="1" r="3" fill="#46744c" />
        </g>
    );
}

export function ParkGround() {
    return (
        <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full select-none"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
        >
            <defs>
                <pattern id="ground-grass" width="104" height="78" patternUnits="userSpaceOnUse">
                    <path
                        d="M14 58 L19 42 L24 58 M21 58 L26 47 M62 30 L66 16 L70 30 M67 30 L72 20 M42 70 L45 60 M88 64 L92 52"
                        fill="none"
                        stroke="#5b8a4c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </pattern>
                <pattern id="ground-clover-dots" width="220" height="190" patternUnits="userSpaceOnUse">
                    <circle cx="42" cy="48" r="3.5" fill="#689d5a" />
                    <circle cx="52" cy="42" r="3.5" fill="#689d5a" />
                    <circle cx="48" cy="54" r="3.5" fill="#689d5a" />
                    <circle cx="162" cy="138" r="3" fill="#5f9352" />
                    <circle cx="171" cy="132" r="3" fill="#5f9352" />
                    <circle cx="166" cy="144" r="3" fill="#5f9352" />
                </pattern>
            </defs>

            <rect width="1440" height="900" fill="#7ba763" />
            {MOWING_STRIPES.map((stripe) => (
                <rect
                    key={stripe.x}
                    x={stripe.x}
                    y="0"
                    width="180"
                    height="900"
                    fill={stripe.light ? "#ffffff" : "#2f5b2e"}
                    opacity={stripe.light ? 0.045 : 0.035}
                />
            ))}
            <rect width="1440" height="900" fill="url(#ground-grass)" opacity="0.5" />
            <rect width="1440" height="900" fill="url(#ground-clover-dots)" opacity="0.55" />

            <g fill="#2f4d28" opacity="0.12">
                <ellipse cx="86" cy="92" rx="250" ry="190" />
                <circle cx="238" cy="66" r="118" />
                <circle cx="52" cy="240" r="126" />
                <ellipse cx="1366" cy="806" rx="270" ry="190" />
                <circle cx="1196" cy="858" r="120" />
                <circle cx="1392" cy="628" r="122" />
                <ellipse cx="1320" cy="80" rx="180" ry="118" />
                <ellipse cx="120" cy="838" rx="190" ry="104" />
            </g>
            <g fill="#e9f3d8" opacity="0.08">
                <circle cx="330" cy="170" r="54" />
                <circle cx="392" cy="228" r="34" />
                <circle cx="1112" cy="700" r="58" />
                <circle cx="1044" cy="758" r="36" />
            </g>

            {CLOVERS.map((clover) => (
                <CloverPatch key={`${clover.x}-${clover.y}`} {...clover} />
            ))}
            {GROUND_FLOWERS.map((flower) => (
                <GroundFlower key={`${flower.x}-${flower.y}`} {...flower} />
            ))}
        </svg>
    );
}
