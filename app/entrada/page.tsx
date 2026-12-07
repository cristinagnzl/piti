"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Back } from "@/components/Icons";
import { Monton } from "@/components/Monton";
import { DAY, DEFAULT_SETTINGS, defaultState, replaceState, startOfDay } from "@/lib/store";

const mono = { fontFamily: "var(--mono)" } as const;
const eyebrow: React.CSSProperties = { ...mono, margin: "0 0 10px", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#3f4120" };
const h1: React.CSSProperties = { margin: 0, fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.04 };
const lead: React.CSSProperties = { margin: "12px 0 0", fontSize: 16, fontWeight: 500, lineHeight: 1.4, color: "#4a433d" };
const cardOn: React.CSSProperties = { width: "100%", textAlign: "left", padding: "16px 18px", border: 0, borderRadius: 20, cursor: "pointer", background: "#1d1a17", color: "#f5f5f0" };
const cardOff: React.CSSProperties = { ...cardOn, background: "rgba(255,255,255,0.78)", color: "#1d1a17", boxShadow: "0 1px 0 rgba(255,255,255,0.75) inset" };
const chipOn: React.CSSProperties = { height: 44, padding: "0 16px", border: 0, borderRadius: 999, fontSize: 15, fontWeight: 700, cursor: "pointer", background: "#1d1a17", color: "#f5f5f0" };
const chipOff: React.CSSProperties = { ...chipOn, background: "rgba(255,255,255,0.78)", color: "#1d1a17" };
const hl: React.CSSProperties = { display: "inline-block", padding: "0 0.14em 0.04em", borderRadius: "0.2em", background: "#ffffff", boxShadow: "0 10px 22px -12px rgba(29,26,23,0.45)" };
const white: React.CSSProperties = { marginTop: 18, background: "#ffffff", borderRadius: 24, padding: "4px 18px", boxShadow: "0 18px 36px -24px rgba(29,26,23,0.32)" };
const rowB: React.CSSProperties = { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, padding: "13px 0", borderTop: "1px solid rgba(29,26,23,0.1)" };

const TRIG = [
  ["Con el café", "Café"],
  ["Al salir", "Salir"],
  ["Después de comer", "Después de comer"],
  ["Por la noche", "Noche"],
  ["Estrés", "Estrés"],
  ["Aburrimiento", "Aburrimiento"],
  ["Con gente que fuma", "Gente que fuma"],
  ["Al trabajar", "Trabajar"],
  ["Tras discutir", "Tras discutir"],
];
const MOT = [
  ["Dormir mejor", "Dormir mejor"],
  ["Cabeza más clara", "Cabeza clara"],
  ["Pulmones", "Pulmones"],
  ["Piel y olor", "Piel y olor"],
  ["Dinero", "Dinero"],
  ["Libertad", "Libertad"],
  ["Salud a largo plazo", "Salud a largo plazo"],
  ["Coherencia profesional", "Coherencia profesional"],
];

type Q = { q: string; opts: [string, string, number][] };
const FAGER: Q[] = [
  { q: "¿Cuánto tardas en fumar después de despertarte?", opts: [["Menos de 5 min", "Nada más abrir los ojos", 3], ["De 5 a 30 min", "Con el primer café", 2], ["De 31 a 60 min", "", 1], ["Más de 1 hora", "", 0]] },
  { q: "¿Te cuesta no fumar donde está prohibido?", opts: [["Sí", "Cines, trabajo, casas ajenas", 1], ["No", "", 0]] },
  { q: "¿Cuál te costaría más dejar?", opts: [["El primero de la mañana", "", 1], ["Cualquier otro", "", 0]] },
  { q: "¿Cuántos cigarrillos fumas al día? Cada porro cuenta como uno.", opts: [["10 o menos", "", 0], ["De 11 a 20", "", 1], ["De 21 a 30", "", 2], ["31 o más", "", 3]] },
  { q: "¿Fumas más por la mañana que el resto del día?", opts: [["Sí", "", 1], ["No", "", 0]] },
  { q: "¿Fumas aunque estés enferma y en la cama?", opts: [["Sí", "", 1], ["No", "", 0]] },
];
const OFTEN: [string, string, number][] = [["Nunca", "", 0], ["Rara vez", "", 1], ["De vez en cuando", "", 2], ["Bastante a menudo", "", 3], ["Muy a menudo", "", 4]];
const CAST: Q[] = [
  { q: "En el último año, ¿has fumado porros antes de mediodía?", opts: OFTEN },
  { q: "¿Has fumado porros estando sola?", opts: OFTEN },
  { q: "¿Has notado problemas de memoria por los porros?", opts: OFTEN },
  { q: "¿Alguien cercano te ha dicho que deberías fumar menos porros?", opts: OFTEN },
  { q: "¿Has intentado reducir o dejar los porros sin conseguirlo?", opts: OFTEN },
  { q: "¿Has tenido problemas por los porros (discusiones, olvidos, peor rendimiento)?", opts: OFTEN },
];
const FASE: Q = {
  q: "¿En qué punto estás?",
  opts: [
    ["Lo estoy pensando", "Sé que quiero, aún no he decidido cuándo", 0],
    ["Me estoy preparando", "Quiero empezar en los próximos días", 1],
    ["Ya he empezado", "He dejado o estoy reduciendo", 2],
    ["Lo mantengo", "Llevo semanas sin fumar", 3],
  ],
};
const FASE_N = ["Contemplación", "Preparación", "Acción", "Mantenimiento"];

function nextMonday(from = Date.now()) {
  const d = new Date(startOfDay(from));
  const add = ((8 - d.getDay()) % 7) || 7;
  return startOfDay(d.getTime() + add * DAY + 3 * 3600000);
}

const DOW = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MON = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const fmtD = (t: number) => `${DOW[new Date(t).getDay()]} ${new Date(t).getDate()} ${MON[new Date(t).getMonth()]}`;
const fmtN = (v: number) => Math.round(v).toLocaleString("es-ES");

function Stepper({ value, unit, onChange, min, max }: { value: number; unit: string; onChange: (n: number) => void; min: number; max: number }) {
  const b: React.CSSProperties = { width: 56, height: 56, border: 0, borderRadius: "50%", background: "#ffffff", fontSize: 26, fontWeight: 600, color: "#1d1a17", cursor: "pointer" };
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 26, padding: 12, borderRadius: 24, background: "rgba(255,255,255,0.7)" }}>
      <button type="button" aria-label="Uno menos" style={b} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
      <span style={{ display: "inline-flex", alignItems: "baseline", gap: 8 }} aria-live="polite">
        <span style={{ fontSize: 72, fontWeight: 800, letterSpacing: "-0.055em", lineHeight: 1 }}>{value}</span>
        <span style={{ fontSize: 16, fontWeight: 700 }}>{unit}</span>
      </span>
      <button type="button" aria-label="Uno más" style={b} onClick={() => onChange(Math.min(max, value + 1))}>+</button>
    </div>
  );
}

export default function Entrada() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [sub, setSub] = useState(0); // sub-pregunta dentro de los tests
  const [quit, setQuit] = useState<number[]>([0, 1]);
  const [n, setN] = useState(7);
  const [age, setAge] = useState(30);
  const [yp, setYp] = useState(10);
  const [yl, setYl] = useState(10);
  const [fuera, setFuera] = useState(Math.round(DEFAULT_SETTINGS.porrosFuera));
  const [salidas, setSalidas] = useState(2);
  const [liados, setLiados] = useState(DEFAULT_SETTINGS.liadosPorSalida);
  const [dsub, setDsub] = useState(0); // pregunta dentro de "tus datos"
  const [fager, setFager] = useState<number[]>([2, 0, 1, 1, 1, 0]);
  const [cast, setCast] = useState<number[]>([3, 3, 1, 1, 1, 0]);
  const [fase, setFase] = useState(1);
  const [trig, setTrig] = useState<number[]>([0, 1, 2, 3, 4]);
  const [mot, setMot] = useState<number[]>([0, 1, 2, 3, 4, 5, 6, 7]);
  const [dDay, setDDay] = useState(() => nextMonday());
  const [prep, setPrep] = useState<number[]>([]);
  const TOTAL = 9;

  const tests = [...FAGER.map((q) => ({ ...q, tag: "Nicotina · Fagerström" })), ...CAST.map((q) => ({ ...q, tag: "Porros · test CAST" })), { ...FASE, tag: "Fase de cambio" }];
  const porros = quit.includes(0);
  const liado = quit.includes(1);

  type Dq = { tag: string; q: string; value: number; unit: string; min: number; max: number; set: (n: number) => void; note?: string };
  const datos: Dq[] = [
    { tag: "Sobre ti", q: "¿Cuántos años tienes?", value: age, unit: "años", min: 14, max: 90, set: setAge, note: "Con tu edad calculo mejor cómo se recupera tu cuerpo." },
    { tag: "Sobre ti", q: "¿Cuántos días a la semana sales?", value: salidas, unit: "días", min: 0, max: 7, set: setSalidas, note: "De fiesta, de cañas, a casa de amigos. Esos días se fuma distinto." },
  ];
  if (porros) {
    const pq: Dq[] = [
      { tag: "Porros", q: "En un día normal en casa, ¿cuántos porros te fumas?", value: n, unit: "porros", min: 1, max: 30, set: setN },
      ...(salidas > 0 ? [{ tag: "Porros", q: "¿Y los días que sales?", value: fuera, unit: "porros", min: 0, max: 30, set: setFuera, note: "Solo los porros. El tabaco de liar va aparte." }] : []),
      { tag: "Porros", q: "¿Cuántos años llevas fumando porros?", value: yp, unit: "años", min: 0, max: 60, set: setYp, note: "Más o menos. Cuenta desde que empezaste a fumar a diario." },
    ];
    pq.forEach((x, i) => datos.push({ ...x, tag: `Porros · ${i + 1} de ${pq.length}` }));
  }
  if (liado) {
    const lq: Dq[] = [
      ...(salidas > 0 ? [{ tag: "Tabaco de liar", q: "Los días que sales, ¿cuántos cigarrillos de liar te fumas?", value: liados, unit: "liados", min: 0, max: 40, set: setLiados, note: "Solo los cigarrillos, sin contar los porros." }] : []),
      { tag: "Tabaco de liar", q: "¿Cuántos años llevas fumando tabaco de liar?", value: yl, unit: "años", min: 0, max: 60, set: setYl, note: "Aunque solo sea cuando sales." },
    ];
    lq.forEach((x, i) => datos.push({ ...x, tag: `Tabaco de liar · ${i + 1} de ${lq.length}` }));
  }
  const d = datos[Math.min(dsub, datos.length - 1)];

  const calc = useMemo(() => {
    const dOut = Math.min(7, salidas);
    const porrosDia = porros ? (n * (7 - dOut) + fuera * dOut) / 7 : 0;
    const total = porrosDia * 365 * yp;
    const liadosTotal = liado ? liados * salidas * 52 * yl : 0;
    const cigs = total + liadosTotal; // cada porro lleva un cigarrillo
    const f = fager.reduce((a, b) => a + b, 0);
    const c = cast.reduce((a, b) => a + b, 0);
    const dep = f <= 2 ? "Muy baja" : f <= 4 ? "Baja" : f <= 5 ? "Moderada" : f <= 7 ? "Alta" : "Muy alta";
    return { total, liadosTotal, cigs, hashKg: (total * 0.03) / 1000, euros: total * 0.22 + liadosTotal * 0.16, f, c, dep };
  }, [porros, liado, n, fuera, salidas, liados, yp, yl, fager, cast]);

  const daysToD = Math.max(0, Math.round((startOfDay(dDay) - startOfDay()) / DAY));
  const reduceTo = Math.max(1, Math.round(n / 2.3));

  const finish = () => {
    const base = defaultState();
    const days = Math.max(1, daysToD);
    replaceState({
      ...base,
      onboarded: true,
      settings: {
        ...DEFAULT_SETTINGS,
        quitPorros: porros,
        quitTabaco: liado,
        startPorros: startOfDay(dDay),
        startTabaco: porros ? startOfDay(dDay + 28 * DAY) : startOfDay(dDay),
        porrosCasa: n,
        planInicio: startOfDay(),
        porrosFuera: fuera,
        diasFueraSemana: Math.min(7, salidas),
        salidasSemana: salidas,
        liadosPorSalida: liados,
        edad: age,
        anosPorros: yp,
        anosTabaco: yl,
        fagerstrom: calc.f,
        cast: calc.c,
        fase: FASE_N[fase],
        detonantes: trig.map((i) => TRIG[i][1]),
        motivos: mot.map((i) => MOT[i][1]),
        despertar: DEFAULT_SETTINGS.despertar,
      },
    });
    void days;
    router.replace("/tutorial/");
  };

  const next = () => {
    if (step === 2 && dsub < datos.length - 1) return setDsub(dsub + 1);
    if (step === 3 && sub === 5 && !porros) return setSub(12); // el CAST es solo de porros
    if (step === 3 && sub < tests.length - 1) return setSub(sub + 1);
    if (step === 1 && !quit.length) return;
    setStep(Math.min(TOTAL - 1, step + 1));
  };
  const back = () => {
    if (step === 2 && dsub > 0) return setDsub(Math.min(dsub, datos.length - 1) - 1);
    if (step === 3 && sub === 12 && !porros) return setSub(5);
    if (step === 3 && sub > 0) return setSub(sub - 1);
    setStep(Math.max(0, step - 1));
  };
  const toggle = (arr: number[], set: (v: number[]) => void, i: number) => set(arr.includes(i) ? arr.filter((x) => x !== i) : [...arr, i]);

  const cta = step === 0 ? "Empezar" : step === 7 ? "Me parece bien" : "Siguiente";
  const t = tests[sub];
  const ans = sub < 6 ? fager[sub] : sub < 12 ? cast[sub - 6] : fase;
  const setAns = (v: number) => {
    if (sub < 6) setFager(fager.map((x, i) => (i === sub ? v : x)));
    else if (sub < 12) setCast(cast.map((x, i) => (i === sub - 6 ? v : x)));
    else setFase(v);
  };
  const tagCount = sub < 6 ? `${sub + 1} de 6` : sub < 12 ? `${sub - 5} de 6` : "";

  return (
    <div style={{ minHeight: "100dvh", background: "linear-gradient(180deg, #a9ac7f 0%, #d5d6c3 45%, #e3e4d6 100%)", color: "#1d1a17", display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: 480, width: "100%", margin: "0 auto", padding: "calc(env(safe-area-inset-top) + 10px) 16px 0", display: "flex", alignItems: "center", gap: 12 }}>
        {step > 0 && (
          <button type="button" onClick={back} aria-label="Atrás" style={{ flex: "none", width: 44, height: 44, border: 0, borderRadius: "50%", background: "rgba(255,255,255,0.72)", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#1d1a17" }}>
            <Back />
          </button>
        )}
        <div style={{ flex: 1, display: "flex", gap: 4, height: 44, alignItems: "center" }} aria-label={`Paso ${step + 1} de ${TOTAL}`}>
          {Array.from({ length: TOTAL }).map((_, i) => (
            <span key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: i <= step ? "#1d1a17" : "rgba(255,255,255,0.6)" }} />
          ))}
        </div>
      </div>
      <main style={{ flex: 1, maxWidth: 480, width: "100%", margin: "0 auto", padding: "26px 20px 20px" }}>
        {step === 0 && (
          <>
            <img src="/icons/icon-192.png" alt="" style={{ display: "block", width: 64, height: 64, borderRadius: 15, marginBottom: 14, boxShadow: "0 12px 22px -12px rgba(29,26,23,0.6)" }} />
            <p style={eyebrow}>Piti</p>
            <h1 style={{ margin: 0, fontSize: 46, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.02 }}>
              Deja de fumar.
              <br />
              Tu <span style={hl}>montón</span> crece
            </h1>
            <p style={lead}>Te hago unas preguntas, una por pantalla. Con tus respuestas preparo tu plan.</p>
            <div style={{ marginTop: 18 }}>
              <Monton kind="porro" count={60} />
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <p style={eyebrow}>Empezamos</p>
            <h1 style={h1}>¿Qué quieres dejar?</h1>
            <p style={lead}>Puedes elegir los dos.</p>
            <div style={{ display: "grid", gap: 10, marginTop: 22 }}>
              {[["Porros", "Hachís mezclado con tabaco"], ["Tabaco de liar", "Cuando salgo"]].map(([l, s], i) => (
                <button key={l} type="button" aria-pressed={quit.includes(i)} onClick={() => toggle(quit, setQuit, i)} style={quit.includes(i) ? cardOn : cardOff}>
                  <span style={{ display: "block", fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em" }}>{l}</span>
                  <span style={{ display: "block", marginTop: 2, fontSize: 13, fontWeight: 500, opacity: 0.8 }}>{s}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {step === 2 && d && (
          <>
            <p style={eyebrow}>{d.tag}</p>
            <h1 style={h1}>{d.q}</h1>
            <Stepper value={d.value} unit={d.unit} min={d.min} max={d.max} onChange={d.set} />
            {d.note && <p style={lead}>{d.note}</p>}
          </>
        )}
        {step === 3 && (
          <>
            <p style={eyebrow}>{t.tag}{tagCount ? ` · ${tagCount}` : ""}</p>
            <h1 style={h1}>{t.q}</h1>
            <div style={{ display: "grid", gap: 10, marginTop: 22 }}>
              {t.opts.map(([l, s, v]) => (
                <button key={l} type="button" aria-pressed={ans === v} onClick={() => setAns(v)} style={ans === v ? cardOn : cardOff}>
                  <span style={{ display: "block", fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em" }}>{l}</span>
                  {s && <span style={{ display: "block", marginTop: 2, fontSize: 13, fontWeight: 500, opacity: 0.8 }}>{s}</span>}
                </button>
              ))}
            </div>
          </>
        )}
        {step === 4 && (
          <>
            <p style={eyebrow}>Detonantes</p>
            <h1 style={h1}>¿Cuándo te apetece más?</h1>
            <p style={lead}>Marca todos los que te pasen.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 22 }}>
              {TRIG.map(([l], i) => (
                <button key={l} type="button" aria-pressed={trig.includes(i)} onClick={() => toggle(trig, setTrig, i)} style={trig.includes(i) ? chipOn : chipOff}>{l}</button>
              ))}
            </div>
          </>
        )}
        {step === 5 && (
          <>
            <p style={eyebrow}>Tus motivos</p>
            <h1 style={h1}>¿Qué quieres recuperar?</h1>
            <p style={lead}>Te los recordaré cuando más cueste.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 22 }}>
              {MOT.map(([l], i) => (
                <button key={l} type="button" aria-pressed={mot.includes(i)} onClick={() => toggle(mot, setMot, i)} style={mot.includes(i) ? chipOn : chipOff}>{l}</button>
              ))}
            </div>
          </>
        )}
        {step === 6 && (
          <>
            <p style={eyebrow}>Lo que llevas fumado</p>
            <h1 style={{ margin: 0, fontSize: 40, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.02 }}>
              {porros ? (<>Unos <span style={hl}>{fmtN(calc.total)}</span> porros</>) : (<>Unos <span style={hl}>{fmtN(calc.liadosTotal)}</span> liados</>)}
            </h1>
            <p style={lead}>En {porros ? yp : yl} años. No es para juzgarte: es tu punto de partida.</p>
            <div style={white}>
              {([
                ...(porros ? [["Hachís", `${calc.hashKg.toFixed(1).replace(".", ",")} kg`]] : []),
                ...(porros && liado ? [["Cigarrillos de liar", fmtN(calc.liadosTotal)]] : []),
                ["Tabaco en total", `${fmtN(calc.cigs)} cigarrillos`],
                ["Dinero", `${fmtN(calc.euros)} €`],
                ["Edad al dejarlo", `${age} años`],
              ] as [string, string][]).map(([a, b], i) => (
                <div key={a} style={{ ...rowB, borderTop: i ? rowB.borderTop : "none" }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{a}</span>
                  <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{b}</span>
                </div>
              ))}
            </div>
            <p style={{ ...eyebrow, margin: "18px 0 8px" }}>Lo que empiezas a recuperar</p>
            <div style={{ display: "grid", gap: 8 }}>
              {[["24 H", "El monóxido de carbono sale de la sangre"], ["2 SEM", "El sueño empieza a asentarse"], ["1 MES", "Los receptores del cerebro se normalizan"]].map(([a, b]) => (
                <div key={a} style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
                  <span style={{ ...mono, flex: "none", width: 52, fontSize: 12, fontWeight: 500, color: "#636631" }}>{a}</span>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{b}</span>
                </div>
              ))}
            </div>
            {porros && <p style={{ margin: "12px 0 0", fontSize: 12.5, lineHeight: 1.4, color: "#6f665d" }}>Cada porro lleva un cigarrillo de tabaco, así que también cuenta en el total.</p>}
          </>
        )}
        {step === 7 && (
          <>
            <p style={eyebrow}>Tu plan</p>
            <h1 style={{ margin: 0, fontSize: 40, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.02 }}>
              {porros ? (<>Primero los <span style={hl}>porros</span></>) : (<>Fuera el <span style={hl}>liado</span></>)}
            </h1>
            <p style={lead}>
              {porros
                ? `Casi toda tu nicotina llega por los porros${trig.includes(0) ? ", y tu detonante más fuerte es el café" : ""}. Empezamos por ahí.`
                : "Tu tabaco va unido a salir. Empezamos por ahí."}
            </p>
            <div style={{ ...white, padding: "6px 18px" }}>
              {[
                ["Dependencia", `${calc.dep} · ${calc.f}/10`],
                ["Método", "6 semanas"],
                [porros ? "Dejas los porros" : "Lo dejas", fmtD(dDay)],
                ...(porros ? [["Hasta entonces", `de ${n} a ${reduceTo} al día`]] : []),
                ...(porros && liado ? [["Tabaco de liar", "desde la semana 5"]] : []),
              ].map(([a, b], i) => (
                <div key={a} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 0", borderTop: i ? "1px solid rgba(29,26,23,0.1)" : "none" }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{a}</span>
                  <span style={{ fontSize: 15, fontWeight: 800 }}>{b}</span>
                </div>
              ))}
            </div>
            <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: 14, padding: "0 4px" }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#4a433d" }}>¿Prefieres otro día? Si ya lo has dejado, pon esa fecha.</span>
              <input
                type="date"
                value={`${new Date(dDay).getFullYear()}-${String(new Date(dDay).getMonth() + 1).padStart(2, "0")}-${String(new Date(dDay).getDate()).padStart(2, "0")}`}
                onChange={(e) => e.target.value && setDDay(startOfDay(new Date(e.target.value + "T12:00").getTime()))}
                style={{ flex: "none", height: 44, border: 0, borderRadius: 12, background: "rgba(255,255,255,0.8)", color: "#1d1a17", fontSize: 15, fontWeight: 700, padding: "0 10px" }}
              />
            </label>
            {calc.c > 0 && <p style={{ margin: "10px 4px 0", fontSize: 12.5, color: "#6f665d" }}>CAST {calc.c}/24 · {FASE_N[fase]}</p>}
          </>
        )}
        {step === 8 && (
          <>
            <p style={eyebrow}>{daysToD > 0 ? "Hasta el día que lo dejas" : "El día que lo dejas"}</p>
            {daysToD > 0 ? (
              <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
                <span style={{ fontSize: 120, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.82 }}>{daysToD}</span>
                <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1, paddingBottom: 8 }}>
                  {daysToD === 1 ? "día para" : "días para"}
                  <br />
                  el {DOW[new Date(dDay).getDay()]}
                </span>
              </div>
            ) : (
              <h1 style={{ margin: 0, fontSize: 46, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.02 }}>
                Empieza <span style={hl}>hoy</span>
              </h1>
            )}
            <p style={lead}>{daysToD > 0 ? `Prepara el terreno. Tres cosas antes del ${DOW[new Date(dDay).getDay()]}:` : "Tres cosas para hoy:"}</p>
            <div style={{ ...white, marginTop: 16 }}>
              {["Cambia el sitio del primer café", "Saca el hachís de la vista", "Elige tu primera meta de ahorro"].map((x, i) => {
                const on = prep.includes(i);
                return (
                  <button key={x} type="button" aria-pressed={on} onClick={() => toggle(prep, setPrep, i)} style={{ display: "flex", gap: 12, alignItems: "center", padding: "14px 0", width: "100%", border: 0, background: "none", textAlign: "left", cursor: "pointer", color: "#1d1a17", borderTop: i ? "1px solid rgba(29,26,23,0.1)" : "none" }}>
                    <span style={{ flex: "none", width: 26, height: 26, borderRadius: "50%", boxShadow: on ? "none" : "inset 0 0 0 2px #636631", background: on ? "#636631" : "transparent", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{on ? "✓" : ""}</span>
                    <span style={{ fontSize: 15.5, fontWeight: 600 }}>{x}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </main>
      <div style={{ position: "sticky", bottom: 0, maxWidth: 480, width: "100%", margin: "0 auto", padding: "12px 20px calc(env(safe-area-inset-bottom) + 20px)" }}>
        <button
          type="button"
          onClick={step === TOTAL - 1 ? finish : next}
          disabled={step === 1 && !quit.length}
          style={{ width: "100%", height: 56, border: 0, borderRadius: 999, background: "#1d1a17", color: "#f5f5f0", fontSize: 17, fontWeight: 800, letterSpacing: "-0.015em", cursor: "pointer", boxShadow: "0 12px 24px -14px rgba(29,26,23,0.8)", opacity: step === 1 && !quit.length ? 0.4 : 1 }}
        >
          {step === TOTAL - 1 ? "Empezar el recorrido" : cta}
        </button>
      </div>
    </div>
  );
}
