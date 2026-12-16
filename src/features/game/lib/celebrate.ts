const CONFETTI_COLORS = ["#D92D20", "#F04438", "#FECDCA", "#FEF3F2", "#FDE9D7", "#1F2937"];

export async function celebrateWin(champion: boolean): Promise<void> {
    const { default: confetti } = await import("canvas-confetti");

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:60";
    document.body.appendChild(canvas);

    const fire = confetti.create(canvas, { resize: true, useWorker: false });

    fire({
        particleCount: champion ? 150 : 110,
        spread: champion ? 76 : 80,
        startVelocity: 38,
        scalar: 0.9,
        ticks: champion ? 220 : 210,
        origin: { x: 0.5, y: 0.4 },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
    });

    if (champion) {
        window.setTimeout(() => {
            fire({
                particleCount: 80,
                angle: 60,
                spread: 58,
                startVelocity: 38,
                origin: { x: 0, y: 0.62 },
                colors: CONFETTI_COLORS,
                disableForReducedMotion: true,
            });
        }, 160);

        window.setTimeout(() => {
            fire({
                particleCount: 80,
                angle: 120,
                spread: 58,
                startVelocity: 38,
                origin: { x: 1, y: 0.62 },
                colors: CONFETTI_COLORS,
                disableForReducedMotion: true,
            });
        }, 290);

        window.setTimeout(() => canvas.remove(), 4600);
        return;
    }

    window.setTimeout(() => {
        fire({
            particleCount: 60,
            spread: 68,
            startVelocity: 32,
            ticks: 190,
            origin: { x: 0.5, y: 0.44 },
            colors: CONFETTI_COLORS,
            disableForReducedMotion: true,
        });
    }, 170);

    window.setTimeout(() => canvas.remove(), 4200);
}
