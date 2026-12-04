"use client";

import Link from "next/link";
import { Inner, Steps } from "@/components/Inner";
import { btnDark } from "@/components/Sheet";
import { WEEKS, currentWeek } from "@/lib/plan";
import { useStore } from "@/lib/store";

export default function Semana({ n }: { n: number }) {
  const w = WEEKS[n - 1];
  const st = useStore();
  const cur = currentWeek(st.settings.startPorros);
  const state = n < cur ? "Hecha" : n === cur ? "Ahora" : `Empieza en ${(n - cur) * 7 - ((Date.now() - st.settings.startPorros) / 86400000) % 7 | 0} días`;
  return (
    <Inner eyebrow={`Semana ${n} de 6 · ${state}`} title={w.title} hl={w.hl} back="/plan/">
      <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.4, maxWidth: "22em" }}>{w.intro}</p>
      <section className="card" style={{ marginTop: 22, padding: "16px 18px 18px" }}>
        <p className="eyebrow">{w.sub}</p>
        <Steps steps={w.steps} />
        <Link href="/plan/" style={{ ...btnDark, height: 52 }}>Empezar</Link>
      </section>
    </Inner>
  );
}
