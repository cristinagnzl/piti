"use client";

import Link from "next/link";
import { useState } from "react";
import { TabBar } from "@/components/TabBar";
import { Back, Chevron } from "@/components/Icons";
import { useNow } from "@/components/Theme";
import { DAY, dayKey, startOfDay, useStore } from "@/lib/store";
import { dayNumber, isQuitting } from "@/lib/calc";

const mono = { fontFamily: "var(--mono)" } as const;
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DOW = ["L", "M", "X", "J", "V", "S", "D"];
const box: React.CSSProperties = { background: "var(--paper-2)", borderRadius: 20, padding: "14px 16px", marginTop: 12 };
const linkRow: React.CSSProperties = { display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 44, marginTop: 6, fontSize: 15, fontWeight: 700, textDecoration: "none", color: "var(--ink)" };

function Label({ children }: { children: React.ReactNode }) {
  return <p style={{ ...mono, margin: 0, fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-body)" }}>{children}</p>;
}

function hhmm(ts: number) {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function Historial() {
  const st = useStore();
  const now = useNow();
  const today = startOfDay(now);
  const [sel, setSel] = useState(today);
  const [weekOff, setWeekOff] = useState(0);
  const s = st.settings;
  const sub = isQuitting(s, "porro") ? "porro" : "tabaco";

  const dow = (new Date(today).getDay() + 6) % 7;
  const monday = startOfDay(today - dow * DAY + 3 * 3600000) + weekOff * 7 * DAY;
  const week = Array.from({ length: 7 }, (_, i) => startOfDay(monday + i * DAY + 3 * 3600000));
  const selD = new Date(sel);
  const monthSlips = st.slips.filter((x) => {
    const d = new Date(x.ts);
    return d.getMonth() === selD.getMonth() && d.getFullYear() === selD.getFullYear();
  }).length;
  const firstStart = Math.min(s.startPorros, s.startTabaco);

  const key = dayKey(sel);
  const slips = st.slips.filter((x) => dayKey(x.ts) === key);
  const cravings = st.cravings.filter((x) => dayKey(x.ts) === key && x.outcome === "superada");
  const compromiso = !!st.compromisos[key];
  const cierre = st.cierres[key];
  const sint = st.sintomas[key] || [];
  const ex = Object.keys(st.ejerciciosHechos).filter((k) => k.startsWith(key + ":")).length;
  const isFuture = sel > today;
  const before = sel < startOfDay(firstStart);
  const dn = dayNumber(st, sub, sel);
  const title = isFuture ? "Aún no ha llegado" : before ? "Antes de empezar" : slips.length ? "Un día con desliz" : "Un día sin humo";

  return (
    <div className="sky">
      <main style={{ position: "relative", maxWidth: 480, margin: "0 auto" }}>
        <div style={{ padding: "calc(env(safe-area-inset-top) + 18px) 16px 18px" }}>
          <h1 style={{ margin: 0, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}>Historial</h1>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
              <button type="button" aria-label="Semana anterior" onClick={() => setWeekOff(weekOff - 1)} style={{ width: 36, height: 44, border: 0, background: "none", color: "var(--ink)", cursor: "pointer", marginLeft: -10 }}><Back /></button>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.03em" }}>{MONTHS[new Date(week[3]).getMonth()]}</h2>
              {weekOff < 0 && (
                <button type="button" aria-label="Semana siguiente" onClick={() => setWeekOff(weekOff + 1)} style={{ width: 36, height: 44, border: 0, background: "none", color: "var(--ink)", cursor: "pointer", transform: "scaleX(-1)" }}><Back /></button>
              )}
            </div>
            <span style={{ ...mono, fontSize: 10.5, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
              {Math.max(0, dayNumber(st, sub, now))} sin {sub === "porro" ? "porros" : "tabaco"} · {monthSlips} {monthSlips === 1 ? "desliz" : "deslices"}
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", marginTop: 14 }}>
            {week.map((d, i) => {
              const k = dayKey(d);
              const isSel = d === sel;
              const past = d <= today && d >= startOfDay(firstStart);
              const slip = st.slips.some((x) => dayKey(x.ts) === k);
              return (
                <div key={d} style={{ display: "grid", justifyItems: "center", gap: 6 }}>
                  <span style={{ ...mono, fontSize: 10, letterSpacing: "0.06em" }}>{DOW[i]}</span>
                  <button
                    type="button"
                    aria-label={`${new Date(d).getDate()} de ${MONTHS[new Date(d).getMonth()]}`}
                    aria-current={d === today ? "date" : undefined}
                    aria-pressed={isSel}
                    onClick={() => setSel(d)}
                    style={{ position: "relative", width: 44, height: 44, border: 0, borderRadius: 14, fontSize: 17, fontWeight: 800, cursor: "pointer", background: isSel ? "#1d1a17" : past ? "var(--chip)" : "transparent", color: isSel ? "#f5f5f0" : past ? "var(--ink)" : "var(--ink-body)", boxShadow: isSel ? "0 0 0 3px rgba(29,26,23,0.15)" : "none" }}
                  >
                    {new Date(d).getDate()}
                    {past && !isSel && <span style={{ position: "absolute", bottom: 5, left: "50%", width: 5, height: 5, marginLeft: -2.5, borderRadius: "50%", background: slip ? "var(--terra)" : "var(--olive-deep)" }} />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        <section aria-label={`${selD.getDate()} de ${MONTHS[selD.getMonth()]}`} style={{ minHeight: "60dvh", background: "var(--paper)", borderRadius: "30px 30px 0 0", padding: "10px 18px calc(env(safe-area-inset-bottom) + 120px)", boxShadow: "0 -18px 40px -24px rgba(29,26,23,0.35)" }}>
          <span aria-hidden="true" style={{ display: "block", width: 38, height: 5, borderRadius: 3, background: "var(--line-strong)", margin: "0 auto 14px" }} />
          <p className="eyebrow" style={slips.length ? { color: "var(--terra-text)" } : undefined}>{title}</p>
          <h2 style={{ margin: "6px 0 16px", fontSize: 26, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05 }}>
            {selD.getDate()} de {MONTHS[selD.getMonth()]} de {selD.getFullYear()}
          </h2>
          {!isFuture && (
            <>
              <div style={{ ...box, marginTop: 0 }}>
                <Label>Registrado</Label>
                {slips.length === 0 ? (
                  <p style={{ margin: "8px 0 0", fontSize: 15, color: "var(--ink-body)" }}>{before ? "Todavía no habías empezado." : `Nada que apuntar. Día ${dn} sin ${sub === "porro" ? "porros" : "tabaco"}.`}</p>
                ) : (
                  <div style={{ marginTop: 8 }}>
                    {slips.map((x) => (
                      <div key={x.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderTop: "1px solid var(--line)" }}>
                        <span style={{ ...mono, fontSize: 13, fontWeight: 500 }}>{hhmm(x.ts)}</span>
                        <span style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>
                          {x.qty} {x.kind === "porro" ? (x.qty === 1 ? "porro" : "porros") : x.qty === 1 ? "liado" : "liados"}
                        </span>
                        {x.trigger && <span style={{ ...mono, fontSize: 11, color: "var(--ink-body)" }}>{x.trigger}</span>}
                      </div>
                    ))}
                  </div>
                )}
                {sel === today && (
                  <Link href="/registrar/" style={linkRow}>Apuntar un desliz<Chevron /></Link>
                )}
              </div>
              <div style={box}>
                <Label>Repaso del día</Label>
                {compromiso && <p style={{ margin: "8px 0 0", fontSize: 15, fontWeight: 700, color: "var(--olive-text)" }}>✓ Compromiso cumplido</p>}
                {cierre && <p style={{ margin: "8px 0 0", fontSize: 15, color: "var(--ink-body)" }}>Día cerrado{cierre.note ? `: «${cierre.note}»` : "."}</p>}
                {ex > 0 && <p style={{ margin: "8px 0 0", fontSize: 15, color: "var(--ink-body)" }}>{ex} {ex === 1 ? "ejercicio hecho" : "ejercicios hechos"}</p>}
                {!compromiso && !cierre && !ex && <p style={{ margin: "8px 0 0", fontSize: 15, color: "var(--ink-body)" }}>Sin repaso.</p>}
                {sel === today && !cierre && <Link href="/cerrar/" style={linkRow}>Cerrar el día<Chevron /></Link>}
              </div>
              <div style={box}>
                <Label>Ganas superadas</Label>
                {cravings.length ? (
                  <div style={{ marginTop: 8 }}>
                    {cravings.map((c) => (
                      <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderTop: "1px solid var(--line)" }}>
                        <span style={{ ...mono, fontSize: 13, fontWeight: 500 }}>{hhmm(c.ts)}</span>
                        <span style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{c.trigger || "Ganas"}</span>
                        <span style={{ ...mono, fontSize: 11, color: "var(--ink-body)" }}>{c.mins || 3} min</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ margin: "8px 0 0", fontSize: 15, color: "var(--ink-body)" }}>Ninguna apuntada.</p>
                )}
                {sel === today && <Link href="/apuntar-ganas/" style={linkRow}>Apuntar unas ganas que pasaron<Chevron /></Link>}
              </div>
              <div style={box}>
                <Label>Lo que notó tu cuerpo</Label>
                {sint.length ? (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
                    {sint.map((x) => (
                      <span key={x} style={{ height: 34, display: "inline-flex", alignItems: "center", padding: "0 14px", borderRadius: 999, background: "var(--paper)", fontSize: 13.5, fontWeight: 700 }}>{x}</span>
                    ))}
                  </div>
                ) : (
                  <p style={{ margin: "8px 0 0", fontSize: 15, color: "var(--ink-body)" }}>Nada apuntado.</p>
                )}
              </div>
            </>
          )}
        </section>
      </main>
      <TabBar />
    </div>
  );
}
