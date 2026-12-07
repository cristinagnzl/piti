"use client";

import { useSyncExternalStore } from "react";

export type Sub = "porro" | "tabaco";

export type Slip = {
  id: string;
  ts: number;
  kind: Sub;
  qty: number;
  trigger?: string;
  note?: string;
};

export type Craving = { id: string; ts: number; kind: Sub; outcome: "superada" | "fumada"; trigger?: string; mins?: number };

export type DayClose = { mood?: number; note?: string; ts: number };

export type Settings = {
  quitPorros: boolean;
  quitTabaco: boolean;
  startPorros: number; // ms, día en que dejaste los porros (o empezaste el plan)
  startTabaco: number;
  porrosCasa: number; // al día, en casa
  porrosFuera: number; // al día, días que sales
  diasFueraSemana: number;
  liadosPorSalida: number;
  salidasSemana: number;
  hashPrecio100g: number;
  hashGramosPorro: number;
  cajetillaPrecio: number;
  papelPrecio: number;
  papelUnidades: number;
  bolsaPrecio: number;
  bolsaLiados: number;
  hashRestante: number; // g que te quedaban al empezar
  despertar: string; // "08:00"
  detonantes: string[];
  motivos: string[];
  meta: { nombre: string; corto: string; importe: number };
  avisos: { riesgo: boolean; minutosAntes: number; ejercicio: boolean; ejercicioHora: string; hitos: boolean; cierre: boolean; cierreHora: string; noche: boolean };
  apariencia: "auto" | "dia" | "noche";
  edad?: number;
  anosPorros?: number;
  anosTabaco?: number;
  fagerstrom?: number;
  cast?: number;
  fase?: string;
  planInicio?: number; // día en que hiciste el cuestionario (empieza la reducción)
};

export type State = {
  version: 1;
  onboarded: boolean;
  tutorialVisto: boolean;
  settings: Settings;
  slips: Slip[];
  cravings: Craving[];
  compromisos: Record<string, number>; // yyyy-mm-dd -> ts
  cierres: Record<string, DayClose>;
  sintomas: Record<string, string[]>;
  empaquetados: { porro: number; tabaco: number }; // unidades ya empaquetadas
  ejerciciosHechos: Record<string, number>;
  notado: Record<string, string[]>;
  antes: Record<string, { porro: number; tabaco: number }>; // lo fumado antes de dejarlo, por día
  sub: Sub;
};

const DAY = 86400000;

export function startOfDay(t = Date.now()) {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export const DEFAULT_SETTINGS: Settings = {
  quitPorros: true,
  quitTabaco: true,
  startPorros: startOfDay(),
  startTabaco: startOfDay(),
  porrosCasa: 7,
  porrosFuera: 3.5,
  diasFueraSemana: 2,
  liadosPorSalida: 5,
  salidasSemana: 1.5,
  hashPrecio100g: 210,
  hashGramosPorro: 0.03,
  cajetillaPrecio: 2.5,
  papelPrecio: 1.1,
  papelUnidades: 33,
  bolsaPrecio: 4.85,
  bolsaLiados: 30,
  hashRestante: 20,
  despertar: "08:00",
  detonantes: [
    "Café",
    "Salir",
    "Después de comer",
    "Noche",
    "Estrés",
    "Aburrimiento",
    "Gente que fuma",
    "Trabajar",
    "Tras discutir",
  ],
  motivos: [
    "Dormir mejor",
    "Cabeza clara",
    "Pulmones",
    "Piel y olor",
    "Dinero",
    "Libertad",
    "Salud a largo plazo",
    "Coherencia profesional",
  ],
  meta: { nombre: "Una cena fuera", corto: "Cena", importe: 40 },
  avisos: { riesgo: true, minutosAntes: 20, ejercicio: true, ejercicioHora: "10:00", hitos: true, cierre: true, cierreHora: "22:30", noche: true },
  apariencia: "auto",
};

export function defaultState(): State {
  return {
    version: 1,
    onboarded: false,
    tutorialVisto: false,
    settings: { ...DEFAULT_SETTINGS, startPorros: startOfDay(), startTabaco: startOfDay() },
    slips: [],
    cravings: [],
    compromisos: {},
    cierres: {},
    sintomas: {},
    empaquetados: { porro: 0, tabaco: 0 },
    ejerciciosHechos: {},
    notado: {},
    antes: {},
    sub: "porro",
  };
}

const KEY = "piti:v1";
let state: State | null = null;
const listeners = new Set<() => void>();

function load(): State {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as State;
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...parsed.settings, avisos: { ...base.settings.avisos, ...(parsed.settings?.avisos || {}) }, meta: { ...base.settings.meta, ...(parsed.settings?.meta || {}) } },
        empaquetados: { ...base.empaquetados, ...parsed.empaquetados },
      };
    }
  } catch {}
  return defaultState();
}

export function getState(): State {
  if (!state) state = load();
  return state;
}

export function setState(update: Partial<State> | ((s: State) => Partial<State>)) {
  const cur = getState();
  const patch = typeof update === "function" ? update(cur) : update;
  state = { ...cur, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

export function setSettings(patch: Partial<Settings>) {
  setState((s) => ({ settings: { ...s.settings, ...patch } }));
}

export function replaceState(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

export function resetAll() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  state = defaultState();
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = load();
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

const serverState = defaultState();
export function useStore(): State {
  return useSyncExternalStore(subscribe, getState, () => serverState);
}

export function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function dayKey(t = Date.now()) {
  const d = new Date(t);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export { DAY };
