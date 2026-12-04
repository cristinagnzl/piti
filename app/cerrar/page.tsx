"use client";

import { useState } from "react";
import { Sheet, btnDark, h1Sheet, useClose } from "@/components/Sheet";
import { dayKey, setState, startOfDay, useStore } from "@/lib/store";
import { AREAS, areaPct, notSmoked, saved, slipsOf, todayMeter } from "@/lib/calc";

const MOODS = ["Muy difícil", "Difícil", "Normal", "Bien", "Muy bien"];

export default function Cerrar() {
  const st = useStore();
  const close = useClose();
  const key = dayKey();
  const prev = st.cierres[key];
  const [mood, setMood] = useState<number | undefined>(prev?.mood);
  const [note, setNote] = useState(prev?.note || "");
  const today = startOfDay();
  const slips = slipsOf(st, "porro", today) + slipsOf(st, "tabaco", today);
  const cr = st.cravings.filter((c) => c.ts >= today && c.outcome === "superada").length;
  const m = todayMeter(st, st.settings.quitPorros ? "porro" : "tabaco", Date.now() + 86400000 * 0);
  const sueno = areaPct(st, AREAS.find((a) => a.id === "sueno")!);
  const save = () => {
    setState((x) => ({ cierres: { ...x.cierres, [key]: { mood, note: note.trim() || undefined, ts: Date.now() } } }));
    close();
  };
  return (
    <Sheet label="Cerrar el día" footer={<button type="button" onClick={save} style={btnDark}>Cerrar el día</button>}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <div>
          <p className="eyebrow">Repaso de hoy</p>
          <h1 style={{ ...h1Sheet, margin: "6px 0 0" }}>Cerrar el <span className="hl">día</span></h1>
        </div>
        <img src="/fotos/luna.webp" alt="" style={{ width: 72, height: 72 }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 18 }}>
        {[
          [slips ? `${slips}` : "0", slips === 1 ? "desliz" : "deslices"],
          [String(cr), cr === 1 ? "ganas superadas" : "ganas superadas"],
          [String(m.done), "sin fumar hoy"],
          [`${sueno} %`, "tu sueño"],
        ].map(([n, l]) => (
          <div key={l + n} style={{ background: "var(--olive-soft)", borderRadius: 16, padding: 12 }}>
            <p style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: "-0.04em" }}>{n}</p>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, fontWeight: 600, color: "var(--ink-body)" }}>{l}</p>
          </div>
        ))}
      </div>
      <p style={{ margin: "20px 0 10px", fontSize: 15, fontWeight: 700 }}>¿Cómo ha ido?</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {MOODS.map((l, i) => (
          <button key={l} type="button" aria-pressed={mood === i} onClick={() => setMood(i)} style={{ height: 40, padding: "0 14px", borderRadius: 999, border: 0, fontSize: 14, fontWeight: 700, cursor: "pointer", background: mood === i ? "#1d1a17" : "var(--paper)", color: mood === i ? "#f5f5f0" : "var(--ink)", boxShadow: mood === i ? "none" : "inset 0 0 0 1.5px var(--line-strong)" }}>{l}</button>
        ))}
      </div>
      <label style={{ display: "block", marginTop: 18 }}>
        <span style={{ display: "block", marginBottom: 8, fontSize: 15, fontWeight: 700 }}>Una línea sobre hoy (opcional)</span>
        <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={140} style={{ width: "100%", height: 48, borderRadius: 14, border: 0, background: "var(--paper-2)", color: "var(--ink)", fontSize: 16, padding: "0 14px" }} />
      </label>
      <p style={{ margin: "16px 4px 0", fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>
        Llevas {notSmoked(st, "porro") + notSmoked(st, "tabaco")} sin fumar y {saved(st, "porro").toLocaleString("es-ES", { maximumFractionDigits: 0 })} € guardados en porros. Tu cuerpo lo guarda contigo.
      </p>
    </Sheet>
  );
}
