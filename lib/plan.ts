import { DAY, startOfDay } from "./store";

export type Week = { n: number; title: string; hl: string; sub: string; intro: string; steps: string[] };

export const WEEKS: Week[] = [
  {
    n: 1,
    title: "El porro de la mañana",
    hl: "mañana",
    sub: "Romper el café-porro",
    intro: "El primero del día es el que más pesa. Esta semana lo separas del café.",
    steps: [
      "Retrasa el primer porro 30 minutos cada día.",
      "Toma el café en otro sitio y con otra taza.",
      "Si llega el ansia, haz la ola de 3 minutos antes de decidir.",
      "Apunta cada porro que fumes, sin juzgarte.",
    ],
  },
  {
    n: 2,
    title: "Dormir sin porro",
    hl: "porro",
    sub: "Rutina de noche y sueño",
    intro: "Esta semana tu cuerpo aprende a dormirse solo. Las primeras noches cuestan: es normal y pasa.",
    steps: [
      "Fija una hora de irte a la cama y respétala.",
      "Pantallas fuera 30 minutos antes.",
      "Ducha templada o lectura en papel como nueva señal de sueño.",
      "Si no duermes en 20 minutos, levántate y vuelve con sueño.",
    ],
  },
  {
    n: 3,
    title: "Las tardes",
    hl: "tardes",
    sub: "Después de comer y el aburrimiento",
    intro: "Después de comer y a media tarde llega el vacío. Esta semana lo llenas antes de que llegue.",
    steps: [
      "Al terminar de comer, levántate y friega o sal a caminar 10 minutos.",
      "Prepara una lista de cinco cosas de 15 minutos para la tarde.",
      "Lávate los dientes después de comer: corta el ritual.",
      "Apunta a qué hora aprieta más.",
    ],
  },
  {
    n: 4,
    title: "Casa sin porros",
    hl: "porros",
    sub: "Sin nada a mano",
    intro: "Lo que está a mano se fuma. Esta semana tu casa deja de ser un sitio para fumar.",
    steps: [
      "Saca de casa papel, boquillas y mecheros que sobren.",
      "Decide qué haces con el hachís que queda y hazlo hoy.",
      "Ventila y lava lo que huela a porro: sofá, cortinas, ropa.",
      "Cambia de sitio el rincón donde fumabas.",
    ],
  },
  {
    n: 5,
    title: "Fuera, sin liado",
    hl: "liado",
    sub: "Salir, café y trabajo",
    intro: "Fuera de casa el liado aparece solo. Esta semana llevas un plan para cada salida.",
    steps: [
      "Antes de salir, decide qué vas a decir si te ofrecen.",
      "Lleva algo en las manos: chicle sin azúcar, agua, un caramelo.",
      "No compres bolsa: si no la tienes, no lías.",
      "Si fumas uno, apúntalo y sigue: no es volver a empezar.",
    ],
  },
  {
    n: 6,
    title: "Afianzar",
    hl: "Afianzar",
    sub: "Qué hacer si llega un desliz",
    intro: "Ya sabes hacerlo. Esta semana preparas el plan para cuando algo se tuerza.",
    steps: [
      "Escribe tus tres situaciones de más riesgo y qué harás en cada una.",
      "Decide a quién avisas si te ves cerca de fumar.",
      "Repasa lo que has ganado: sueño, dinero, cabeza.",
      "Un desliz es un dato, no una recaída. Apunta y sigue.",
    ],
  },
];

export type Exercise = {
  id: string;
  group: string;
  method: "TCC" | "ACT" | "Mindfulness" | "EM";
  title: string;
  why: string;
  steps: string[];
};

export const GROUPS = [
  { id: "ansia", title: "Para el ansia", sub: "Surfear la ola, sin pelearla" },
  { id: "cafe", title: "Para el café", sub: "Cambiar el ritual de la mañana" },
  { id: "dormir", title: "Para dormir", sub: "Bajar el ritmo sin porro" },
  { id: "estres", title: "Para el estrés", sub: "Lo que piensas cuando aprieta" },
];

export const EXERCISES: Exercise[] = [
  // Ansia (ACT y mindfulness)
  { id: "ola", group: "ansia", method: "ACT", title: "Surfear la ola", why: "El ansia sube, toca techo y baja. Si no la peleas, pasa antes.", steps: ["Nota dónde la sientes en el cuerpo.", "Ponle un número del 1 al 10.", "Respira lento y mira cómo cambia el número.", "Cuando baje de 4, sigue con lo que hacías."] },
  { id: "nombrar", group: "ansia", method: "ACT", title: "Ponerle nombre", why: "Decir «estoy teniendo ganas» pone distancia entre tú y las ganas.", steps: ["Di en voz baja: «Estoy notando ganas de fumar».", "Repite: «Me doy cuenta de que noto ganas».", "Observa si la fuerza cambia un poco.", "Vuelve a lo que estabas haciendo."] },
  { id: "hojas", group: "ansia", method: "Mindfulness", title: "Hojas en el río", why: "Los pensamientos de fumar son eso: pensamientos. Pasan si los dejas.", steps: ["Cierra los ojos e imagina un río lento.", "Pon cada pensamiento en una hoja.", "Deja que la corriente se la lleve.", "Tres minutos. Si te enganchas, vuelve al río."] },
  { id: "54321", group: "ansia", method: "Mindfulness", title: "5-4-3-2-1", why: "Llevar la atención a los sentidos baja la intensidad en segundos.", steps: ["Nombra 5 cosas que ves.", "4 que puedes tocar.", "3 que oyes.", "2 que hueles y 1 que saboreas."] },
  { id: "valores", group: "ansia", method: "ACT", title: "Hacia lo que importa", why: "Cada vez que no fumas das un paso hacia lo que valoras.", steps: ["Piensa en uno de tus motivos.", "Imagina cómo es tu día dentro de un mes sin fumar.", "Elige una acción pequeña que vaya en esa dirección.", "Hazla ahora."] },
  { id: "urge-delay", group: "ansia", method: "TCC", title: "Diez minutos más", why: "Retrasar la decisión le quita fuerza. Casi nunca vuelve igual.", steps: ["Dite: «Lo decido dentro de 10 minutos».", "Pon un temporizador.", "Haz algo con las manos mientras tanto.", "Cuando suene, vuelve a decidir."] },
  { id: "cuerpo", group: "ansia", method: "Mindfulness", title: "Escáner rápido", why: "El ansia es una sensación física. Mirarla de cerca la hace más pequeña.", steps: ["Recorre el cuerpo de la cabeza a los pies.", "Para donde notes tensión.", "Suelta los hombros y la mandíbula.", "Respira hacia esa zona tres veces."] },
  { id: "agua", group: "ansia", method: "TCC", title: "Agua fría y manos ocupadas", why: "Cambiar la sensación de la boca y las manos corta el automático.", steps: ["Bebe un vaso de agua fría despacio.", "Coge algo para las manos: un boli, una goma.", "Cambia de habitación.", "Cuenta 20 respiraciones."] },
  // Café (TCC)
  { id: "cafe-sitio", group: "cafe", method: "TCC", title: "El primer café, en otro sitio", why: "Tu cerebro une ese café con el primer porro. Si cambias el sitio, la unión se afloja.", steps: ["Esta noche, deja la taza en otro sitio.", "Mañana, toma el primer café en la terraza o en la cocina, no en el sofá.", "Apunta cómo fue: un toque basta."] },
  { id: "cafe-taza", group: "cafe", method: "TCC", title: "Otra taza, otro gesto", why: "Los pequeños cambios rompen la cadena de gestos automáticos.", steps: ["Usa una taza que no usabas.", "Cambia el café por un té dos días.", "Fíjate en qué parte del ritual echas de menos."] },
  { id: "cafe-orden", group: "cafe", method: "TCC", title: "Cambiar el orden", why: "Si el café ya no es lo primero, el porro pierde su sitio.", steps: ["Al despertar, ducha antes del café.", "Desayuna algo sólido con el café.", "Sal a la calle 5 minutos después."] },
  { id: "cafe-plan", group: "cafe", method: "TCC", title: "Si pasa esto, hago esto", why: "Decidir antes qué harás es más fácil que decidir con ganas.", steps: ["Escribe: «Si me tomo el café y tengo ganas, entonces…».", "Elige una acción concreta.", "Léela antes de dormir."] },
  { id: "cafe-sabor", group: "cafe", method: "Mindfulness", title: "Saborear el café", why: "Prestar atención al café hace que sea el protagonista, no el porro.", steps: ["Huele el café antes del primer sorbo.", "Nota la temperatura y el sabor.", "Bebe sin pantalla y sin prisa."] },
  // Dormir
  { id: "rutina", group: "dormir", method: "TCC", title: "Rutina de 30 minutos", why: "El cuerpo aprende a dormir con señales que se repiten.", steps: ["Misma hora cada noche.", "Luz baja y pantallas fuera.", "Algo templado: ducha o infusión.", "Cama solo para dormir."] },
  { id: "respira-478", group: "dormir", method: "Mindfulness", title: "Respiración lenta", why: "Alargar la espiración baja el pulso y prepara el sueño.", steps: ["Inspira en 4.", "Aguanta 4.", "Suelta en 6.", "Repite 8 veces."] },
  { id: "suenos", group: "dormir", method: "TCC", title: "Sueños intensos", why: "Sin porro vuelve la fase REM y los sueños se notan más. Es buena señal.", steps: ["Si te despiertas, recuerda: es parte de la recuperación.", "Apunta el sueño en una línea si te ayuda.", "Vuelve a respirar lento."] },
  { id: "levantarse", group: "dormir", method: "TCC", title: "Levantarse a tiempo", why: "Dar vueltas en la cama une la cama con el desvelo.", steps: ["Si a los 20 minutos no duermes, levántate.", "Haz algo aburrido con luz baja.", "Vuelve cuando tengas sueño."] },
  { id: "cuerpo-noche", group: "dormir", method: "Mindfulness", title: "Soltar el cuerpo", why: "Relajar los músculos uno a uno ayuda a dormirse sin ayuda.", steps: ["Aprieta los pies 5 segundos y suelta.", "Sube por piernas, tripa, manos y hombros.", "Termina en la cara.", "Quédate quieta y respira."] },
  { id: "preocupaciones", group: "dormir", method: "TCC", title: "Vaciar la cabeza", why: "Escribir lo pendiente quita peso a la noche.", steps: ["Antes de cenar, apunta lo que te preocupa.", "Al lado, un primer paso para cada cosa.", "Cierra la libreta: mañana sigue ahí."] },
  // Estrés (TCC)
  { id: "pensamiento", group: "estres", method: "TCC", title: "Pillar el pensamiento", why: "«Me lo merezco» o «uno no pasa nada» son pensamientos, no hechos.", steps: ["Escribe el pensamiento tal cual.", "¿Qué pruebas hay a favor y en contra?", "Escribe una frase más ajustada."] },
  { id: "pros-contras", group: "estres", method: "EM", title: "La balanza", why: "Ver lo que ganas y lo que pierdes te recuerda por qué empezaste.", steps: ["Escribe lo que te da fumar.", "Escribe lo que te quita.", "Escribe lo que te da no fumar.", "Mira qué columna pesa más hoy."] },
  { id: "escala", group: "estres", method: "EM", title: "Del 0 al 10", why: "Puntuar las ganas de cambiar muestra lo que ya tienes a favor.", steps: ["¿Cuánto te importa dejarlo, del 0 al 10?", "¿Por qué no un número más bajo?", "¿Qué te haría subir un punto?"] },
  { id: "problema", group: "estres", method: "TCC", title: "Resolver, no fumar", why: "El porro aplaza el problema. Un paso pequeño lo encoge.", steps: ["Define el problema en una frase.", "Escribe tres opciones, sin juzgarlas.", "Elige una y el primer paso.", "Ponle hora."] },
  { id: "discusion", group: "estres", method: "TCC", title: "Después de discutir", why: "Tras una discusión el cuerpo pide calmarse rápido. Hay otras formas.", steps: ["Sal de la habitación.", "Respira lento 2 minutos.", "Escribe lo que sientes sin mandarlo.", "Vuelve cuando el pulso baje."] },
  { id: "autocompasion", group: "estres", method: "ACT", title: "Hablarte bien", why: "Tratarte con dureza aumenta las ganas. Tratarte como a una amiga las baja.", steps: ["¿Qué le dirías a una amiga en tu lugar?", "Dítelo a ti, en segunda persona.", "Pon la mano en el pecho mientras lo dices."] },
  { id: "pausa", group: "estres", method: "Mindfulness", title: "Pausa de 3 minutos", why: "Parar un momento evita que el estrés decida por ti.", steps: ["Minuto 1: ¿qué noto ahora?", "Minuto 2: solo la respiración.", "Minuto 3: abre la atención a todo el cuerpo."] },
];

export function exercisesOf(group: string) {
  return EXERCISES.filter((e) => e.group === group);
}

export function currentWeek(planStart: number, now = Date.now()) {
  if (!Number.isFinite(planStart)) planStart = now;
  const d = Math.floor((startOfDay(now) - startOfDay(planStart)) / DAY);
  return Math.max(1, Math.min(6, Math.floor(d / 7) + 1));
}

const WEEK_GROUP: Record<number, string> = { 1: "cafe", 2: "dormir", 3: "estres", 4: "ansia", 5: "ansia", 6: "estres" };

export function todayExercise(planStart: number, now = Date.now()) {
  if (!Number.isFinite(planStart)) planStart = now;
  const w = currentWeek(planStart, now);
  const list = exercisesOf(WEEK_GROUP[w]);
  const d = Math.floor((startOfDay(now) - startOfDay(planStart)) / DAY);
  return list[Math.max(0, d) % list.length];
}

export const EXERCISE_PHOTO: Record<string, string> = {
  cafe: "/fotos/cafe.webp",
  dormir: "/fotos/luna.webp",
  ansia: "/fotos/vaso.webp",
  estres: "/fotos/vaso.webp",
};
