"use client";

import { Inner } from "@/components/Inner";
import { useNow } from "@/components/Theme";
import { useStore } from "@/lib/store";
import { MILESTONES, dayNumber, fmtDate, inDays, isQuitting, milestoneState } from "@/lib/calc";

export default function Linea() {
  const st = useStore();
  const now = useNow();
  const m = milestoneState(st, now);
  const next = m.next;
  const sub = isQuitting(st.settings, "porro") ? "porro" : "tabaco";
  const title = next ? next.title : "Un año sin fumar";
  const words = title.split(" ");
  const nextIn = m.nextAt ? inDays(m.nextAt, now).toLowerCase() : "";
  return (
    <Inner eyebrow="Tu línea de recuperación" title={title} hl={words[words.length - 1]}>
      <p style={{ margin: "10px 4px 0", fontSize: 16, fontWeight: 500, lineHeight: 1.4, color: "var(--ink-body)" }}>
        Día {dayNumber(st, sub, now)} sin {sub === "porro" ? "porros" : "tabaco"}. Llevas {m.doneCount} de {MILESTONES.length} pasos
        {next ? `; el siguiente llega ${nextIn === "hoy" ? "hoy" : nextIn === "mañana" ? "mañana" : nextIn.replace("en ", "en ")}.` : "."}
      </p>
      <div style={{ margin: "18px 4px 0", display: "flex", gap: 4 }} aria-label={`${m.doneCount} de ${MILESTONES.length} pasos`}>
        {MILESTONES.map((x, i) => (
          <span key={x.key} style={{ flex: 1, height: 6, borderRadius: 3, background: i < m.doneCount ? "var(--ink)" : i === m.doneCount ? "var(--olive-deep)" : "rgba(255,255,255,0.7)" }} />
        ))}
      </div>
      <section className="card" style={{ marginTop: 22, padding: "20px 16px 2px" }}>
        {MILESTONES.map((x, i) => {
          const at = m.start + x.at;
          const done = i < m.doneCount;
          const cur = i === m.doneCount;
          const last = i === MILESTONES.length - 1;
          return (
            <div key={x.key} style={{ position: "relative", display: "flex", gap: 14, paddingBottom: 20 }}>
              {!last && <span aria-hidden="true" style={{ position: "absolute", left: 13, top: 30, bottom: -6, width: 2, background: done ? "var(--olive-deep)" : "var(--line)" }} />}
              <span style={{ position: "relative", flex: "none", width: 28, height: 28, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", background: done ? "var(--olive-deep)" : "var(--paper)", boxShadow: done ? "none" : cur ? "inset 0 0 0 3px var(--olive-deep), 0 0 0 6px rgba(122,127,58,0.18)" : "inset 0 0 0 1.5px var(--line-strong)" }}>
                {done && (
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.2 5 8.6 9.6 3.6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <div style={{ flex: 1, paddingTop: 2 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", color: done || cur ? "var(--olive-text)" : "var(--ink-muted)" }}>{x.short}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ink-muted)", whiteSpace: "nowrap" }}>
                    {fmtDate(at)}
                    {cur ? ` · ${inDays(at, now).toLowerCase()}` : ""}
                  </span>
                </div>
                <p style={{ margin: "4px 0 0", fontSize: 19, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: done || cur ? "var(--ink)" : "var(--ink-body)" }}>{x.title}</p>
                <p style={{ margin: "4px 0 0", fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>{x.text}</p>
              </div>
            </div>
          );
        })}
      </section>
      <p style={{ margin: "14px 8px 0", fontSize: 12.5, lineHeight: 1.45, color: "var(--ink-muted)" }}>
        Fechas contadas desde que lo dejaste, el {fmtDate(m.start, true)}. Fuentes: OMS, NHS, CDC; Budney 2004 (abstinencia de cannabis); Hirvonen 2012 (receptores CB1).
      </p>
    </Inner>
  );
}
