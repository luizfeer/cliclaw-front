"use client";

import { content, type Lang } from "@/lib/content";

export function CommandsSection({ lang }: { lang: Lang }) {
  const c = content[lang].commands;

  return (
    <section
      id="commands"
      style={{
        padding: "80px 24px",
        background: "var(--bg-secondary)",
      }}
    >
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 className="section-title">{c.title}</h2>
          <p className="section-subtitle">{c.subtitle}</p>
        </div>

        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "8px 24px",
          }}
        >
          {c.items.map((item, i) => (
            <div key={i} className="cmd-row">
              <div>
                <span className="cmd-chip">{item.cmd}</span>
              </div>
              <div style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div
          style={{
            marginTop: 32,
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "12px 20px",
              borderBottom: "1px solid var(--border)",
              fontFamily: "var(--mono)",
              fontSize: 13,
              color: "var(--text-muted)",
            }}
          >
            {lang === "pt" ? "// como funciona internamente" : "// how it works internally"}
          </div>
          <div className="code-block" style={{ border: "none", borderRadius: 0 }}>
            <pre style={{ margin: 0 }}>{`Message in forum topic
  ↓ Resolve session by thread_id
  ↓ Lock session (prevent concurrent calls)
  ↓ Send "⚙️ Processing..." + typing loop
  ↓ Spawn CLI:
      claude --resume <id> -p "msg"
      codex exec resume <thread> --json "msg"
  ↓ Process runs to completion
  ↓ Delete "Processing..." → send HTML response`}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}
