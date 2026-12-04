"use client";

import { Back } from "./Icons";
import { useClose } from "./Sheet";

/** Pantalla interior: atrás, etiqueta, titular resaltado. */
export function Inner({ eyebrow, title, hl, children, back = "/" }: { eyebrow: string; title: string; hl?: string; children: React.ReactNode; back?: string }) {
  const close = useClose(back);
  let head: React.ReactNode = title;
  if (hl && title.includes(hl)) {
    const i = title.lastIndexOf(hl);
    head = (
      <>
        {title.slice(0, i)}
        <span className="hl">{hl}</span>
        {title.slice(i + hl.length)}
      </>
    );
  }
  return (
    <div className="sky">
      <main className="page" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 40px)" }}>
        <header style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            onClick={close}
            aria-label="Atrás"
            style={{ flex: "none", width: 44, height: 44, border: 0, borderRadius: "50%", background: "var(--chip)", boxShadow: "0 1px 0 var(--chip-edge) inset", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--ink)" }}
          >
            <Back />
          </button>
          <p style={{ margin: 0, fontFamily: "var(--mono)", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink)" }}>{eyebrow}</p>
        </header>
        <h1 style={{ margin: "20px 4px 0", fontSize: 40, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.02 }}>{head}</h1>
        {children}
      </main>
    </div>
  );
}

export function Steps({ steps }: { steps: string[] }) {
  return (
    <ol style={{ listStyle: "none", margin: "10px 0 14px", padding: 0 }}>
      {steps.map((s, i) => (
        <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "8px 0" }}>
          <span style={{ flex: "none", width: 26, height: 26, borderRadius: "50%", background: "var(--olive-soft)", color: "var(--olive-text)", fontFamily: "var(--mono)", fontSize: 12, fontWeight: 500, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
          <span style={{ fontSize: 15, lineHeight: 1.4 }}>{s}</span>
        </li>
      ))}
    </ol>
  );
}
