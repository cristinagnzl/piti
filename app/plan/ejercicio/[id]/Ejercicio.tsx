"use client";

import { useState } from "react";
import { Inner, Steps } from "@/components/Inner";
import { btnDark, useClose } from "@/components/Sheet";
import { EXERCISES, EXERCISE_PHOTO, GROUPS } from "@/lib/plan";
import { dayKey, setState, useStore } from "@/lib/store";

export default function Ejercicio({ id }: { id: string }) {
  const ex = EXERCISES.find((e) => e.id === id)!;
  const st = useStore();
  const close = useClose("/plan/");
  const key = `${dayKey()}:${ex.id}`;
  const done = !!st.ejerciciosHechos[key];
  const [step, setStep] = useState(-1);
  const g = GROUPS.find((x) => x.id === ex.group)!;
  const words = ex.title.split(" ");
  const finish = () => {
    setState((x) => ({ ejerciciosHechos: { ...x.ejerciciosHechos, [key]: Date.now() } }));
    close();
  };
  return (
    <Inner eyebrow={`${g.title} · ${ex.method} · 5 min`} title={ex.title} hl={words[words.length - 1]} back="/plan/">
      <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.4, maxWidth: "22em" }}>{ex.why}</p>
      <section className="card" style={{ marginTop: 22, padding: "16px 18px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p className="eyebrow">{step < 0 ? "Pasos" : `Paso ${Math.min(step + 1, ex.steps.length)} de ${ex.steps.length}`}</p>
          <img src={EXERCISE_PHOTO[ex.group]} alt="" style={{ width: 64, height: "auto", margin: "-8px -4px -8px 0" }} />
        </div>
        {step < 0 ? (
          <Steps steps={ex.steps} />
        ) : (
          <p aria-live="polite" style={{ margin: "14px 0 22px", fontSize: 24, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, minHeight: "3.5em" }}>{ex.steps[step]}</p>
        )}
        {step < 0 ? (
          <button type="button" style={btnDark} onClick={() => setStep(0)}>{done ? "Hacerlo otra vez" : "Empezar"}</button>
        ) : step < ex.steps.length - 1 ? (
          <button type="button" style={btnDark} onClick={() => setStep(step + 1)}>Siguiente</button>
        ) : (
          <button type="button" style={btnDark} onClick={finish}>Hecho</button>
        )}
      </section>
      {done && <p style={{ margin: "14px 4px 0", fontSize: 14, fontWeight: 700, color: "var(--olive-text)" }}>Hecho hoy.</p>}
    </Inner>
  );
}
