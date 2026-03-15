"use client";

import { useState, useEffect, useRef } from "react";
import { content, type Lang } from "@/lib/content";

type Message =
  | { id: number; type: "user"; text: string; time: string }
  | { id: number; type: "processing" }
  | { id: number; type: "bot"; content: React.ReactNode; time: string };

function formatTime(offset = 0) {
  const d = new Date();
  d.setMinutes(d.getMinutes() - offset);
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
}

const BOT_RESPONSES_EN: React.ReactNode[] = [
  <>
    <div style={{ marginBottom: 6 }}>Here are the top processes by memory usage on your VPS:</div>
    <pre>{`PID    NAME        CPU%   MEM
1234   node         2.1   2.1 GB  ← cliclaw
5678   python       0.4   890 MB
9012   nginx        0.1   45 MB
3456   postgres     0.3   312 MB
7890   redis-server 0.0   28 MB`}</pre>
    <div style={{ marginTop: 6, color: "#6b9cbe", fontSize: 12 }}>Total: 42 processes • RAM used: 4.1 / 8 GB</div>
  </>,
  <>
    <div style={{ marginBottom: 6 }}>
      Killed <code>python</code> (PID 5678). It was consuming <code>890 MB</code> of RAM.
    </div>
    <pre>{`$ kill -9 5678
[1]  + 5678 killed    python runaway_script.py

Memory freed: ~890 MB
Current RAM usage: 3.2 / 8 GB ✅`}</pre>
    <div style={{ marginTop: 6, color: "var(--green)", fontSize: 12 }}>✅ Done. Server is breathing again.</div>
  </>,
  <>
    <div style={{ marginBottom: 6 }}>Bot status report:</div>
    <pre>{`🟣 Claude Code  — active (session #1)
🟢 Codex CLI    — not authenticated
📡 Telegram bot — running (pm2)
🖥️  VPS uptime   — 14d 3h 22m
💾 Disk usage   — 23 GB / 50 GB`}</pre>
  </>,
];

const BOT_RESPONSES_PT: React.ReactNode[] = [
  <>
    <div style={{ marginBottom: 6 }}>Aqui estão os processos com maior uso de memória no seu VPS:</div>
    <pre>{`PID    NOME        CPU%   MEM
1234   node         2.1   2,1 GB  ← cliclaw
5678   python       0.4   890 MB
9012   nginx        0.1   45 MB
3456   postgres     0.3   312 MB
7890   redis-server 0.0   28 MB`}</pre>
    <div style={{ marginTop: 6, color: "#6b9cbe", fontSize: 12 }}>Total: 42 processos • RAM usada: 4,1 / 8 GB</div>
  </>,
  <>
    <div style={{ marginBottom: 6 }}>
      <code>python</code> (PID 5678) encerrado. Consumia <code>890 MB</code> de RAM.
    </div>
    <pre>{`$ kill -9 5678
[1]  + 5678 killed    python script_perdido.py

Memória liberada: ~890 MB
RAM atual: 3,2 / 8 GB ✅`}</pre>
    <div style={{ marginTop: 6, color: "var(--green)", fontSize: 12 }}>✅ Pronto. Servidor respira de novo.</div>
  </>,
];

const USER_MSGS_EN = [
  "list all running processes and show memory usage",
  "kill the one using most memory",
];
const USER_MSGS_PT = [
  "liste todos os processos em execução e mostre o uso de memória",
  "encerre o que usa mais memória",
];

export function TelegramSim({ lang }: { lang: Lang }) {
  const c = content[lang].demo;
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const userMsgs = lang === "pt" ? USER_MSGS_PT : USER_MSGS_EN;
  const botResponses = lang === "pt" ? BOT_RESPONSES_PT : BOT_RESPONSES_EN;

  const scrollToBottom = () => {
    const el = messagesContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-run the simulation
  useEffect(() => {
    setMessages([]);
    setStep(0);
    setRunning(false);

    const timer = setTimeout(() => {
      runStep(0);
    }, 800);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const runStep = (currentStep: number) => {
    if (currentStep >= userMsgs.length) return;
    setRunning(true);

    // Add user message
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), type: "user", text: userMsgs[currentStep], time: formatTime(10 - currentStep * 3) },
      ]);

      // Add processing indicator
      setTimeout(() => {
        const procId = Date.now() + 1;
        setMessages((prev) => [...prev, { id: procId, type: "processing" }]);

        // Replace with bot response
        setTimeout(() => {
          setMessages((prev) =>
            prev
              .filter((m) => m.id !== procId)
              .concat({
                id: Date.now() + 2,
                type: "bot",
                content: botResponses[currentStep],
                time: formatTime(9 - currentStep * 3),
              })
          );

          setStep(currentStep + 1);
          setRunning(false);

          if (currentStep + 1 < userMsgs.length) {
            setTimeout(() => runStep(currentStep + 1), 1500);
          }
        }, 2200);
      }, 600);
    }, 400);
  };

  const handleSend = () => {
    if (!inputVal.trim() || running) return;
    const userText = inputVal;
    setInputVal("");
    setRunning(true);

    const userMsg: Message = {
      id: Date.now(),
      type: "user",
      text: userText,
      time: formatTime(0),
    };
    setMessages((prev) => [...prev, userMsg]);

    const procId = Date.now() + 1;
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: procId, type: "processing" }]);
      setTimeout(() => {
        setMessages((prev) =>
          prev
            .filter((m) => m.id !== procId)
            .concat({
              id: Date.now() + 2,
              type: "bot",
              content: (
                <div>
                  <div style={{ marginBottom: 4 }}>⚙️ Executing on VPS...</div>
                  <pre>{`$ ${userText.substring(0, 40)}
→ Running via Claude Code session #1`}</pre>
                </div>
              ),
              time: formatTime(0),
            })
        );
        setRunning(false);
      }, 2000);
    }, 500);
  };

  return (
    <section id="demo" className="px-3 md:px-6" style={{ padding: "80px 0" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 className="section-title">{c.title}</h2>
          <p className="section-subtitle">{c.subtitle}</p>
        </div>

        <div className="tg-window">
          {/* Top bar */}
          <div className="tg-topbar">
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginRight: 12,
            }}>
              <span style={{ fontSize: 12, color: "#6b9cbe" }}>◀</span>
              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}>
                <div style={{ width: 8, height: 1.5, background: "#6b9cbe", borderRadius: 1 }} />
                <div style={{ width: 8, height: 1.5, background: "#6b9cbe", borderRadius: 1 }} />
                <div style={{ width: 8, height: 1.5, background: "#6b9cbe", borderRadius: 1 }} />
              </div>
            </div>
            <div className="tg-avatar">🟣</div>
            <div className="tg-topic-info">
              <div className="tg-topic-name">🟣 Claude — Session #1</div>
              <div className="tg-topic-status">cliclaw-vps • Forum Topic</div>
            </div>
            <div style={{ display: "flex", gap: 14, color: "#6b9cbe", fontSize: 16 }}>
              <span>🔍</span>
              <span>📞</span>
              <span>⋮</span>
            </div>
          </div>

          {/* Forum topic header chip */}
          <div style={{
            background: "#1a2840",
            borderBottom: "1px solid #0f1923",
            padding: "8px 12px",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}>
            <span style={{ fontSize: 11, color: "#6b9cbe" }}>📌</span>
            <span style={{ fontSize: 11, color: "#6b9cbe", fontFamily: "var(--mono)", wordBreak: "break-all" }}>
              Forum Topic • /new → creates a new thread per AI session
            </span>
          </div>

          {/* Messages */}
          <div className="tg-messages" ref={messagesContainerRef}>
            {messages.length === 0 && (
              <div style={{
                textAlign: "center",
                color: "#3d5a7a",
                fontSize: 13,
                margin: "auto",
                padding: "40px 0",
              }}>
                {lang === "pt" ? "Iniciando simulação..." : "Starting simulation..."}
              </div>
            )}
            {messages.map((msg) => {
              if (msg.type === "user") {
                return (
                  <div key={msg.id}>
                    <div className="tg-bubble-user">
                      {msg.text}
                      <div className="tg-time">{msg.time} ✓✓</div>
                    </div>
                  </div>
                );
              }
              if (msg.type === "processing") {
                return (
                  <div key={msg.id} className="tg-processing">
                    <div className="tg-spinner" />
                    <span>⚙️ Processing...</span>
                  </div>
                );
              }
              if (msg.type === "bot") {
                return (
                  <div key={msg.id}>
                    <div className="tg-bubble-bot">
                      {msg.content}
                      <div className="tg-time">{msg.time}</div>
                    </div>
                  </div>
                );
              }
            })}
          </div>

          {/* Input bar */}
          <div className="tg-input-bar">
            <span style={{ color: "#6b9cbe", fontSize: 18 }}>📎</span>
            <div className="tg-input">
              <input
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={lang === "pt" ? "Digite um comando..." : "Type a command..."}
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "#e0e0e0",
                  width: "100%",
                  fontSize: 13,
                }}
                disabled={running}
              />
            </div>
            <span style={{ color: "#6b9cbe", fontSize: 16 }}>😊</span>
            <div className="tg-send-btn" onClick={handleSend} style={{ cursor: "pointer" }}>
              ➤
            </div>
          </div>
        </div>

        <p style={{
          textAlign: "center",
          color: "var(--text-muted)",
          fontSize: 13,
          marginTop: 16,
          fontStyle: "italic",
          fontFamily: "var(--mono)",
        }}>
          {lang === "pt"
            ? "// simulação interativa — você pode digitar também"
            : "// interactive simulation — you can type too"}
        </p>
      </div>
    </section>
  );
}
