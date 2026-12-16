import { cx } from "@/shared/utils/cx";
import type { Mark } from "../../lib/game-types";

interface MarkChipProps {
    mark: Mark;
    size?: "sm" | "md" | "lg";
    className?: string;
}

const sizeClasses = {
    sm: "size-5 rounded-md text-xs",
    md: "size-8 rounded-lg text-sm",
    lg: "size-10 rounded-lg text-lg",
} as const;

export function MarkChip({ mark, size = "md", className }: MarkChipProps) {
    return (
        <span
            aria-hidden="true"
            className={cx(
                "inline-flex shrink-0 items-center justify-center font-semibold leading-none",
                mark === "X" ? "bg-brand-solid text-white" : "bg-neutral-800 text-white",
                sizeClasses[size],
                className,
            )}
        >
            {mark}
        </span>
    );
}
