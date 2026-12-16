import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { cx } from "@/shared/utils/cx";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: "Table for Two · Tic-Tac-Toe in the Park",
    description:
        "A fullscreen 2D tic-tac-toe table in the park. Play a friend or the computer, track wins and draws, and win three in a row to take the table.",
    applicationName: "Table for Two",
};

export const viewport: Viewport = {
    themeColor: "#7ba763",
    colorScheme: "light",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={cx(inter.variable, "bg-secondary text-primary antialiased")}>{children}</body>
        </html>
    );
}
