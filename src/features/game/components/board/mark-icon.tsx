import type { Mark } from "../../lib/game-types";

interface MarkIconProps {
    mark: Mark;
    className?: string;
}

export function MarkIcon({ mark, className }: MarkIconProps) {
    if (mark === "X") {
        return (
            <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className={className}>
                <path d="M26 26 L74 74 M74 26 L26 74" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
            </svg>
        );
    }
    return (
        <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className={className}>
            <circle cx="50" cy="50" r="27" stroke="currentColor" strokeWidth="12" />
        </svg>
    );
}
