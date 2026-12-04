"use client";

import { Sheet, btnDark, h1Sheet, useClose } from "@/components/Sheet";
import { dayKey, setState, useStore } from "@/lib/store";
import { dayNumber } from "@/lib/calc";
import { compromisoText } from "@/lib/texts";

export default function Compromiso() {
  const st = useStore();
  const close = useClose();
  const key = dayKey();
  const fixed = !!st.compromisos[key];
  const days = Object.keys(st.compromisos).length;
  const fix = () => {
    setState((x) => ({ compromisos: { ...x.compromisos, [key]: Date.now() } }));
    close();
  };
  return (
    <Sheet label="Tu compromiso" footer={fixed ? <button type="button" onClick={close} style={btnDark}>Listo</button> : <button type="button" onClick={fix} style={btnDark}>Me comprometo hoy</button>}>
      <p className="eyebrow">Solo por hoy</p>
      <h1 style={{ ...h1Sheet, margin: "6px 0 12px" }}>Tu <span className="hl">compromiso</span></h1>
      <p style={{ margin: "0 0 18px", fontSize: 17, fontWeight: 700, lineHeight: 1.35 }}>{compromisoText(dayNumber(st, "porro"))}</p>
      <div style={{ padding: "14px 16px", borderRadius: 18, background: "var(--olive-soft)" }}>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45 }}>
          No prometes «nunca más». Prometes hoy. Mañana, otra vez. Cada mañana fijas el día con el dedo en Inicio.
        </p>
      </div>
      <p style={{ margin: "16px 4px 0", fontSize: 14, color: "var(--ink-body)" }}>
        {fixed ? "Ya lo has fijado hoy. " : ""}Llevas {days} {days === 1 ? "día" : "días"} comprometidos.
      </p>
    </Sheet>
  );
}
