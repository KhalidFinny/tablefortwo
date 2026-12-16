import { RefreshCcw01 } from "@untitledui/icons";
import { Button } from "@/shared/components/base/buttons/button";
import { cx } from "@/shared/utils/cx";
import { GAME_PRIMARY_BUTTON } from "../../styles/game-button-styles";

interface ControlsCardProps {
    onNewGame: () => void;
}

export function ControlsCard({ onNewGame }: ControlsCardProps) {
    return (
        <section
            aria-label="Round result"
            className="pointer-events-auto animate-in fade-in slide-in-from-bottom-1 duration-200 motion-reduce:animate-none"
        >
            <Button
                color="primary"
                size="lg"
                iconLeading={RefreshCcw01}
                onClick={onNewGame}
                className={cx(GAME_PRIMARY_BUTTON, "min-w-[172px]")}
            >
                New Game
            </Button>
        </section>
    );
}
