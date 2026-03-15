"use client";

import { content, type Lang } from "@/lib/content";

export function FeaturesSection({ lang }: { lang: Lang }) {
  const c = content[lang].features;

  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">{c.title}</h2>
          <p className="section-subtitle">{c.subtitle}</p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {c.items.map((item, i) => (
            <div
              key={i}
              className="feature-card"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div
                style={{
                  fontSize: 32,
                  marginBottom: 14,
                  lineHeight: 1,
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  marginBottom: 8,
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--text-secondary)",
                  lineHeight: 1.65,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
