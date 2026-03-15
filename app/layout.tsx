import type { Metadata } from "next";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClicLaw — Control AI Agents via Telegram CLI",
  description:
    "Telegram bot that bridges CLI AI agents (Claude Code, Codex) via Forum Topics. Self-hosted, open source. Control your VPS AI from anywhere.",
  keywords: ["telegram bot", "claude code", "codex", "cli", "vps", "ai agent", "self-hosted ai"],
  authors: [{ name: "Luiz Feer", url: "https://github.com/luizfeer" }],
  creator: "Luiz Feer",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["pt_BR"],
    url: "https://github.com/luizfeer/cliclaw",
    title: "ClicLaw 🦀 — AI CLI via Telegram",
    description: "Control Claude Code and Codex on your VPS straight from Telegram. Self-hosted and open source.",
    siteName: "ClicLaw",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClicLaw 🦀 — AI CLI via Telegram",
    description: "Control Claude Code and Codex on your VPS straight from Telegram. Self-hosted and open source.",
    creator: "@luizfeer",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
