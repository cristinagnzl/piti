/** Etapas de recuperación por órgano y por mente. Orientativo, con fuentes. */
export type Stage = { name: string; when: string; text: string };
export type AreaInfo = {
  line: string; // frase corta en Progreso
  intro: string;
  stages: Stage[];
  notes: string[]; // "Lo que has notado"
  week: string; // "Esta semana"
  sources: string;
};

export const AREA_INFO: Record<string, AreaInfo> = {
  pulmones: {
    line: "Los cilios vuelven a barrer. La tos puede aumentar unos días: es limpieza.",
    intro: "Cada porro llevaba un cigarrillo entero, y el humo del porro se aguanta más dentro. Tus pulmones ya han empezado a limpiarse.",
    stages: [
      { name: "Limpieza", when: "Ahora", text: "Los cilios vuelven a moverse y barren el moco. La tos puede subir unos días: es limpieza." },
      { name: "Respiras mejor", when: "2–12 semanas", text: "Menos flemas y pitos al respirar. Subir cuestas cuesta menos." },
      { name: "Menos infecciones", when: "1–9 meses", text: "Los pulmones se defienden mejor de catarros y bronquitis." },
      { name: "Riesgo a la baja", when: "1 año y más", text: "El riesgo de enfermedad pulmonar baja año a año." },
    ],
    notes: ["Tos por la mañana", "Flemas", "Me ahogo menos", "Huelo mejor"],
    week: "Camina 20 minutos a paso vivo. Ayuda a soltar las flemas.",
    sources: "OMS, NHS, CDC; Tashkin 2013 (fumar cannabis y pulmón). Es orientativo: si la tos dura más de 3 semanas o hay sangre, consulta a tu médico.",
  },
  corazon: {
    line: "Sin la nicotina de los porros, el pulso y la tensión ya no suben cada vez.",
    intro: "La nicotina y el THC aceleran el pulso. Sin ellos, el corazón trabaja más tranquilo desde el primer día.",
    stages: [
      { name: "Pulso en calma", when: "20 minutos", text: "El pulso y la tensión bajan tras el último cigarrillo." },
      { name: "Más oxígeno", when: "1–3 días", text: "Sale el monóxido de carbono y la sangre lleva más oxígeno." },
      { name: "Menos esfuerzo", when: "1–9 meses", text: "El corazón bombea con menos esfuerzo al hacer ejercicio." },
      { name: "Riesgo a la mitad", when: "1 año", text: "El riesgo de infarto por fumar baja a la mitad." },
    ],
    notes: ["Pulso más tranquilo", "Menos palpitaciones", "Más aguante"],
    week: "Sube por las escaleras una vez al día y fíjate en cómo respiras.",
    sources: "OMS, NHS, CDC. Es orientativo: ante dolor en el pecho, consulta a tu médico.",
  },
  circulacion: {
    line: "Los vasos se relajan y llega más oxígeno a manos y pies.",
    intro: "La nicotina estrecha los vasos. Al dejarla, la sangre circula mejor y llega a manos y pies.",
    stages: [
      { name: "Vasos relajados", when: "Primeros días", text: "Los vasos se relajan y las manos y pies se notan menos fríos." },
      { name: "Mejor riego", when: "2–12 semanas", text: "La circulación mejora y caminar cansa menos." },
      { name: "Tejidos más sanos", when: "3–9 meses", text: "Las heridas curan antes y la piel recibe más sangre." },
      { name: "Riesgo a la baja", when: "1 año y más", text: "Baja el riesgo de problemas en las arterias." },
    ],
    notes: ["Manos menos frías", "Camino mejor", "Menos hormigueo"],
    week: "Muévete 5 minutos cada hora si trabajas sentada.",
    sources: "OMS, NHS, CDC.",
  },
  piel: {
    line: "El oxígeno vuelve a la piel; el tono mejora en semanas.",
    intro: "El humo quita oxígeno a la piel y la reseca. Sin él, el tono y el olor cambian pronto.",
    stages: [
      { name: "Sin olor a humo", when: "Primeros días", text: "Pelo, manos y ropa dejan de oler a humo." },
      { name: "Más oxígeno", when: "2–4 semanas", text: "Llega más sangre y oxígeno: el tono mejora." },
      { name: "Más hidratada", when: "1–3 meses", text: "La piel retiene mejor el agua y se ve menos apagada." },
      { name: "Envejece más lento", when: "1 año y más", text: "El colágeno sufre menos y las arrugas avanzan más despacio." },
    ],
    notes: ["Mejor tono", "Dedos sin olor", "Pelo sin olor"],
    week: "Bebe agua a lo largo del día: la piel lo nota.",
    sources: "OMS, NHS.",
  },
  encias: {
    line: "Vuelve la sangre al tejido: pueden sangrar un poco al principio.",
    intro: "Fumar esconde el sangrado de las encías. Al dejarlo vuelve el riego y pueden sangrar un poco: es buena señal.",
    stages: [
      { name: "Vuelve el riego", when: "Primeras semanas", text: "Las encías reciben más sangre y pueden sangrar al cepillar." },
      { name: "Menos inflamación", when: "1–3 meses", text: "Se desinflaman y sangran menos." },
      { name: "Boca más sana", when: "3–12 meses", text: "Mejoran el aliento, el sabor y la defensa de la boca." },
      { name: "Riesgo a la baja", when: "1 año y más", text: "Baja el riesgo de enfermedad de las encías." },
    ],
    notes: ["Sangran al cepillar", "Mejor aliento", "Más sabor"],
    week: "Usa hilo dental cada noche esta semana.",
    sources: "NHS, CDC. Si el sangrado sigue tras unas semanas, consulta a tu dentista.",
  },
  sueno: {
    line: "Los primeros días cuesta dormir y los sueños son intensos. Se asienta en unas dos semanas.",
    intro: "El THC aplasta la fase REM. Al dejarlo, vuelve con fuerza: sueños intensos y despertares. Después, duermes más profundo.",
    stages: [
      { name: "Noches difíciles", when: "Días 1–7", text: "Cuesta dormirse y los sueños son vívidos. Es la abstinencia y pasa." },
      { name: "Se asienta", when: "Semanas 2–3", text: "Menos despertares y sueños menos intensos." },
      { name: "Sueño profundo", when: "Semanas 4–6", text: "Duermes más seguido y te levantas más descansada." },
      { name: "Sueño propio", when: "2 meses y más", text: "Tu cuerpo duerme solo, sin ayuda." },
    ],
    notes: ["Me cuesta dormirme", "Sueños intensos", "Me despierto menos", "Me levanto mejor"],
    week: "Misma hora de cama todas las noches, también el fin de semana.",
    sources: "Budney 2004 (abstinencia de cannabis); NHS.",
  },
  memoria: {
    line: "La memoria de trabajo mejora cuando el THC deja de estar presente.",
    intro: "El THC frena la memoria de trabajo y la atención. Al dejarlo, la cabeza se aclara en semanas.",
    stages: [
      { name: "Niebla", when: "Días 1–7", text: "Puede costar concentrarse mientras el cuerpo se ajusta." },
      { name: "Se aclara", when: "Semanas 2–4", text: "Mejora la memoria de trabajo: recuerdas más fácil lo que haces." },
      { name: "Atención", when: "1–3 meses", text: "Te concentras durante más rato y con menos esfuerzo." },
      { name: "Cabeza clara", when: "3 meses y más", text: "La mayoría de las funciones vuelven a su nivel." },
    ],
    notes: ["Me concentro mejor", "Recuerdo más", "Pienso más rápido"],
    week: "Lee 15 minutos en papel cada día y fíjate en cuánto aguantas.",
    sources: "Budney 2004; revisiones sobre cannabis y cognición.",
  },
  animo: {
    line: "La irritabilidad tiene su pico en la primera semana y luego baja.",
    intro: "Los primeros días puede haber irritabilidad, nervios o tristeza. Es la abstinencia, no tú, y baja pronto.",
    stages: [
      { name: "Pico", when: "Días 2–6", text: "Irritabilidad, nervios e inquietud en su punto más alto." },
      { name: "Baja", when: "Semanas 2–3", text: "Las emociones se ordenan y los picos se suavizan." },
      { name: "Más estable", when: "1–3 meses", text: "Menos ansiedad de base que cuando fumabas." },
      { name: "Equilibrio", when: "3 meses y más", text: "El ánimo se sostiene solo, sin el porro." },
    ],
    notes: ["Irritable", "Nerviosa", "Más tranquila", "Mejor ánimo"],
    week: "Cuando notes irritación, sal a caminar 10 minutos antes de responder.",
    sources: "Budney 2004; NHS.",
  },
  motivacion: {
    line: "El sistema de recompensa se reequilibra poco a poco.",
    intro: "El porro da recompensa fácil. Sin él, al principio todo parece plano; poco a poco vuelven las ganas de hacer cosas.",
    stages: [
      { name: "Plano", when: "Semanas 1–2", text: "Puede costar disfrutar de cosas normales. Es temporal." },
      { name: "Se despierta", when: "Semanas 3–6", text: "Vuelven pequeñas ganas: planes, ejercicio, quedar." },
      { name: "Recompensa propia", when: "2–3 meses", text: "Disfrutas más de las cosas sin necesitar el porro." },
      { name: "Iniciativa", when: "3 meses y más", text: "Tienes más energía para empezar cosas." },
    ],
    notes: ["Todo me da igual", "Más ganas de hacer cosas", "Más energía"],
    week: "Apunta una cosa pequeña que te apetezca hacer y hazla.",
    sources: "Revisiones sobre cannabis y sistema de recompensa.",
  },
  receptores: {
    line: "Los receptores del cannabis vuelven a niveles normales en unas cuatro semanas.",
    intro: "El consumo frecuente reduce los receptores CB1 del cerebro. Sin THC, vuelven a su nivel en unas semanas.",
    stages: [
      { name: "Ajuste", when: "Días 1–2", text: "Empiezan a recuperarse en cuanto deja de haber THC." },
      { name: "Recuperándose", when: "Semanas 1–4", text: "Los receptores CB1 suben cada día." },
      { name: "De vuelta", when: "4 semanas", text: "Vuelven a niveles normales. Menos irritabilidad." },
      { name: "Afianzado", when: "Más de 4 semanas", text: "Tu cerebro funciona con sus propios cannabinoides." },
    ],
    notes: ["Menos ansia", "Menos irritable"],
    week: "Repasa cuántos días llevas: cada uno cuenta para tus receptores.",
    sources: "Hirvonen 2012 (receptores CB1); D'Souza 2016.",
  },
};

/** Etapa actual (1-4) y relleno de cada una de las 4 barras. */
export function stageOf(pct: number) {
  const fills = [0, 1, 2, 3].map((i) => Math.max(0, Math.min(1, (pct - i * 25) / 25)));
  const stage = Math.min(4, Math.floor(pct / 25) + 1);
  return { stage, fills };
}
