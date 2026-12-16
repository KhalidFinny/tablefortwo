"use client";

import { Maximize01, Minimize01 } from "@untitledui/icons";
import { useEffect, useState } from "react";
import { Button } from "@/shared/components/base/buttons/button";
import { GAME_CREAM_BUTTON } from "../../styles/game-button-styles";

export function FullscreenButton() {
    const [supported, setSupported] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        setSupported(Boolean(document.fullscreenEnabled && document.documentElement.requestFullscreen));
        const handleChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
        handleChange();
        document.addEventListener("fullscreenchange", handleChange);
        return () => document.removeEventListener("fullscreenchange", handleChange);
    }, []);

    if (!supported) {
        return null;
    }

    function toggleFullscreen() {
        if (document.fullscreenElement) {
            void document.exitFullscreen().catch(() => undefined);
        } else {
            void document.documentElement.requestFullscreen().catch(() => undefined);
        }
    }

    const label = isFullscreen ? "Exit fullscreen" : "Enter fullscreen";

    return (
        <Button
            color="secondary"
            size="lg"
            iconLeading={isFullscreen ? Minimize01 : Maximize01}
            onClick={toggleFullscreen}
            aria-label={label}
            className={GAME_CREAM_BUTTON}
        />
    );
}
