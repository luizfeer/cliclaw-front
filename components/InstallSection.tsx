"use client";

import { useState } from "react";
import { content, type Lang } from "@/lib/content";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlightLine = (line: string) => {
    if (line.startsWith("#")) {
      return <span style={{ color: "#6e7681" }}>{line}</span>;
    }
    if (line.startsWith("git ") || line.startsWith("npm ") || line.startsWith("npx ") || line.startsWith("pm2 ") || line.startsWith("curl ") || line.startsWith("sudo ") || line.startsWith("cd ") || line.startsWith("cp ") || line.startsWith("nano ") || line.startsWith("claude") || line.startsWith("codex")) {
      const parts = line.split(" ");
      return (
        <>
          <span style={{ color: "var(--green)" }}>{parts[0]}</span>
          {parts.length > 1 && <span style={{ color: "#e6edf3" }}>{" " + parts.slice(1).join(" ")}</span>}
        </>
      );
    }
    if (line.includes("=")) {
      const [k, ...v] = line.split("=");
      return (
        <>
          <span style={{ color: "#ffa657" }}>{k}</span>
          <span style={{ color: "#6e7681" }}>{"="}</span>
          <span style={{ color: "#a5d6ff" }}>{v.join("=")}</span>
        </>
      );
    }
    return <span style={{ color: "#e6edf3" }}>{line}</span>;
  };

  return (
    <div className="code-block" style={{ position: "relative" }}>
      <button
        onClick={handleCopy}
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          background: copied ? "rgba(0,255,136,0.15)" : "rgba(255,255,255,0.05)",
          border: "1px solid",
          borderColor: copied ? "rgba(0,255,136,0.4)" : "rgba(255,255,255,0.1)",
          color: copied ? "var(--green)" : "#888",
          padding: "4px 10px",
          borderRadius: 6,
          fontSize: 12,
          fontFamily: "var(--mono)",
          cursor: "pointer",
          transition: "all 0.2s",
        }}
      >
        {copied ? "✓ copied" : "copy"}
      </button>
      <pre style={{ margin: 0, whiteSpace: "pre-wrap", paddingRight: 60 }}>
        {code.split("\n").map((line, i) => (
          <div key={i}>{highlightLine(line)}</div>
        ))}
      </pre>
    </div>
  );
}

export function InstallSection({ lang }: { lang: Lang }) {
  const c = content[lang].install;
  const tabs = content[lang].install.tabs;
  const [activeTab, setActiveTab] = useState("install");

  const handleTabChange = (val: string) => {
    setActiveTab(val);
    
    // Automatically scroll the tabs container on mobile
    // Using setTimeout to allow the DOM to update first
    setTimeout(() => {
      const tabsList = document.querySelector(".terminal-tabs-list") as HTMLElement;
      const selectedTab = document.querySelector(`.terminal-tabs-trigger[value="${val}"]`) as HTMLElement;
      
      if (tabsList && selectedTab) {
        const listRect = tabsList.getBoundingClientRect();
        const tabRect = selectedTab.getBoundingClientRect();
        
        // Exact distance needed to center the tab inside the list's visible area
        const tabCenter = tabRect.left + (tabRect.width / 2);
        const listCenter = listRect.left + (listRect.width / 2);
        const scrollDiff = tabCenter - listCenter;

        tabsList.scrollBy({
          left: scrollDiff,
          behavior: "smooth"
        });
      }
    }, 50);
  };

  return (
    <section id="install" style={{ padding: "80px 24px", background: "var(--bg-secondary)" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 className="section-title">{c.title}</h2>
          <p className="section-subtitle">{c.subtitle}</p>
        </div>

        <div className="terminal" style={{ marginTop: 32, boxShadow: "0 12px 32px rgba(0,0,0,0.5)" }}>
          <div className="terminal-bar">
            <div className="terminal-dot red" />
            <div className="terminal-dot yellow" />
            <div className="terminal-dot green" />
            <span className="terminal-title">bash — {activeTab}</span>
          </div>

          <Tabs value={activeTab} onValueChange={(val) => handleTabChange(val as string)}>
            <TabsList className="terminal-tabs-list">
              <TabsTrigger value="install" className={cn("terminal-tabs-trigger", activeTab === "install" ? "active-tab" : "")}>{tabs.install}</TabsTrigger>
              <TabsTrigger value="node" className={cn("terminal-tabs-trigger", activeTab === "node" ? "active-tab" : "")}>{tabs.node}</TabsTrigger>
              <TabsTrigger value="configure" className={cn("terminal-tabs-trigger", activeTab === "configure" ? "active-tab" : "")}>{tabs.configure}</TabsTrigger>
              <TabsTrigger value="start" className={cn("terminal-tabs-trigger", activeTab === "start" ? "active-tab" : "")}>{tabs.start}</TabsTrigger>
            </TabsList>
            <TabsContent value="install">
              <CodeBlock code={c.steps.install} />
            </TabsContent>
            <TabsContent value="node">
              <CodeBlock code={c.steps.node} />
            </TabsContent>
            <TabsContent value="configure">
              <CodeBlock code={c.steps.configure} />
            </TabsContent>
            <TabsContent value="start">
              <CodeBlock code={c.steps.start} />
            </TabsContent>
          </Tabs>
        </div>

        {/* Telegram setup */}
        <div
          style={{
            marginTop: 40,
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: 24,
          }}
        >
          <h3
            style={{
              fontFamily: "var(--mono)",
              color: "var(--purple)",
              fontSize: 14,
              fontWeight: 700,
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>📱</span> {c.telegramSetup.title}
          </h3>
          <ol style={{ margin: 0, padding: "0 0 0 20px" }}>
            {c.telegramSetup.steps.map((step, i) => (
              <li
                key={i}
                style={{
                  color: "var(--text-secondary)",
                  fontSize: 14,
                  lineHeight: 1.7,
                  padding: "4px 0",
                }}
              >
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
