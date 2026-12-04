"use client";

import Link from "next/link";
import { Sheet, btnSoft, useClose } from "@/components/Sheet";
import { useStore } from "@/lib/store";
import { dayNumber, eur, eurShort, notSmoked, saved, savedPerDay, savedTotal } from "@/lib/calc";

export default function Dinero() {
  const st = useStore();
  const close = useClose();
  const s = st.settings;
  const total = savedTotal(st);
  const perDay = savedPerDay(st);
  const days = Math.max(dayNumber(st, "porro"), dayNumber(st, "tabaco"));
  const pct = Math.min(100, Math.round((total / Math.max(1, s.meta.importe)) * 100));
  const left = Math.max(0, s.meta.importe - total);
  const daysLeft = perDay > 0 ? Math.ceil(left / perDay) : 0;
  const mono = { fontFamily: "var(--mono)" } as const;
  const rows = [
    s.quitPorros && { img: "/fotos/porro.webp", label: `${notSmoked(st, "porro")} porros`, v: saved(st, "porro") },
    s.quitTabaco && { img: "/fotos/piti.webp", label: `${notSmoked(st, "tabaco")} liados`, v: saved(st, "tabaco") },
  ].filter(Boolean) as { img: string; label: string; v: number }[];
  return (
    <Sheet label="Dinero en el bolsillo">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p className="eyebrow">Dinero en el bolsillo</p>
        <button type="button" onClick={close} style={{ height: 44, padding: "0 4px", border: 0, background: "none", fontSize: 16, fontWeight: 700, color: "var(--olive-text)", cursor: "pointer" }}>Listo</button>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 10, marginTop: 4 }}>
        <div>
          <p style={{ margin: 0, fontSize: 64, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.9 }}>{eur(total)}</p>
          <p style={{ margin: "8px 0 0", fontSize: 15, fontWeight: 600, color: "var(--ink-body)" }}>en {days} {days === 1 ? "día" : "días"} · {eur(perDay)} al día</p>
        </div>
        <img src="/fotos/monedas.webp" alt="" style={{ width: 92, height: "auto", marginBottom: -6 }} />
      </div>
      <p className="eyebrow" style={{ marginTop: 22 }}>De dónde sale</p>
      {rows.map((r, i) => (
        <div key={r.label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
          <img src={r.img} alt="" style={{ flex: "none", width: 54, height: "auto" }} />
          <span style={{ flex: 1, fontSize: 15.5, fontWeight: 600 }}>{r.label}</span>
          <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{eur(r.v)}</span>
        </div>
      ))}
      <p className="eyebrow" style={{ marginTop: 18 }}>Si sigues así</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
        {[
          [perDay * 30.4, "en un mes"],
          [perDay * 182.5, "en 6 meses"],
          [perDay * 365, "en un año"],
        ].map(([v, l]) => (
          <div key={l as string} style={{ background: "var(--olive-soft)", borderRadius: 16, padding: 12 }}>
            <p style={{ margin: 0, fontSize: 22, fontWeight: 800, letterSpacing: "-0.04em" }}>{eurShort(v as number)}</p>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, fontWeight: 600, color: "var(--ink-body)" }}>{l}</p>
          </div>
        ))}
      </div>
      <p className="eyebrow" style={{ marginTop: 20 }}>Tu meta</p>
      <div style={{ marginTop: 8, display: "flex", gap: 14, alignItems: "center", background: "var(--ground)", borderRadius: 20, padding: "12px 14px" }}>
        <img src="/fotos/hucha.webp" alt="Hucha" style={{ flex: "none", width: 74, height: "auto" }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "baseline" }}>
            <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em" }}>{s.meta.nombre}</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--olive-text)" }}>{pct} %</span>
          </div>
          <span style={{ display: "block", marginTop: 8, height: 10, borderRadius: 5, background: "rgba(29,26,23,0.08)", overflow: "hidden" }}>
            <span style={{ display: "block", width: `${pct}%`, height: "100%", borderRadius: 5, background: "var(--olive)" }} />
          </span>
          <p style={{ ...mono, margin: "6px 0 0", fontSize: 12, color: "var(--ink-body)", fontFamily: "var(--display)" }}>
            {left > 0 ? `${total.toLocaleString("es-ES", { maximumFractionDigits: 2 })} de ${eur(s.meta.importe, 0)} · te faltan ${daysLeft} ${daysLeft === 1 ? "día" : "días"}` : "¡Conseguida! Date el gusto."}
          </p>
        </div>
      </div>
      <Link href="/ajustes/" style={{ ...btnSoft, marginTop: 12 }}>Cambiar meta o precios</Link>
    </Sheet>
  );
}
