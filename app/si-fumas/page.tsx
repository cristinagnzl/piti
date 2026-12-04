"use client";

import Link from "next/link";
import { Sheet, btnOlive, btnGhost, h1Sheet, rowLine, useClose } from "@/components/Sheet";
import { useStore } from "@/lib/store";
import { dayNumber, eur, isQuitting, notSmoked, saved, unitPrice } from "@/lib/calc";

export default function SiFumas() {
  const st = useStore();
  const close = useClose();
  const s = st.settings;
  const sub = isQuitting(s, st.sub) ? st.sub : s.quitPorros ? "porro" : "tabaco";
  const isP = sub === "porro";
  const day = dayNumber(st, sub);
  const rows = isP
    ? [
        { t: "Esta noche", v: "peor sueño", d: `El THC altera el sueño REM que tu cuerpo lleva ${day} ${day === 1 ? "día" : "días"} recuperando.` },
        { t: "Nicotina", v: "72 h", d: "Cada porro lleva un cigarrillo entero. La nicotina tarda unas 72 horas en irse." },
        { t: "Las ganas", v: "vuelven", d: "Un porro despierta la curva de la abstinencia y las ganas suben unos días." },
        { t: "Dinero", v: eur(unitPrice(s, "porro")), d: "Hachís, tabaco y papel de un solo porro." },
      ]
    : [
        { t: "Nicotina", v: "72 h", d: "Un liado vuelve a meter nicotina. Tarda unas 72 horas en irse." },
        { t: "Monóxido", v: "24 h", d: "El monóxido de carbono vuelve a la sangre y quita sitio al oxígeno." },
        { t: "Las ganas", v: "vuelven", d: "Uno suele llamar a otro: las ganas suben los días siguientes." },
        { t: "Dinero", v: eur(unitPrice(s, "tabaco")), d: "Lo que cuesta un liado de tu bolsa." },
      ];
  return (
    <Sheet
      label="Si fumas ahora"
      footer={
        <>
          <button type="button" onClick={close} style={btnOlive}>
            Hoy no ✓
          </button>
          <Link href="/registrar/" replace style={btnGhost}>
            Apuntar {isP ? "un porro" : "un liado"} igualmente
          </Link>
        </>
      }
    >
      <h1 style={h1Sheet}>Si fumas ahora</h1>
      <p style={{ margin: "6px 0 16px", fontSize: 15, color: "var(--ink-body)" }}>
        Vas por el día {day} sin {isP ? "porros" : "tabaco"}. Esto es lo que cambia.
      </p>
      <p className="eyebrow" style={{ marginBottom: 4 }}>Lo que perderías</p>
      {rows.map((r) => (
        <div key={r.t} style={{ padding: "14px 0", ...rowLine }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.015em" }}>{r.t}</span>
            <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em", color: "var(--olive-text)", whiteSpace: "nowrap" }}>{r.v}</span>
          </div>
          <p style={{ margin: "4px 0 0", fontSize: 13, lineHeight: 1.4, color: "var(--ink-body)" }}>{r.d}</p>
        </div>
      ))}
      <p className="eyebrow" style={{ margin: "18px 0 4px" }}>Lo que has guardado</p>
      {[
        [`Días sin ${isP ? "porros" : "tabaco"}`, String(day)],
        [isP ? "Porros que no fumaste" : "Liados que no fumaste", String(notSmoked(st, sub))],
        ["Dinero", eur(saved(st, sub))],
      ].map(([a, b]) => (
        <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", ...rowLine, fontSize: 15 }}>
          <span>{a}</span>
          <span style={{ fontWeight: 800 }}>{b}</span>
        </div>
      ))}
    </Sheet>
  );
}
