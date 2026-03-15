"use client";

import { useState, useEffect, useRef } from "react";
import type { Lang } from "@/lib/content";

// Terminal lines per cycle — indexed to match TG_MESSAGES
const TERMINAL_SESSIONS_EN = [
  // Cycle 0: Claude — list processes
  [
    "🟣 Claude Code  ·  claude.ai subscription",
    "> list all running processes",
    "⚙️ Processing...",
    "✅ Top 5 by memory:",
    "  node (1234) — 2.1 GB  ← cliclaw",
    "  python (5678) — 890 MB",
    "  postgres (9012) — 312 MB",
  ],
  // Cycle 1: Codex — nginx + https
  [
    "🟢 Codex CLI  ·  ChatGPT / OpenAI account",
    "> configure nginx + https certificate",
    "⚙️ Processing...",
    "✅ nginx.conf updated",
    "  certbot → cert issued for yourcli.app",
    "  SSL A+ • auto-renews in 89 days",
  ],
  // Cycle 2: Claude — kill process
  [
    "🟣 Claude Code  ·  claude.ai subscription",
    "> kill the one using most memory",
    "⚙️ Processing...",
    "✅ python (pid 5678) terminated",
    "  freed: 890 MB  →  RAM: 3.2 / 8 GB",
    "  ✓ server is breathing again",
  ],
];

const TERMINAL_SESSIONS_PT = [
  [
    "🟣 Claude Code  ·  assinatura claude.ai",
    "> liste todos os processos em execução",
    "⚙️ Processando...",
    "✅ Top 5 por memória:",
    "  node (1234) — 2,1 GB  ← cliclaw",
    "  python (5678) — 890 MB",
    "  postgres (9012) — 312 MB",
  ],
  [
    "🟢 Codex CLI  ·  conta ChatGPT / OpenAI",
    "> configure nginx + certificado https",
    "⚙️ Processando...",
    "✅ nginx.conf atualizado",
    "  certbot → cert emitido pra yourcli.app",
    "  SSL A+ • renova em 89 dias",
  ],
  [
    "🟣 Claude Code  ·  assinatura claude.ai",
    "> encerre o que usa mais memória",
    "⚙️ Processando...",
    "✅ python (pid 5678) encerrado",
    "  liberado: 890 MB  →  RAM: 3,2 / 8 GB",
    "  ✓ servidor respirando de novo",
  ],
];

const TG_MESSAGES_EN = [
  "list all running processes and show memory usage",
  "configure nginx and create an https certificate",
  "kill the one using most memory",
];

const TG_MESSAGES_PT = [
  "liste todos os processos e mostre uso de memória",
  "configure o nginx e crie um certificado https",
  "encerre o que usa mais memória",
];

// Bot responses sent back to Telegram after CLI runs
const BOT_RESPONSES_EN = [
  "Top processes: node 2.1 GB • python 890 MB • postgres 312 MB\nTotal: 42 procs • RAM 4.1/8 GB",
  "nginx configured ✓ • SSL cert issued ✓\nyourcli.app now live on HTTPS 🔒",
  "python (pid 5678) killed ✓\n890 MB freed → RAM now 3.2/8 GB",
];

const BOT_RESPONSES_PT = [
  "Top processos: node 2,1 GB • python 890 MB • postgres 312 MB\nTotal: 42 procs • RAM 4,1/8 GB",
  "nginx configurado ✓ • cert SSL emitido ✓\nyourcli.app no ar via HTTPS 🔒",
  "python (pid 5678) encerrado ✓\n890 MB liberados → RAM agora 3,2/8 GB",
];

function TelegramBubble({ msg, visible }: { msg: string; visible: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 8,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Avatar */}
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #2b5278, #3d7ab5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          flexShrink: 0,
          border: "2px solid rgba(43,82,120,0.5)",
        }}
      >
        👤
      </div>

      {/* Bubble */}
      <div
        style={{
          background: "#2b5278",
          color: "#fff",
          padding: "9px 14px",
          borderRadius: "16px 16px 16px 4px",
          fontSize: 13,
          lineHeight: 1.5,
          maxWidth: "calc(100% - 80px)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
          position: "relative",
        }}
      >
        {msg}
        <span
          style={{
            display: "block",
            fontSize: 10,
            color: "rgba(255,255,255,0.5)",
            marginTop: 4,
            textAlign: "right",
          }}
        >
          {new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}{" "}
          ✓✓
        </span>
      </div>

      {/* Telegram label */}
      <div
        style={{
          fontSize: 10,
          color: "var(--text-muted)",
          fontFamily: "var(--mono)",
          whiteSpace: "nowrap",
          paddingBottom: 4,
        }}
      >
        Telegram
      </div>
    </div>
  );
}

// Single connector showing both directions
function ConnectorArrows({ routesVisible, responseVisible }: { routesVisible: boolean; responseVisible: boolean }) {
  if (!routesVisible && !responseVisible) return null;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        margin: "8px 0",
        opacity: routesVisible ? 1 : 0,
        transition: "opacity 0.5s ease",
      }}
    >
      {/* DOWN arrow: msg → terminal — hides when response appears */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0, opacity: responseVisible ? 0 : 1, transition: "opacity 0.4s ease" }}>
        <div style={{ width: 2, height: 14, background: "repeating-linear-gradient(to bottom, var(--green) 0px, var(--green) 4px, transparent 4px, transparent 8px)", opacity: 0.6 }} />
        <div style={{ padding: "2px 10px", background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.2)", borderRadius: 99, fontSize: 10, color: "var(--green)", fontFamily: "var(--mono)", whiteSpace: "nowrap" }}>
          routes
        </div>
        <div style={{ width: 2, height: 14, background: "repeating-linear-gradient(to bottom, var(--green) 0px, var(--green) 4px, transparent 4px, transparent 8px)", opacity: 0.6 }} />

        <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "7px solid rgba(0,255,136,0.5)", marginTop: 2 }} />
      </div>

      {/* UP arrow: terminal → Telegram (only when response visible) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
          opacity: responseVisible ? 1 : 0,
          transition: "opacity 0.45s ease",
        }}
      >
        <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderBottom: "7px solid rgba(0,255,136,0.5)", marginBottom: 2 }} />
        <div style={{ width: 2, height: 14, background: "repeating-linear-gradient(to bottom, var(--green) 0px, var(--green) 4px, transparent 4px, transparent 8px)", opacity: 0.6 }} />

        <div style={{ padding: "2px 10px", background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.2)", borderRadius: 99, fontSize: 10, color: "var(--green)", fontFamily: "var(--mono)", whiteSpace: "nowrap" }}>
          response
        </div>
        <div style={{ width: 2, height: 14, background: "repeating-linear-gradient(to top, var(--green) 0px, var(--green) 4px, transparent 4px, transparent 8px)", opacity: 0.6 }} />
      </div>
    </div>
  );
}


export function TerminalHero({ lang }: { lang: Lang }) {
  const tgMessages = lang === "pt" ? TG_MESSAGES_PT : TG_MESSAGES_EN;
  const sessions = lang === "pt" ? TERMINAL_SESSIONS_PT : TERMINAL_SESSIONS_EN;
  const botResponses = lang === "pt" ? BOT_RESPONSES_PT : BOT_RESPONSES_EN;

  const [lines, setLines] = useState<string[]>([]);
  const [showCursor, setShowCursor] = useState(true);
  const [tgMsg, setTgMsg] = useState(0);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [arrowVisible, setArrowVisible] = useState(false);
  const [terminalVisible, setTerminalVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [botReply, setBotReply] = useState("");
  const [botReplyVisible, setBotReplyVisible] = useState(false);

  const terminalBodyRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal when lines change
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [lines]);


  // Master animation sequence
  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const delay = (ms: number) =>
      new Promise<void>((res) => {
        const t = setTimeout(res, ms);
        timers.push(t);
      });

    async function runCycle(msgIndex: number) {
      if (cancelled) return;

      // 1. Show bubble (fade in)
      setTgMsg(msgIndex);
      setBubbleVisible(true);
      setArrowVisible(false);
      setTerminalVisible(false);
      setContentVisible(false);
      setLines([]);

      await delay(900); // bubble settles

      // 2. Show arrow
      setArrowVisible(true);
      await delay(600);

      // 3. Show terminal shell (empty)
      setTerminalVisible(true);
      await delay(600);

      // 4. Start typing lines slowly
      const currentLines = sessions[msgIndex % sessions.length];
      setContentVisible(true);
      for (let i = 0; i < currentLines.length; i++) {
        if (cancelled) return;
        await delay(1000);
        setLines((prev) => [...prev, currentLines[i]]);
      }

      // 5. Pause briefly, then show bot response in Telegram
      await delay(600);
      if (cancelled) return;
      setBotReply(botResponses[msgIndex % botResponses.length]);
      setBotReplyVisible(true);

      // 6. Show result for 5s
      await delay(5000);

      if (cancelled) return;

      // 7. Fade everything out together
      setBubbleVisible(false);
      setBotReplyVisible(false);
      setArrowVisible(false);
      setContentVisible(false);
      await delay(500);
      setTerminalVisible(false);
      setLines([]);
      setBotReply("");

      // 8. Pause 1s blank
      await delay(1000);

      if (cancelled) return;

      // 9. Next cycle
      runCycle((msgIndex + 1) % tgMessages.length);
    }

    // Initial entrance: small delay before first bubble
    const startTimer = setTimeout(() => runCycle(0), 600);
    timers.push(startTimer);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [lang]); // restart when language changes

  // Cursor blink
  useEffect(() => {
    const t = setInterval(() => setShowCursor((v) => !v), 500);
    return () => clearInterval(t);
  }, []);

  const getLineClass = (line: string | undefined) => {
    if (!line) return "terminal-output";
    if (line.startsWith("$") || line.startsWith(">")) return "terminal-prompt";
    if (line.startsWith("✅")) return "terminal-success";
    if (line.startsWith("🟣") || line.startsWith("🟢")) return "terminal-info";
    if (line.startsWith("⚙️")) return "terminal-output";
    return "terminal-output";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", maxWidth: 520, minHeight: 420 }}>
      {/* Telegram user bubble — left */}
      <TelegramBubble msg={tgMessages[tgMsg]} visible={bubbleVisible} />

      {/* Bot reply bubble — right, appears below user msg, above connector */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-end",
          gap: 8,
          marginTop: 6,
          opacity: botReplyVisible && botReply ? 1 : 0,
          transform: (botReplyVisible && botReply) ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), max-height 0.4s ease",
          maxHeight: (botReplyVisible && botReply) ? "200px" : "0px",
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            background: "#1e2d3e",
            color: "#e0e0e0",
            padding: "9px 14px",
            borderRadius: "16px 16px 4px 16px",
            fontSize: 12,
            lineHeight: 1.6,
            maxWidth: "calc(100% - 56px)",
            border: "1px solid rgba(0,255,136,0.22)",
            fontFamily: "var(--mono)",
            whiteSpace: "pre-line",
            boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
          }}
        >
          <span style={{ color: "var(--green)", fontWeight: 700, fontSize: 10, display: "block", marginBottom: 4 }}>
            cliclaw • VPS
          </span>
          {botReply}
          <span style={{ display: "block", fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 4, textAlign: "right" }}>
            {new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })}
          </span>
        </div>
        <div
          style={{
            width: 32, height: 32, borderRadius: "50%",
            background: "linear-gradient(135deg, #1a2840, #243b55)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, flexShrink: 0,
            border: "2px solid rgba(0,255,136,0.25)",
            marginBottom: 2,
          }}
        >
          🦀
        </div>
      </div>

      {/* Connector: routes ↓ on left, response ↑ on right (side by side) */}
      <ConnectorArrows routesVisible={arrowVisible} responseVisible={botReplyVisible} />

      {/* Terminal — fades in/out via terminalVisible */}
      <div
        className="terminal w-full"
        style={{
          opacity: terminalVisible ? 1 : 0,
          transform: terminalVisible ? "translateY(0)" : "translateY(6px)",
          transition: "opacity 0.5s ease, transform 0.5s ease",
        }}
      >
        <div className="terminal-bar">
          <span className="terminal-dot red" />
          <span className="terminal-dot yellow" />
          <span className="terminal-dot green" />
          <span className="terminal-title">cliclaw — your PC / VPS</span>
        </div>
        <div
          ref={terminalBodyRef}
          className="terminal-body"
          style={{
            height: 158,
            overflow: "hidden",  // keeps scrollbar hidden but allows programmatic scrolling
            opacity: contentVisible ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
        >
          {lines.map((line, i) => (
            <span key={i} className={`terminal-line ${getLineClass(line)}`}>
              {line}
              {"\n"}
            </span>
          ))}
          {contentVisible && (
            <span
              className="cursor-blink"
              style={{ opacity: showCursor ? 1 : 0, transition: "opacity 0.1s" }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
