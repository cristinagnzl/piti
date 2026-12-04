"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Back } from "@/components/Icons";
import { Group, Row } from "@/components/List";
import { useClose, btnDark } from "@/components/Sheet";
import { Settings, setSettings, startOfDay, useStore, DEFAULT_SETTINGS } from "@/lib/store";
import { hashLeft, slipsOf } from "@/lib/calc";

const TITLES: Record<string, string> = {
  startPorros: "Sin porros desde",
  startTabaco: "Sin liados desde",
  porros: "Porros al día",
  hashPrecio: "Precio del hachís",
  hashGramosPorro: "Gramos por porro",
  cajetillaPrecio: "Tabaco por porro",
  papelPrecio: "Papel con filtro",
  bolsaPrecio: "Tabaco de liar",
  liados: "Liados",
  despertar: "Al despertar",
  hashRestante: "Hachís en casa",
  meta: "Tu meta",
  motivos: "Tus motivos",
  detonantes: "Tus detonantes",
  avisos: "Horas de los avisos",
  apariencia: "Tema",
  copia: "Copia de seguridad",
  fuentes: "Fuentes de salud",
  aviso: "Aviso de salud",
};

const input: React.CSSProperties = { flex: "none", width: 120, height: 40, border: 0, borderRadius: 12, background: "var(--paper-2)", color: "var(--ink)", fontSize: 16, fontWeight: 700, textAlign: "right", padding: "0 12px" };

function NumRow({ label, value, onChange, step = 1, unit }: { label: string; value: number; onChange: (n: number) => void; step?: number; unit?: string }) {
  const [v, setV] = useState(String(value).replace(".", ","));
  return (
    <label className="row" style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 16px" }}>
      <span style={{ flex: 1, fontSize: 15.5, fontWeight: 600 }}>{label}</span>
      <input
        inputMode="decimal"
        value={v}
        step={step}
        onChange={(e) => {
          setV(e.target.value);
          const n = parseFloat(e.target.value.replace(",", "."));
          if (Number.isFinite(n) && n >= 0) onChange(n);
        }}
        style={input}
      />
      {unit && <span style={{ fontSize: 14, color: "var(--ink-body)", minWidth: 28 }}>{unit}</span>}
    </label>
  );
}

function TextRow({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (s: string) => void; type?: string }) {
  return (
    <label className="row" style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 16px" }}>
      <span style={{ flex: 1, fontSize: 15.5, fontWeight: 600 }}>{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} style={{ ...input, width: type === "text" ? 170 : 150 }} />
    </label>
  );
}

function toDateInput(t: number) {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function ChipsEditor({ k, all }: { k: "motivos" | "detonantes"; all: string[] }) {
  const st = useStore();
  const cur = st.settings[k];
  const [extra, setExtra] = useState("");
  const list = Array.from(new Set([...all, ...cur]));
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 22 }}>
        {list.map((x) => {
          const on = cur.includes(x);
          return (
            <button key={x} type="button" aria-pressed={on} onClick={() => setSettings({ [k]: on ? cur.filter((y) => y !== x) : [...cur, x] } as Partial<Settings>)} style={{ height: 44, padding: "0 16px", borderRadius: 999, border: 0, fontSize: 15, fontWeight: 700, cursor: "pointer", background: on ? "#1d1a17" : "var(--paper)", color: on ? "#f5f5f0" : "var(--ink)", boxShadow: on ? "none" : "inset 0 0 0 1.5px var(--line-strong)" }}>
              {x}
            </button>
          );
        })}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const v = extra.trim();
          if (v && !cur.includes(v)) setSettings({ [k]: [...cur, v] } as Partial<Settings>);
          setExtra("");
        }}
        style={{ display: "flex", gap: 8, marginTop: 16 }}
      >
        <label style={{ flex: 1 }}>
          <span style={{ display: "block", margin: "0 0 6px 4px", fontSize: 13, fontWeight: 600, color: "var(--ink-body)" }}>Añadir otro</span>
          <input value={extra} onChange={(e) => setExtra(e.target.value)} style={{ ...input, width: "100%", textAlign: "left", background: "var(--paper)", height: 48 }} />
        </label>
        <button type="submit" style={{ ...btnDark, width: "auto", height: 48, padding: "0 18px", alignSelf: "flex-end", fontSize: 15 }}>Añadir</button>
      </form>
    </>
  );
}

const P: React.CSSProperties = { margin: "0 0 12px", fontSize: 15, lineHeight: 1.5 };

function Editor() {
  const q = useSearchParams();
  const k = q.get("k") || "";
  const st = useStore();
  const s = st.settings;
  const close = useClose("/ajustes/");
  const title = TITLES[k] || "Ajustes";

  let body: React.ReactNode = null;
  switch (k) {
    case "startPorros":
    case "startTabaco":
      body = (
        <Group title="Fecha" foot="El día en que dejaste de fumar, o en que empezaste el plan. Los deslices no la cambian.">
          <TextRow label="Desde el" type="date" value={toDateInput(s[k])} onChange={(v) => v && setSettings({ [k]: startOfDay(new Date(v + "T12:00").getTime()) } as Partial<Settings>)} />
        </Group>
      );
      break;
    case "porros":
      body = (
        <Group title="Antes de dejarlo" foot="La media sale de los días en casa y los días que sales.">
          <NumRow label="Al día, en casa" value={s.porrosCasa} onChange={(n) => setSettings({ porrosCasa: n })} />
          <NumRow label="Al día, cuando sales" value={s.porrosFuera} onChange={(n) => setSettings({ porrosFuera: n })} />
          <NumRow label="Días que sales por semana" value={s.diasFueraSemana} onChange={(n) => setSettings({ diasFueraSemana: Math.min(7, n) })} />
        </Group>
      );
      break;
    case "hashPrecio":
      body = (
        <Group title="Precio">
          <NumRow label="Por 100 g" value={s.hashPrecio100g} unit="€" onChange={(n) => setSettings({ hashPrecio100g: n })} />
        </Group>
      );
      break;
    case "hashGramosPorro":
      body = (
        <Group title="Cantidad">
          <NumRow label="Por porro" value={s.hashGramosPorro} unit="g" onChange={(n) => setSettings({ hashGramosPorro: n })} />
        </Group>
      );
      break;
    case "cajetillaPrecio":
      body = (
        <Group title="Cada porro lleva un cigarrillo entero">
          <NumRow label="Cajetilla de 20" value={s.cajetillaPrecio} unit="€" onChange={(n) => setSettings({ cajetillaPrecio: n })} />
        </Group>
      );
      break;
    case "papelPrecio":
      body = (
        <Group title="Papel con filtro">
          <NumRow label="Precio del librillo" value={s.papelPrecio} unit="€" onChange={(n) => setSettings({ papelPrecio: n })} />
          <NumRow label="Papeles por librillo" value={s.papelUnidades} onChange={(n) => setSettings({ papelUnidades: Math.max(1, Math.round(n)) })} />
        </Group>
      );
      break;
    case "bolsaPrecio":
      body = (
        <Group title="Bolsa de tabaco">
          <NumRow label="Precio de la bolsa" value={s.bolsaPrecio} unit="€" onChange={(n) => setSettings({ bolsaPrecio: n })} />
          <NumRow label="Liados por bolsa" value={s.bolsaLiados} onChange={(n) => setSettings({ bolsaLiados: Math.max(1, Math.round(n)) })} />
        </Group>
      );
      break;
    case "liados":
      body = (
        <Group title="Antes de dejarlo">
          <NumRow label="Salidas por semana" value={s.salidasSemana} onChange={(n) => setSettings({ salidasSemana: n })} />
          <NumRow label="Liados cada vez" value={s.liadosPorSalida} onChange={(n) => setSettings({ liadosPorSalida: n })} />
        </Group>
      );
      break;
    case "despertar":
      body = (
        <Group title="Tu mañana" foot="Con esto se calcula la hora del café, la primera de riesgo.">
          <TextRow label="Me despierto a las" type="time" value={s.despertar} onChange={(v) => v && setSettings({ despertar: v })} />
        </Group>
      );
      break;
    case "hashRestante": {
      const used = slipsOf(st, "porro", s.startPorros) * s.hashGramosPorro;
      body = (
        <Group title="Lo que queda" foot="Cada porro que apuntas lo descuenta. Si no compras más, esto solo baja.">
          <NumRow label="Hachís en casa ahora" value={Math.round(hashLeft(st) * 10) / 10} unit="g" onChange={(n) => setSettings({ hashRestante: n + used })} />
        </Group>
      );
      break;
    }
    case "meta":
      body = (
        <Group title="Lo que pagas con lo ahorrado">
          <TextRow label="Meta" value={s.meta.nombre} onChange={(v) => setSettings({ meta: { ...s.meta, nombre: v } })} />
          <TextRow label="Nombre corto" value={s.meta.corto} onChange={(v) => setSettings({ meta: { ...s.meta, corto: v.slice(0, 10) } })} />
          <NumRow label="Cuesta" value={s.meta.importe} unit="€" onChange={(n) => setSettings({ meta: { ...s.meta, importe: n } })} />
        </Group>
      );
      break;
    case "motivos":
      body = <ChipsEditor k="motivos" all={DEFAULT_SETTINGS.motivos} />;
      break;
    case "detonantes":
      body = <ChipsEditor k="detonantes" all={DEFAULT_SETTINGS.detonantes} />;
      break;
    case "avisos":
      body = (
        <Group title="Horas">
          <NumRow label="Minutos antes del riesgo" value={s.avisos.minutosAntes} unit="min" onChange={(n) => setSettings({ avisos: { ...s.avisos, minutosAntes: Math.round(n) } })} />
          <TextRow label="Ejercicio del día" type="time" value={s.avisos.ejercicioHora} onChange={(v) => v && setSettings({ avisos: { ...s.avisos, ejercicioHora: v } })} />
          <TextRow label="Cerrar el día" type="time" value={s.avisos.cierreHora} onChange={(v) => v && setSettings({ avisos: { ...s.avisos, cierreHora: v } })} />
        </Group>
      );
      break;
    case "apariencia":
      body = (
        <Group title="Tema">
          {([
            ["auto", "Según la hora"],
            ["dia", "Siempre de día"],
            ["noche", "Siempre de noche"],
          ] as const).map(([v, l]) => (
            <Row key={v} label={l} value={s.apariencia === v ? "✓" : ""} accent noChev onClick={() => setSettings({ apariencia: v })} />
          ))}
        </Group>
      );
      break;
    case "copia":
      body = (
        <div className="card" style={{ marginTop: 22, padding: "18px 18px 6px" }}>
          <p style={P}>Piti no tiene cuenta ni servidor: todo se guarda en este iPhone.</p>
          <p style={P}>Para no perderlo, toca «Exportar mis datos» en Ajustes y elige <strong>Guardar en Archivos › iCloud Drive</strong>. Hazlo de vez en cuando, por ejemplo cada domingo.</p>
          <p style={P}>Si cambias de móvil o borras la app, abre Piti, ve a Ajustes › Importar datos y elige el archivo.</p>
        </div>
      );
      break;
    case "fuentes":
      body = (
        <div className="card" style={{ marginTop: 22, padding: "18px 18px 6px" }}>
          <p style={P}><strong>OMS</strong>, <strong>NHS</strong> y <strong>CDC</strong>: beneficios de dejar de fumar en el tiempo (20 min, 24 h, 72 h, semanas, meses y años).</p>
          <p style={P}><strong>Budney y cols., 2004.</strong> Revisión del síndrome de abstinencia de cannabis: síntomas, inicio y duración.</p>
          <p style={P}><strong>Hirvonen y cols., 2012.</strong> Los receptores CB1 se reducen con el consumo diario y se recuperan tras unas 4 semanas sin cannabis.</p>
          <p style={P}><strong>Tashkin, 2013.</strong> Efectos de fumar cannabis sobre el pulmón.</p>
          <p style={P}>Los porcentajes de la app son una estimación con estas cronologías, no una medida de tu cuerpo.</p>
        </div>
      );
      break;
    case "aviso":
      body = (
        <div className="card" style={{ marginTop: 22, padding: "18px 18px 6px" }}>
          <p style={P}>Piti es una herramienta personal de apoyo. No sustituye a un profesional sanitario.</p>
          <p style={P}>Si tienes síntomas que te preocupan (dolor en el pecho, tos con sangre, tristeza que no se va o ideas de hacerte daño), consulta a tu médico o llama al 112.</p>
        </div>
      );
      break;
    default:
      body = <p style={P}>Nada que ajustar aquí.</p>;
  }

  return (
    <div className="sky">
      <main className="page" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 60px)" }}>
        <header style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button type="button" onClick={close} aria-label="Volver a Ajustes" style={{ width: 44, height: 44, border: 0, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", background: "var(--chip)", boxShadow: "0 1px 0 var(--chip-edge) inset", color: "var(--ink)", cursor: "pointer" }}>
            <Back />
          </button>
          <h1 style={{ margin: 0, flex: 1, fontSize: 30, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}>{title}</h1>
        </header>
        {body}
      </main>
    </div>
  );
}

export default function Campo() {
  return (
    <Suspense fallback={<div className="sky" />}>
      <Editor />
    </Suspense>
  );
}
