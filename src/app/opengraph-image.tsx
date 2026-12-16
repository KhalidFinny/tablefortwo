import { ImageResponse } from "next/og";

export const alt = "Table for Two, tic-tac-toe in the park";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CELLS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const BOARD: Record<number, "X" | "O"> = { 0: "X", 1: "X", 2: "X", 3: "O", 4: "O" };

function Mark({ mark }: { mark: "X" | "O" }) {
    if (mark === "X") {
        return (
            <div style={{ position: "relative", display: "flex", width: 74, height: 74 }}>
                <div
                    style={{
                        position: "absolute",
                        top: 32,
                        left: 2,
                        width: 70,
                        height: 14,
                        borderRadius: 7,
                        background: "#D92D20",
                        transform: "rotate(45deg)",
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        top: 32,
                        left: 2,
                        width: 70,
                        height: 14,
                        borderRadius: 7,
                        background: "#D92D20",
                        transform: "rotate(-45deg)",
                    }}
                />
            </div>
        );
    }
    return (
        <div
            style={{
                width: 62,
                height: 62,
                borderRadius: 31,
                border: "14px solid #1F2937",
                boxSizing: "border-box",
            }}
        />
    );
}

export default function OpengraphImage() {
    return new ImageResponse(
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 56,
                padding: "64px 72px",
                background: "#F4ECD8",
                color: "#1C1B18",
                fontFamily: "ui-sans-serif, system-ui, sans-serif",
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", flex: 1, height: "100%", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 62,
                            height: 62,
                            borderRadius: 16,
                            background: "#D92D20",
                            color: "#FFFFFF",
                            fontSize: 24,
                            fontWeight: 700,
                        }}
                    >
                        XO
                    </div>
                    <div style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>Table for Two</div>
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.02 }}>Tic-tac-toe,</div>
                    <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.02 }}>in the park.</div>
                    <div style={{ display: "flex", marginTop: 24, fontSize: 28, lineHeight: 1.35, color: "#57534E", maxWidth: 560 }}>
                        Play a friend or the computer. Three wins in a row takes the table.
                    </div>
                </div>

                <div style={{ display: "flex", fontSize: 22, color: "#78716C" }}>Next.js, React, Untitled UI</div>
            </div>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    width: 438,
                    padding: 18,
                    gap: 12,
                    borderRadius: 30,
                    background: "#B42318",
                    boxShadow: "0 24px 40px rgba(28, 27, 24, 0.22)",
                }}
            >
                {CELLS.map((index) => {
                    const mark = BOARD[index];
                    const winning = mark === "X";
                    return (
                        <div
                            key={index}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 126,
                                height: 126,
                                borderRadius: 16,
                                background: winning ? "#FAD3CE" : "#F4ECD8",
                            }}
                        >
                            {mark ? <Mark mark={mark} /> : null}
                        </div>
                    );
                })}
            </div>
        </div>,
        size,
    );
}
