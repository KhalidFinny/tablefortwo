"use client";

import { MusicNote01, VolumeMax, VolumeX } from "@untitledui/icons";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/shared/components/base/buttons/button";
import { GAME_CREAM_BUTTON } from "../../styles/game-button-styles";

interface SoundControlProps {
    musicVolume: number;
    sfxVolume: number;
    muted: boolean;
    onMusicVolumeChange: (value: number) => void;
    onSfxVolumeChange: (value: number) => void;
    onToggleMute: () => void;
}

export function SoundControl({ musicVolume, sfxVolume, muted, onMusicVolumeChange, onSfxVolumeChange, onToggleMute }: SoundControlProps) {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const panelId = useId();

    useEffect(() => {
        if (!open) {
            return;
        }
        const handlePointerDown = (event: PointerEvent) => {
            if (!(event.target instanceof Node)) {
                return;
            }
            if (!containerRef.current?.contains(event.target)) {
                setOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };
        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    return (
        <div ref={containerRef} className="relative flex items-center gap-2">
            <Button
                color="secondary"
                size="lg"
                iconLeading={musicVolume === 0 || muted ? VolumeX : MusicNote01}
                onClick={() => setOpen((value) => !value)}
                aria-label="Sound settings"
                aria-expanded={open}
                aria-controls={panelId}
                className={GAME_CREAM_BUTTON}
            />
            <Button
                color="secondary"
                size="lg"
                iconLeading={muted ? VolumeX : VolumeMax}
                onClick={onToggleMute}
                aria-label={muted ? "Unmute sound" : "Mute sound"}
                aria-pressed={muted}
                className={GAME_CREAM_BUTTON}
            />
            {open ? (
                <div
                    id={panelId}
                    data-volume-panel=""
                    className="absolute top-full right-0 z-50 mt-2 w-[min(260px,calc(100vw-24px))] rounded-2xl border-2 border-[#7a4a26] bg-[#f5e7c9] p-3 text-[#2b1a0e] shadow-[0_18px_32px_-12px_rgba(8,18,8,0.72)]"
                >
                    <fieldset className="m-0 min-w-0 border-0 p-0">
                        <legend className="p-0 text-xs font-semibold tracking-[0.16em] text-[#6b4528] uppercase">Sound</legend>
                        <div className="mt-2 flex flex-col gap-2.5">
                            <label className="flex flex-col gap-1">
                                <span className="flex items-center justify-between text-sm font-semibold">
                                    <span>Music</span>
                                    <span className="tabular-nums text-[#6b4528]">{musicVolume}%</span>
                                </span>
                                <input
                                    type="range"
                                    min={0}
                                    max={100}
                                    step={1}
                                    value={musicVolume}
                                    onChange={(event) => onMusicVolumeChange(Number(event.target.value))}
                                    aria-label="Music volume"
                                    className="h-6 w-full cursor-pointer accent-[#d92d20]"
                                />
                            </label>
                            <label className="flex flex-col gap-1">
                                <span className="flex items-center justify-between text-sm font-semibold">
                                    <span>Effects</span>
                                    <span className="tabular-nums text-[#6b4528]">{sfxVolume}%</span>
                                </span>
                                <input
                                    type="range"
                                    min={0}
                                    max={100}
                                    step={1}
                                    value={sfxVolume}
                                    onChange={(event) => onSfxVolumeChange(Number(event.target.value))}
                                    aria-label="Sound effects volume"
                                    className="h-6 w-full cursor-pointer accent-[#d92d20]"
                                />
                            </label>
                        </div>
                    </fieldset>
                </div>
            ) : null}
        </div>
    );
}
