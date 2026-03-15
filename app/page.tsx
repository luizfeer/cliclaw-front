"use client";

import { useState, useEffect } from "react";
import { content, type Lang } from "@/lib/content";
import { TerminalHero } from "@/components/TerminalHero";
import { FeaturesSection } from "@/components/FeaturesSection";
import { InstallSection } from "@/components/InstallSection";
import { TelegramSim } from "@/components/TelegramSim";
import { CommandsSection } from "@/components/CommandsSection";

function Navbar({ lang, onToggleLang }: { lang: Lang; onToggleLang: () => void }) {
  const c = content[lang].nav;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--border)",
          padding: "0 24px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#top"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
          }}
        >
          <span style={{ fontSize: 22 }}>🦀</span>
          <span
            style={{
              fontFamily: "var(--mono)",
              fontWeight: 700,
              fontSize: 16,
              color: "var(--green)",
            }}
          >
            cli<span style={{ color: "var(--text-primary)" }}>claw</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#features" className="nav-link">{c.features}</a>
          <a href="#install" className="nav-link">{c.install}</a>
          <a href="#demo" className="nav-link">{c.demo}</a>
          <a href="#commands" className="nav-link">{c.commands}</a>
          <div style={{ width: 1, height: 20, background: "var(--border)", margin: "0 8px" }} />
          <a
            href="https://github.com/luizfeer/cliclaw"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "var(--green-glow)",
              border: "1px solid rgba(0,255,136,0.2)",
              color: "var(--green)",
              padding: "6px 14px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "none",
              transition: "all 0.2s",
            }}
          >
            {c.github}
          </a>
          {/* Lang toggle */}
          <button
            onClick={onToggleLang}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-secondary)",
              padding: "6px 12px",
              borderRadius: 8,
              fontSize: 12,
              fontFamily: "var(--mono)",
              cursor: "pointer",
              transition: "all 0.2s",
              marginLeft: 4,
            }}
          >
            {lang === "en" ? "🇧🇷 PT" : "🇺🇸 EN"}
          </button>
        </div>

        {/* Mobile Toggle & Setup */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onToggleLang}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-secondary)",
              padding: "6px 10px",
              borderRadius: 6,
              fontSize: 11,
              fontFamily: "var(--mono)",
              cursor: "pointer",
            }}
          >
            {lang === "en" ? "🇧🇷 PT" : "🇺🇸 EN"}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-primary)",
              cursor: "pointer",
              padding: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            position: "fixed",
            top: 60,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(10,10,10,0.98)",
            backdropFilter: "blur(12px)",
            zIndex: 99,
            display: "flex",
            flexDirection: "column",
            padding: "24px",
            gap: "16px",
            borderTop: "1px solid var(--border)",
          }}
        >
          <a href="#features" className="nav-link" style={{ fontSize: 16 }} onClick={() => setMenuOpen(false)}>{c.features}</a>
          <a href="#install" className="nav-link" style={{ fontSize: 16 }} onClick={() => setMenuOpen(false)}>{c.install}</a>
          <a href="#demo" className="nav-link" style={{ fontSize: 16 }} onClick={() => setMenuOpen(false)}>{c.demo}</a>
          <a href="#commands" className="nav-link" style={{ fontSize: 16 }} onClick={() => setMenuOpen(false)}>{c.commands}</a>
          <div style={{ height: 1, width: "100%", background: "var(--border)", margin: "8px 0" }} />
          <a
            href="https://github.com/luizfeer/cliclaw"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            style={{
              background: "var(--green-glow)",
              border: "1px solid rgba(0,255,136,0.2)",
              color: "var(--green)",
              padding: "12px 16px",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: "none",
              display: "flex",
              justifyContent: "center",
              marginTop: "8px"
            }}
          >
            ⭐ {c.github}
          </a>
        </div>
      )}
    </>
  );
}

function HeroInstallCommand() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("npm install -g cliclaw");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onClick={handleCopy}
      style={{
        marginTop: 32,
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: copied ? "rgba(0, 255, 136, 0.05)" : "var(--bg-card)",
        border: "1px solid",
        borderColor: copied ? "rgba(0, 255, 136, 0.3)" : "var(--border)",
        borderRadius: 10,
        padding: "10px 16px",
        maxWidth: 420,
        cursor: "pointer",
        transition: "all 0.2s",
        position: "relative",
      }}
      className="hover:border-[var(--border-hover)]"
    >
      <span style={{ color: "var(--text-muted)", fontSize: 13, fontFamily: "var(--mono)" }}>$</span>
      <code
        style={{
          fontFamily: "var(--mono)",
          fontSize: 13,
          color: "var(--green)",
          flex: 1,
        }}
      >
        npm install -g cliclaw
      </code>
      <span
        style={{
          fontSize: 12,
          fontFamily: "var(--mono)",
          color: copied ? "var(--green)" : "var(--text-muted)",
          opacity: copied ? 1 : 0.5,
          transition: "all 0.2s"
        }}
      >
        {copied ? "✓ copied" : "copy"}
      </span>
    </div>
  );
}

function HeroSection({ lang }: { lang: Lang }) {
  const c = content[lang].hero;

  return (
    <section
      id="top"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "100px 24px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />
      {/* Glow blob */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "5%",
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(0,255,136,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "0%",
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="flex flex-col lg:grid lg:grid-cols-2 lg:items-center"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
          gap: 60,
        }}
      >
        {/* Left: text */}
        <div>
          <div className="status-badge animate-up animate-delay-1" style={{ marginBottom: 24 }}>
            {c.badge}
          </div>

          <h1
            className="animate-up animate-delay-2"
            style={{
              fontSize: "clamp(36px, 5vw, 60px)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              marginBottom: 8,
            }}
          >
            <span className="green-text glow-green">{c.headline}</span>
            <br />
            <span style={{ color: "var(--text-primary)" }}>{c.headlineSub}</span>
          </h1>

          <p
            className="animate-up animate-delay-3"
            style={{
              fontSize: 17,
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              marginTop: 20,
              marginBottom: 36,
              maxWidth: 520,
            }}
          >
            {c.description}
          </p>

          <div className="animate-up animate-delay-4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a
              href="https://github.com/luizfeer/cliclaw"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--green)",
                color: "#000",
                padding: "12px 24px",
                borderRadius: 10,
                fontWeight: 700,
                textDecoration: "none",
                fontSize: 15,
                display: "flex",
                alignItems: "center",
                gap: 8,
                transition: "all 0.2s",
              }}
            >
              ⭐ {c.ctaGithub}
            </a>
            <a
              href="https://www.npmjs.com/package/cliclaw"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "transparent",
                color: "var(--text-primary)",
                border: "1px solid var(--border-hover)",
                padding: "12px 24px",
                borderRadius: 10,
                fontWeight: 600,
                textDecoration: "none",
                fontSize: 15,
                display: "flex",
                alignItems: "center",
                gap: 8,
                transition: "all 0.2s",
              }}
            >
              📦 {c.ctaNpm}
            </a>
          </div>

          {/* Quick install */}
          <HeroInstallCommand />
        </div>

        {/* Right: terminal */}
        <div className="animate-up animate-delay-2">
          <TerminalHero lang={lang} />
        </div>
      </div>
    </section>
  );
}

function CTASection({ lang }: { lang: Lang }) {
  const c = content[lang].cta;
  const footer = content[lang].footer;

  return (
    <section
      style={{
        padding: "80px 24px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, rgba(0,255,136,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", maxWidth: 600, margin: "0 auto" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🦀</div>
        <h2
          style={{
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 900,
            letterSpacing: "-0.02em",
            marginBottom: 12,
          }}
        >
          {c.title}
        </h2>
        <p style={{ color: "var(--text-secondary)", fontSize: 16, marginBottom: 36 }}>
          {c.subtitle}
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="https://github.com/luizfeer/cliclaw"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "var(--green)",
              color: "#000",
              padding: "14px 28px",
              borderRadius: 10,
              fontWeight: 700,
              textDecoration: "none",
              fontSize: 15,
            }}
          >
            ⭐ {c.github}
          </a>
          <a
            href="https://www.npmjs.com/package/cliclaw"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "transparent",
              color: "var(--text-primary)",
              border: "1px solid var(--border-hover)",
              padding: "14px 28px",
              borderRadius: 10,
              fontWeight: 600,
              textDecoration: "none",
              fontSize: 15,
            }}
          >
            📦 {c.npm}
          </a>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: 64,
            paddingTop: 24,
            borderTop: "1px solid var(--border)",
            color: "var(--text-muted)",
            fontSize: 13,
            fontFamily: "var(--mono)",
            display: "flex",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <span>
            {footer.built}{" "}
            <a
              href="https://github.com/luizfeer"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--green)", textDecoration: "none" }}
            >
              @luizfeer
            </a>
          </span>
          <span>•</span>
          <span>{footer.license}</span>
          <span>•</span>
          <a
            href="https://www.npmjs.com/package/cliclaw"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--purple)", textDecoration: "none" }}
          >
            {footer.npm}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith("pt")) {
        setLang("pt");
        document.documentElement.lang = "pt";
      } else {
        document.documentElement.lang = "en";
      }
    }
  }, []);

  const toggleLang = () => {
    setLang((l) => {
      const newLang = l === "en" ? "pt" : "en";
      document.documentElement.lang = newLang;
      return newLang;
    });
  };

  return (
    <>
      <Navbar lang={lang} onToggleLang={toggleLang} />
      <main>
        <HeroSection lang={lang} />
        <hr className="section-sep" style={{ margin: 0 }} />
        <FeaturesSection lang={lang} />
        <hr className="section-sep" style={{ margin: 0 }} />
        <InstallSection lang={lang} />
        <hr className="section-sep" style={{ margin: 0 }} />
        <TelegramSim lang={lang} />
        <hr className="section-sep" style={{ margin: 0 }} />
        <CommandsSection lang={lang} />
        <CTASection lang={lang} />
      </main>
    </>
  );
}
