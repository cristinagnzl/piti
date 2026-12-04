"use client";

import Link from "next/link";
import { useState } from "react";
import { TabBar } from "@/components/TabBar";
import { Chevron } from "@/components/Icons";
import { useNow } from "@/components/Theme";
import { setState, useStore, Sub } from "@/lib/store";
import { AREAS, areaPct, bodyPct, eur, fmtDate, inDays, isQuitting, loose, milestoneState, notSmoked, saved } from "@/lib/calc";
import { AREA_INFO, stageOf } from "@/lib/areas";
import { constancy, habitScore, streaks } from "@/lib/stats";
import { StageBars } from "@/components/StageBars";

const mono = { fontFamily: "var(--mono)" } as const;

const HITOS = [
  { d: 1, t: "Las ganas en su pico" },
  { d: 3, t: "Sin nicotina" },
  { d: 7, t: "Lo peor ya pasó" },
  { d: 14, t: "El sueño se asienta" },
  { d: 28, t: "Receptores de vuelta" },
  { d: 90, t: "Respirar mejor" },
];

export default function Progreso() {
  const st = useStore();
  const now = useNow();
  const s = st.settings;
  const sub: Sub = isQuitting(s, st.sub) ? st.sub : s.quitPorros ? "porro" : "tabaco";
  const body = AREAS.filter((a) => a.group === "cuerpo");
  const mind = AREAS.filter((a) => a.group === "mente");
  const top = [...AREAS].map((a) => ({ a, p: areaPct(st, a, now) })).sort((x, y) => y.p - x.p)[0];
  const ms = milestoneState(st, now);
  const days = ms.t / 86400000;
  const nextH = HITOS.find((h) => h.d > days);

  return (
    <div className="sky">
      <main className="page">
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ margin: 0, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}>Progreso</h1>
          <span style={{ ...mono, height: 28, display: "inline-flex", alignItems: "center", padding: "0 12px", borderRadius: 999, background: "var(--chip)", fontSize: 11, fontWeight: 500 }}>{fmtDate(now).toUpperCase()}</span>
        </header>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 12, marginTop: 16 }}>
          <span style={{ fontSize: 76, fontWeight: 800, letterSpacing: "-0.055em", lineHeight: 0.86 }}>
            {bodyPct(st, now)}
            <span style={{ fontSize: 44 }}>%</span>
          </span>
          <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.1, paddingBottom: 4, maxWidth: "9.5em" }}>recuperación de tu cuerpo y tu mente</span>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 15, fontWeight: 500 }}>
          {top.p > 0 ? `Tu ${top.a.name.toLowerCase()} está al ${top.p} % y subiendo.` : "Tu recuperación empieza hoy."}
        </p>

        <AreaCard title="Tu cuerpo" areas={body} now={now} />
        <AreaCard title="Tu mente" areas={mind} now={now} />
        <p style={{ margin: "12px 4px 0", fontSize: 12, lineHeight: 1.4, color: "var(--ink-body)" }}>
          Cronología: datos de la OMS, el NHS y los CDC sobre dejar de fumar, y estudios sobre la abstinencia de cannabis (Budney 2004, Hirvonen 2012).
        </p>

        <section className="card" style={{ marginTop: 16, padding: "16px 18px" }}>
          <p className="eyebrow">Hitos</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8, marginTop: 12 }}>
            {HITOS.map((h) => {
              const done = days >= h.d;
              const at = ms.start + h.d * 86400000;
              return (
                <div key={h.d} style={{ padding: "12px 6px 10px", borderRadius: 18, background: "var(--paper-2)", textAlign: "center" }}>
                  <span style={{ width: 50, height: 50, margin: "0 auto", borderRadius: "50%", border: done ? "2px solid var(--ink)" : "2px dashed var(--line-strong)", background: done ? "var(--ink)" : "var(--paper)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: done ? "var(--ink-inverse)" : "var(--ink)" }}>
                    <span style={{ fontSize: 19, fontWeight: 800, lineHeight: 1 }}>{h.d}</span>
                    <span style={{ ...mono, fontSize: 8, letterSpacing: "0.06em" }}>DÍAS</span>
                  </span>
                  <span style={{ display: "block", marginTop: 8, fontSize: 12.5, fontWeight: 700, lineHeight: 1.2 }}>{h.t}</span>
                  <span style={{ ...mono, display: "block", marginTop: 4, fontSize: 9.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-body)" }}>
                    {done ? `Día ${h.d}` : inDays(at, now)}
                  </span>
                </div>
              );
            })}
          </div>
          {nextH && (
            <p style={{ margin: "12px 0 0", fontSize: 14, color: "var(--ink-body)" }}>
              Siguiente: {nextH.t.toLowerCase()} · {inDays(ms.start + nextH.d * 86400000, now).toLowerCase()}
            </p>
          )}
          <Link href="/linea/" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--line)", textDecoration: "none", minHeight: 32 }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>Todos los hitos</span>
            <Chevron />
          </Link>
        </section>

        {s.quitPorros && s.quitTabaco && (
          <div role="tablist" aria-label="Qué ver" style={{ marginTop: 28, display: "inline-flex", gap: 2, padding: 3, borderRadius: 999, background: "rgba(29,26,23,0.1)", boxShadow: "inset 0 1px 2px rgba(29,26,23,0.12)" }}>
            {(["tabaco", "porro"] as Sub[]).map((k) => (
              <button key={k} type="button" role="tab" aria-selected={sub === k} onClick={() => setState({ sub: k })} style={{ height: 36, minWidth: 112, padding: "0 16px", border: 0, borderRadius: 999, fontSize: 14, fontWeight: 700, cursor: "pointer", background: sub === k ? "var(--paper)" : "transparent", color: sub === k ? "var(--ink)" : "var(--ink-body)", boxShadow: sub === k ? "0 1px 0 rgba(255,255,255,0.75) inset, 0 4px 10px -6px rgba(29,26,23,0.5)" : "none" }}>
                {k === "porro" ? "Porros" : "Tabaco"}
              </button>
            ))}
          </div>
        )}
        <Rachas sub={sub} now={now} />
        <Score sub={sub} now={now} />
        <DineroCard sub={sub} now={now} />
        <Link href="/ganas/" className="card press" style={{ marginTop: 16, padding: "16px 18px" }}>
          <p className="eyebrow">Ganas</p>
          <span style={{ display: "block", marginTop: 8, fontSize: 44, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1 }}>
            {st.cravings.filter((c) => c.kind === sub && c.outcome === "superada").length}
          </span>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--ink-body)" }}>superadas en total</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>De qué están hechas tus ganas</span>
            <Chevron />
          </div>
        </Link>
      </main>
      <TabBar />
    </div>
  );
}

function AreaCard({ title, areas, now }: { title: string; areas: typeof AREAS; now: number }) {
  const st = useStore();
  return (
    <section className="card" style={{ marginTop: 16, padding: "16px 18px 4px" }}>
      <p className="eyebrow">{title}</p>
      {areas.map((a, i) => {
        const p = areaPct(st, a, now);
        const { stage, fills } = stageOf(p);
        return (
          <Link key={a.id} href={`/organo/${a.id}/`} style={{ display: "block", padding: "14px 0 16px", borderTop: i ? "1px solid var(--line)" : "none", textDecoration: "none", color: "var(--ink)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ flex: 1 }}>
                <span style={{ display: "block", fontSize: 20, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}>{a.name}</span>
                <span style={{ ...mono, display: "block", marginTop: 5, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-body)" }}>Etapa {stage} de 4</span>
              </div>
              <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.05em" }}>
                {p}
                <span style={{ fontSize: 18 }}>%</span>
              </span>
              <Chevron />
            </div>
            <StageBars fills={fills} />
            <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>{AREA_INFO[a.id].line}</p>
          </Link>
        );
      })}
    </section>
  );
}

function Rachas({ sub, now }: { sub: Sub; now: number }) {
  const st = useStore();
  const [range, setRange] = useState<4 | 12 | 52>(12);
  const r = streaks(st, sub, now);
  const weeks = r.weeksFn ? r.weeksFn(range) : [];
  const max = 7;
  return (
    <section className="card" style={{ marginTop: 16, padding: "16px 18px" }}>
      <p className="eyebrow">Rachas</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8, marginTop: 12 }}>
        {[
          [r.current, "Racha actual"],
          [r.longest, "Racha más larga"],
          [r.clean, "Días sin fumar"],
        ].map(([n, l]) => (
          <div key={l}>
            <span style={{ display: "block", fontSize: 30, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>{n}</span>
            <span style={{ display: "block", marginTop: 4, fontSize: 13, color: "var(--ink-body)" }}>{l}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 4, marginTop: 16 }}>
        {([4, 12, 52] as const).map((x) => (
          <button key={x} type="button" aria-pressed={range === x} onClick={() => setRange(x)} style={{ ...mono, height: 32, padding: "0 10px", border: 0, display: "inline-flex", alignItems: "center", borderRadius: 999, fontSize: 10, cursor: "pointer", background: range === x ? "#1d1a17" : "transparent", color: range === x ? "#f5f5f0" : "var(--ink-body)" }}>
            {x === 52 ? "1A" : `${x}S`}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: range === 52 ? 1.5 : 5, marginTop: 8 }}>
        {weeks.map((n, i) => (
          <span key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", gap: 4, height: 120 }}>
            {range !== 52 && <span style={{ ...mono, fontSize: 9 }}>{n}</span>}
            <span style={{ width: "100%", height: n ? Math.max(4, (n / max) * 96) : 2, borderRadius: range === 52 ? 2 : 6, background: n ? "var(--olive)" : "var(--line-strong)" }} />
          </span>
        ))}
      </div>
      <div style={{ ...mono, display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 9, letterSpacing: "0.06em", color: "var(--ink-body)" }}>
        <span>{range === 52 ? "1 AÑO" : `${range} SEM`}</span>
        <span>{range === 52 ? "6 MESES" : `${range / 2} SEM`}</span>
        <span>AHORA</span>
      </div>
      <p style={{ margin: "10px 0 0", fontSize: 13, color: "var(--ink-body)" }}>
        Días sin fumar por semana, {range === 52 ? "el último año" : `las últimas ${range} semanas`}.
      </p>
    </section>
  );
}

function Score({ sub, now }: { sub: Sub; now: number }) {
  const st = useStore();
  const h = habitScore(st, sub, now);
  const c = constancy(st, now);
  return (
    <Link href="/puntuacion/" className="card press" style={{ marginTop: 16, padding: "16px 18px" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1 }}>{h.score}</span>
        <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em", flex: 1 }}>{h.label}</span>
        <Chevron />
      </div>
      <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--ink-body)" }}>
        sobre 100 · <strong style={{ fontWeight: 700, color: "var(--ink)" }}>Toca para ver cómo se calcula</strong>
      </p>
      <p style={{ margin: "16px 0 10px", fontSize: 16, fontWeight: 800, letterSpacing: "-0.02em" }}>Constancia</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px 12px" }}>
        {[
          [`${c.rate} %`, "Tasa de registro", "Últimos 30 días"],
          [c.registros, "Registros", "Histórico"],
          [c.superadas, "Ganas superadas", "Histórico"],
          [c.repasados, "Días repasados", "Histórico"],
        ].map(([n, l, k]) => (
          <div key={String(l)}>
            <span style={{ display: "block", fontSize: 28, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>{n}</span>
            <span style={{ display: "block", marginTop: 4, fontSize: 13, fontWeight: 600 }}>{l}</span>
            <span style={{ ...mono, display: "block", marginTop: 2, fontSize: 9.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-body)" }}>{k}</span>
          </div>
        ))}
      </div>
    </Link>
  );
}

function DineroCard({ sub, now }: { sub: Sub; now: number }) {
  const st = useStore();
  const n = notSmoked(st, sub, now);
  const isP = sub === "porro";
  const lib = Math.floor(n / Math.max(1, st.settings.papelUnidades));
  return (
    <Link href="/dinero/" className="card press" style={{ marginTop: 16, padding: "16px 18px" }}>
      <p className="eyebrow">Dinero</p>
      <span style={{ display: "block", marginTop: 8, fontSize: 44, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1 }}>{eur(saved(st, sub, now))}</span>
      <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--ink-body)" }}>
        {n} {isP ? "porros" : "liados"} que no fumaste
      </p>
      <span aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "4px 10px", marginTop: 12 }}>
        {Array.from({ length: Math.min(6, Math.max(1, n)) }).map((_, i) => (
          <img key={i} src={isP ? "/fotos/porro.webp" : "/fotos/piti.webp"} alt="" style={{ width: "100%", height: "auto", transform: `rotate(${[-4, 3, -2, 5, -3, 2][i]}deg)`, opacity: n ? 1 : 0.3 }} />
        ))}
      </span>
      <p style={{ ...mono, margin: "6px 0 0", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-body)" }}>
        {loose(st, sub, now)} sueltos{isP ? ` · ${lib} ${lib === 1 ? "librillo" : "librillos"}` : ""}
      </p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
        <span style={{ fontSize: 14, fontWeight: 700 }}>Todo el panorama del dinero</span>
        <Chevron />
      </div>
    </Link>
  );
}
