import type { Mark } from "../../lib/game-types";

interface PieceShapeProps {
    mark: Mark;
    className?: string;
}

export function PieceShape({ mark, className }: PieceShapeProps) {
    if (mark === "X") {
        return (
            <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className={className}>
                <path d="M17 17 L83 83 M83 17 L17 83" stroke="currentColor" strokeWidth="16" strokeLinecap="round" />
            </svg>
        );
    }
    return (
        <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className={className}>
            <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="16" />
        </svg>
    );
}
