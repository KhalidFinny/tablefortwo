"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Mark } from "../lib/game-types";

const AUDIO_KEY = "table-for-two/audio";
const DEFAULT_MUSIC = 40;
const DEFAULT_SFX = 85;

interface AudioSettings {
    music: number;
    effects: number;
    muted: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function clampVolume(value: unknown): number | null {
    if (typeof value !== "number" || !Number.isFinite(value)) {
        return null;
    }
    return Math.max(0, Math.min(100, Math.round(value)));
}

function readSettings(): AudioSettings {
    try {
        const raw = window.localStorage.getItem(AUDIO_KEY);
        if (raw) {
            const parsed: unknown = JSON.parse(raw);
            if (isRecord(parsed)) {
                const music = clampVolume(parsed.music);
                const effects = clampVolume(parsed.effects);
                if (music !== null && effects !== null) {
                    return { music, effects, muted: parsed.muted === true };
                }
            }
        }
        if (window.localStorage.getItem("table-for-two/sound") === "off") {
            return { music: DEFAULT_MUSIC, effects: DEFAULT_SFX, muted: true };
        }
    } catch {
        // Storage can be unavailable; fall back to defaults.
    }
    return { music: DEFAULT_MUSIC, effects: DEFAULT_SFX, muted: false };
}

function saveSettings(settings: AudioSettings): void {
    try {
        window.localStorage.setItem(AUDIO_KEY, JSON.stringify(settings));
    } catch {
        // Storage can be unavailable; volume controls still work for this session.
    }
}

function playTone(
    ctx: AudioContext,
    start: number,
    type: OscillatorType,
    from: number,
    to: number,
    peak: number,
    attack: number,
    duration: number,
): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) {
        osc.frequency.exponentialRampToValueAtTime(to, start + duration * 0.7);
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
}

export function useGameAudio() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const musicVolumeRef = useRef(DEFAULT_MUSIC);
    const sfxVolumeRef = useRef(DEFAULT_SFX);
    const mutedRef = useRef(false);
    const [musicVolume, setMusicVolumeState] = useState(DEFAULT_MUSIC);
    const [sfxVolume, setSfxVolumeState] = useState(DEFAULT_SFX);
    const [muted, setMutedState] = useState(false);

    const getAudioContext = useCallback(() => {
        if (typeof window === "undefined" || !window.AudioContext) {
            return null;
        }
        if (!audioContextRef.current) {
            audioContextRef.current = new window.AudioContext();
        }
        if (audioContextRef.current.state === "suspended") {
            void audioContextRef.current.resume().catch(() => undefined);
        }
        return audioContextRef.current;
    }, []);

    const sfxLevel = useCallback(() => {
        if (mutedRef.current) {
            return 0;
        }
        return sfxVolumeRef.current / 100;
    }, []);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) {
            return;
        }
        const stored = readSettings();
        musicVolumeRef.current = stored.music;
        sfxVolumeRef.current = stored.effects;
        mutedRef.current = stored.muted;
        setMusicVolumeState(stored.music);
        setSfxVolumeState(stored.effects);
        setMutedState(stored.muted);
        audio.volume = stored.music / 100;
        audio.muted = stored.muted;

        const removeGestureListeners = () => {
            window.removeEventListener("pointerdown", handleGesture);
            window.removeEventListener("click", handleGesture);
            window.removeEventListener("keydown", handleGesture);
        };
        const handleGesture = () => {
            if (stored.music > 0 && !mutedRef.current) {
                void audio
                    .play()
                    .then(removeGestureListeners)
                    .catch(() => undefined);
            }
            getAudioContext();
        };

        if (stored.music > 0 && !stored.muted) {
            void audio
                .play()
                .then(removeGestureListeners)
                .catch(() => undefined);
        }
        window.addEventListener("pointerdown", handleGesture);
        window.addEventListener("click", handleGesture);
        window.addEventListener("keydown", handleGesture);

        return () => {
            removeGestureListeners();
            audio.pause();
            void audioContextRef.current?.close().catch(() => undefined);
            audioContextRef.current = null;
        };
    }, [getAudioContext]);

    useEffect(() => {
        const audio = audioRef.current;
        if (audio) {
            audio.volume = musicVolume / 100;
            audio.muted = muted;
        }
    }, [musicVolume, muted]);

    useEffect(() => {
        const audio = audioRef.current;
        if (audio && musicVolume > 0 && !muted && audio.paused) {
            // Only retry after a user interaction; the browser may still reject.
            const retry = () => {
                void audio
                    .play()
                    .then(() => {
                        window.removeEventListener("pointerdown", retry);
                        window.removeEventListener("keydown", retry);
                    })
                    .catch(() => undefined);
            };
            window.addEventListener("pointerdown", retry);
            window.addEventListener("keydown", retry);
            return () => {
                window.removeEventListener("pointerdown", retry);
                window.removeEventListener("keydown", retry);
            };
        }
    }, [musicVolume, muted]);

    const persist = useCallback((nextMusic: number, nextSfx: number) => {
        saveSettings({ music: nextMusic, effects: nextSfx, muted: mutedRef.current });
    }, []);

    const setMusicVolume = useCallback(
        (value: number) => {
            const next = clampVolume(value) ?? DEFAULT_MUSIC;
            musicVolumeRef.current = next;
            setMusicVolumeState(next);
            const audio = audioRef.current;
            if (audio) {
                audio.volume = next / 100;
                if (next > 0 && !mutedRef.current && audio.paused) {
                    void audio.play().catch(() => undefined);
                }
            }
            persist(next, sfxVolumeRef.current);
        },
        [persist],
    );

    const setSfxVolume = useCallback(
        (value: number) => {
            const next = clampVolume(value) ?? DEFAULT_SFX;
            sfxVolumeRef.current = next;
            setSfxVolumeState(next);
            persist(musicVolumeRef.current, next);
        },
        [persist],
    );

    const toggleMute = useCallback(() => {
        const next = !mutedRef.current;
        mutedRef.current = next;
        setMutedState(next);
        const audio = audioRef.current;
        if (audio) {
            audio.muted = next;
            if (!next && musicVolumeRef.current > 0 && audio.paused) {
                void audio.play().catch(() => undefined);
            }
        }
        persist(musicVolumeRef.current, sfxVolumeRef.current);
    }, [persist]);

    const playClick = useCallback(() => {
        const level = sfxLevel();
        if (level <= 0) {
            return;
        }
        const ctx = getAudioContext();
        if (!ctx) {
            return;
        }
        const now = ctx.currentTime;
        playTone(ctx, now, "triangle", 560, 340, 0.28 * level, 0.006, 0.065);
    }, [getAudioContext, sfxLevel]);

    const playPlace = useCallback(
        (mark: Mark) => {
            const level = sfxLevel();
            if (level <= 0) {
                return;
            }
            const ctx = getAudioContext();
            if (!ctx) {
                return;
            }
            const now = ctx.currentTime;
            const base = mark === "X" ? 300 : 245;
            playTone(ctx, now, "sine", base, base * 0.55, 0.42 * level, 0.008, 0.16);
            playTone(ctx, now, "triangle", base * 2.2, base * 1.4, 0.18 * level, 0.004, 0.05);
        },
        [getAudioContext, sfxLevel],
    );

    const playRandomizeTick = useCallback(
        (step: number) => {
            const level = sfxLevel();
            if (level <= 0) {
                return;
            }
            const ctx = getAudioContext();
            if (!ctx) {
                return;
            }
            const now = ctx.currentTime;
            const base = step % 2 === 0 ? 560 : 700;
            playTone(ctx, now, "triangle", base, base * 0.82, 0.24 * level, 0.004, 0.06);
        },
        [getAudioContext, sfxLevel],
    );

    const playRandomizeReveal = useCallback(
        (mark: Mark) => {
            const level = sfxLevel();
            if (level <= 0) {
                return;
            }
            const ctx = getAudioContext();
            if (!ctx) {
                return;
            }
            const now = ctx.currentTime;
            const notes = mark === "X" ? [523.25, 659.25, 783.99] : [440, 523.25, 659.25];
            notes.forEach((frequency, index) => {
                playTone(ctx, now + index * 0.085, "triangle", frequency, frequency, 0.26 * level, 0.01, 0.24);
            });
        },
        [getAudioContext, sfxLevel],
    );

    const playWin = useCallback(() => {
        const level = sfxLevel();
        if (level <= 0) {
            return;
        }
        const ctx = getAudioContext();
        if (!ctx) {
            return;
        }
        const now = ctx.currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((frequency, index) => {
            playTone(
                ctx,
                now + index * 0.115,
                "triangle",
                frequency,
                frequency,
                0.34 * level,
                0.012,
                index === notes.length - 1 ? 0.42 : 0.28,
            );
        });
        playTone(ctx, now + 0.345, "sine", 130.81, 130.81, 0.2 * level, 0.02, 0.44);
    }, [getAudioContext, sfxLevel]);

    const playLose = useCallback(() => {
        const level = sfxLevel();
        if (level <= 0) {
            return;
        }
        const ctx = getAudioContext();
        if (!ctx) {
            return;
        }
        const now = ctx.currentTime;
        const notes = [392, 329.63, 261.63];
        notes.forEach((frequency, index) => {
            playTone(ctx, now + index * 0.15, "sine", frequency, frequency * 0.97, 0.26 * level, 0.02, 0.34);
        });
    }, [getAudioContext, sfxLevel]);

    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            const target = event.target;
            if (
                !(target instanceof Element) ||
                target instanceof HTMLInputElement ||
                target instanceof HTMLTextAreaElement ||
                target instanceof HTMLSelectElement
            ) {
                return;
            }
            const control = target.closest("button, label");
            if (!control || control.closest("[data-cell-index]") || control.closest("[data-volume-panel]")) {
                return;
            }
            playClick();
        };
        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, [playClick]);

    return {
        audioRef,
        musicVolume,
        sfxVolume,
        muted,
        setMusicVolume,
        setSfxVolume,
        toggleMute,
        playPlace,
        playRandomizeTick,
        playRandomizeReveal,
        playWin,
        playLose,
    };
}
