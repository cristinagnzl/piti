"use client";

import Link from "next/link";
import { Inner } from "@/components/Inner";
import { Chevron } from "@/components/Icons";
import { GROUPS, exercisesOf } from "@/lib/plan";

export default function Grupo({ id }: { id: string }) {
  const g = GROUPS.find((x) => x.id === id)!;
  const list = exercisesOf(id);
  const last = g.title.split(" ").pop()!;
  return (
    <Inner eyebrow={`${list.length} ejercicios · 5 min cada uno`} title={g.title} hl={last} back="/plan/">
      <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.4 }}>{g.sub}.</p>
      <section className="card" style={{ marginTop: 22, padding: "6px 18px" }}>
        {list.map((e, i) => (
          <Link key={e.id} href={`/plan/ejercicio/${e.id}/`} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 0", borderTop: i ? "1px solid var(--line)" : "none", textDecoration: "none", color: "var(--ink)" }}>
            <span style={{ flex: 1 }}>
              <span style={{ display: "block", fontSize: 16, fontWeight: 800, letterSpacing: "-0.02em" }}>{e.title}</span>
              <span style={{ display: "block", marginTop: 2, fontSize: 13, color: "var(--ink-body)" }}>{e.why}</span>
            </span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.08em", color: "var(--olive-text)" }}>{e.method.toUpperCase()}</span>
            <Chevron />
          </Link>
        ))}
      </section>
    </Inner>
  );
}
