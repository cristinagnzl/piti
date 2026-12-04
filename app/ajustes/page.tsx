"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Back } from "@/components/Icons";
import { Group, Row, Switch } from "@/components/List";
import { useClose } from "@/components/Sheet";
import { resetAll, setSettings, useStore } from "@/lib/store";
import { eur, fmtDate, hashLeft, perDay } from "@/lib/calc";
import { streaks } from "@/lib/stats";
import { exportData, importData } from "@/lib/backup";
import { enablePush, pushState } from "@/lib/notify";

const num = (n: number, d = 2) => n.toLocaleString("es-ES", { maximumFractionDigits: d });

export default function Ajustes() {
  const st = useStore();
  const s = st.settings;
  const close = useClose();
  const router = useRouter();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);
  const kind = s.quitPorros ? "porro" : "tabaco";
  const r = streaks(st, kind);
  const a = s.avisos;
  const setAv = (p: Partial<typeof a>) => setSettings({ avisos: { ...a, ...p } });

  const toggleAv = async (p: Partial<typeof a>) => {
    const turningOn = Object.values(p).some((v) => v === true);
    if (turningOn) {
      const res = await enablePush();
      if (res !== "ok") setMsg(res);
    }
    setAv(p);
  };

  return (
    <div className="sky">
      <main className="page" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 60px)" }}>
        <header style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button type="button" onClick={close} aria-label="Volver" style={{ width: 44, height: 44, border: 0, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", background: "var(--chip)", boxShadow: "0 1px 0 var(--chip-edge) inset", color: "var(--ink)", cursor: "pointer" }}>
            <Back />
          </button>
          <h1 style={{ margin: 0, flex: 1, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}>Ajustes</h1>
        </header>

        {msg && (
          <div role="status" style={{ marginTop: 16, padding: "12px 16px", borderRadius: 16, background: "var(--olive-soft)", fontSize: 14, lineHeight: 1.4, display: "flex", gap: 10, alignItems: "flex-start" }}>
            <span style={{ flex: 1 }}>{msg}</span>
            <button type="button" onClick={() => setMsg(null)} aria-label="Cerrar aviso" style={{ border: 0, background: "none", fontSize: 18, cursor: "pointer", color: "var(--ink)", minWidth: 32, minHeight: 32 }}>×</button>
          </div>
        )}

        <Group title="Progreso">
          <Row label="Racha actual" value={`${r.current} ${r.current === 1 ? "día" : "días"}`} accent href="/progreso/" />
          <Row label="Racha más larga" value={`${r.longest} ${r.longest === 1 ? "día" : "días"}`} href="/progreso/" />
          {s.quitPorros && <Row label="Sin porros desde" value={fmtDate(s.startPorros)} href="/ajustes/campo/?k=startPorros" />}
          {s.quitTabaco && <Row label="Sin liados desde" value={fmtDate(s.startTabaco)} href="/ajustes/campo/?k=startTabaco" />}
        </Group>

        <Group title="Qué dejas">
          <Switch label="Porros" on={s.quitPorros} onChange={(v) => (v || s.quitTabaco) && setSettings({ quitPorros: v })} />
          <Switch label="Tabaco de liar" on={s.quitTabaco} onChange={(v) => (v || s.quitPorros) && setSettings({ quitTabaco: v })} />
        </Group>

        <Group title="Tu consumo" foot="Con esto se calculan el dinero, la nicotina y los montones.">
          <Row label="Porros al día, antes" value={num(perDay(s, "porro"), 1)} href="/ajustes/campo/?k=porros" />
          <Row label="Precio del hachís" value={`${num(s.hashPrecio100g / 100)} €/g`} href="/ajustes/campo/?k=hashPrecio" />
          <Row label="Gramos por porro" value={`${num(s.hashGramosPorro, 3)} g`} href="/ajustes/campo/?k=hashGramosPorro" />
          <Row label="Tabaco por porro" value={`1 cigarrillo · ${eur(s.cajetillaPrecio)}/20`} href="/ajustes/campo/?k=cajetillaPrecio" />
          <Row label="Papel con filtro" value={`${eur(s.papelPrecio)} / ${s.papelUnidades}`} href="/ajustes/campo/?k=papelPrecio" />
          <Row label="Tabaco de liar" value={`${eur(s.bolsaPrecio)} / mes`} href="/ajustes/campo/?k=bolsaPrecio" />
          <Row label="Liados por semana" value={num(s.liadosPorSalida * s.salidasSemana, 1)} href="/ajustes/campo/?k=liados" />
          <Row label="Te despiertas a las" value={s.despertar} href="/ajustes/campo/?k=despertar" />
        </Group>

        <Group title="Lo que queda">
          <Row label="Hachís en casa" value={`${num(hashLeft(st), 1)} g`} img="/fotos/hachis.webp" href="/ajustes/campo/?k=hashRestante" />
          <Row label="Qué hacer con ello" value="Lo decide tu plan" href="/plan/semana/4/" />
        </Group>

        <Group title="Tu meta">
          <Row label="Meta de ahorro" value={`${s.meta.nombre} · ${eur(s.meta.importe, 0)}`} href="/ajustes/campo/?k=meta" />
        </Group>

        <Group title="Motivos y detonantes">
          <Row label="Tus motivos" value={s.motivos.length} href="/ajustes/campo/?k=motivos" />
          <Row label="Tus detonantes" value={s.detonantes.length} href="/ajustes/campo/?k=detonantes" />
        </Group>

        <Group title="Avisos" foot={pushState()}>
          <Switch label="Antes de una hora de riesgo" sub={`${a.minutosAntes} min antes`} on={a.riesgo} onChange={(v) => toggleAv({ riesgo: v })} />
          <Switch label="Ejercicio del día" sub={a.ejercicioHora} on={a.ejercicio} onChange={(v) => toggleAv({ ejercicio: v })} />
          <Switch label="Hitos de salud" sub={a.hitos ? "Activado" : "Desactivado"} on={a.hitos} onChange={(v) => toggleAv({ hitos: v })} />
          <Switch label="Cerrar el día" sub={a.cierreHora} on={a.cierre} onChange={(v) => toggleAv({ cierre: v })} />
          <Switch label="También de noche" sub="Si es una hora de riesgo" on={a.noche} onChange={(v) => setAv({ noche: v })} />
          <Row label="Horas de los avisos" href="/ajustes/campo/?k=avisos" />
        </Group>

        <Group title="Apariencia">
          <Row label="Tema" value={s.apariencia === "auto" ? "Según la hora" : s.apariencia === "dia" ? "Siempre de día" : "Siempre de noche"} href="/ajustes/campo/?k=apariencia" />
          <Row label="Primer día de la semana" value="Lunes" noChev />
        </Group>

        <Group title="Tus datos" foot="Todo vive en este teléfono. Sin cuenta y sin servidores: si borras la app sin copia, se pierde.">
          <Row label="Copia de seguridad" value="iCloud Drive" href="/ajustes/campo/?k=copia" />
          <Row label="Exportar mis datos" onClick={async () => { const r = await exportData(); if (r === "ok") setMsg("Copia lista. Guárdala en Archivos › iCloud Drive."); }} />
          <Row label="Importar datos" onClick={() => file.current?.click()} />
          <Row label={confirm ? "Toca otra vez para borrarlo todo" : "Borrar todos los datos"} danger onClick={() => {
            if (!confirm) { setConfirm(true); setTimeout(() => setConfirm(false), 4000); return; }
            resetAll();
            router.replace("/entrada/");
          }} />
        </Group>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          style={{ display: "none" }}
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            try {
              await importData(f);
              setMsg("Datos importados.");
            } catch (err) {
              setMsg(`No se ha podido importar: ${(err as Error).message}`);
            }
            e.target.value = "";
          }}
        />

        <Group title="Acerca de">
          <Row label="Fuentes de salud" href="/ajustes/campo/?k=fuentes" />
          <Row label="Aviso de salud" href="/ajustes/campo/?k=aviso" />
          <Row label="Versión" value="1.0" noChev />
        </Group>
        <p style={{ margin: "24px 16px 0", fontSize: 12.5, color: "var(--ink-muted)" }}>
          <Link href="/tutorial/" style={{ color: "inherit" }}>Ver el tutorial otra vez</Link>
        </p>
      </main>
    </div>
  );
}
