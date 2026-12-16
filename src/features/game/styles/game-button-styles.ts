import { cx } from "@/shared/utils/cx";

const FOCUS = "focus-visible:outline-[#2b1a0e]";

export const GAME_PRIMARY_BUTTON = cx(FOCUS, "shadow-[0_3px_0_rgba(120,30,20,0.4),0_8px_16px_-10px_rgba(25,24,12,0.55)]");

export const GAME_CREAM_BUTTON = cx(
    FOCUS,
    "bg-[#f5e7c9] text-[#4a2e1a] ring-[#8a5a32] shadow-[0_3px_0_rgba(110,68,34,0.4),0_8px_16px_-10px_rgba(25,24,12,0.5)] hover:bg-[#efdcb8] hover:text-[#3b2414] *:data-icon:text-[#6b4528] hover:*:data-icon:text-[#3b2414]",
);
