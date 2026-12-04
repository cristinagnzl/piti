"use client";

import { getState } from "./store";
import { MILESTONES, milestoneState, riskHours } from "./calc";

function supported() {
  return typeof window !== "undefined" && "Notification" in window && "serviceWorker" in navigator;
}

function standalone() {
  return (
    typeof window !== "undefined" &&
    (window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true)
  );
}

export async function enablePush(): Promise<string> {
  if (!supported()) {
    return standalone()
      ? "Este iPhone no permite avisos. Hace falta iOS 16.4 o más."
      : "Para recibir avisos, añade Piti a la pantalla de inicio y ábrela desde allí.";
  }
  if (Notification.permission === "granted") return "ok";
  if (Notification.permission === "denied") return "Los avisos están bloqueados. Actívalos en Ajustes del iPhone › Notificaciones › Piti.";
  const p = await Notification.requestPermission();
  return p === "granted" ? "ok" : "Sin permiso, Piti no puede avisarte.";
}

export function pushState() {
  if (typeof window === "undefined") return "";
  if (!supported()) return standalone() ? "Este dispositivo no admite avisos." : "Los avisos funcionan con Piti añadida a la pantalla de inicio.";
  if (Notification.permission === "denied") return "Avisos bloqueados en los ajustes del iPhone.";
  if (Notification.permission !== "granted") return "Al activar uno, el iPhone te pedirá permiso.";
  return "Piti te avisa mientras la app está abierta o en segundo plano.";
}

async function show(title: string, body: string, tag: string) {
  if (!supported() || Notification.permission !== "granted") return;
  const reg = await navigator.serviceWorker.ready;
  reg.showNotification(title, { body, tag, icon: "/icons/icon-192.png", badge: "/icons/icon-192.png" });
}

function minutesToday(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Programa los avisos de las próximas horas mientras la app sigue viva. */
export function scheduleLocal(): () => void {
  const timers: number[] = [];
  const st = getState();
  const a = st.settings.avisos;
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const at = (min: number, f: () => void) => {
    let diff = min - nowMin;
    if (diff <= 0) return;
    if (diff > 24 * 60) return;
    timers.push(window.setTimeout(f, diff * 60000));
  };
  if (a.riesgo) {
    for (const r of riskHours(st)) {
      const h = Math.floor(r.min / 60);
      if (!a.noche && (h >= 23 || h < 7)) continue;
      at(r.min - a.minutosAntes, () => show(`${r.label} en ${a.minutosAntes} min`, "Ten pensado qué harás. Si llegan las ganas, abre Piti y aguanta la ola.", `riesgo-${r.min}`));
    }
  }
  if (a.ejercicio) at(minutesToday(a.ejercicioHora), () => show("Ejercicio de hoy", "Cinco minutos. Ya está escrito.", "ejercicio"));
  if (a.cierre) at(minutesToday(a.cierreHora), () => show("Cerrar el día", "Repasa cómo fue y guarda lo que tu cuerpo ya ha curado.", "cierre"));
  if (a.hitos) {
    const m = milestoneState(st);
    if (m.nextAt && m.next) {
      const diff = m.nextAt - Date.now();
      if (diff > 0 && diff < 24 * 3600000) timers.push(window.setTimeout(() => show(`Hito: ${m.next!.title}`, m.next!.text, `hito-${m.next!.key}`), diff));
    }
  }
  return () => timers.forEach(clearTimeout);
}

export { MILESTONES };
