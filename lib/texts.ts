const WORDS = [
  "Cero", "Un", "Dos", "Tres", "Cuatro", "Cinco", "Seis", "Siete", "Ocho", "Nueve", "Diez",
  "Once", "Doce", "Trece", "Catorce", "Quince", "Dieciséis", "Diecisiete", "Dieciocho", "Diecinueve", "Veinte",
  "Veintiún", "Veintidós", "Veintitrés", "Veinticuatro", "Veinticinco", "Veintiséis", "Veintisiete", "Veintiocho", "Veintinueve", "Treinta",
];

export function numWord(n: number) {
  return WORDS[n] ?? String(n);
}

export function compromisoText(day: number) {
  if (day <= 0) return "Hoy me quedo dentro de mi límite. Cada uno menos me acerca al día en que lo dejo.";
  const n = Math.max(1, day);
  const lead = n === 1 ? "Primer día sin porro" : `${numWord(n)} días sin porro`;
  let tail: string;
  if (n <= 1) tail = "hoy solo cuenta hoy.";
  else if (n <= 3) tail = "lo más duro está pasando ya.";
  else if (n <= 7) tail = "las ganas empiezan a bajar.";
  else if (n <= 14) tail = "tu sueño profundo empieza a volver.";
  else if (n <= 28) tail = "tus receptores se están poniendo al día.";
  else if (n <= 90) tail = "la cabeza está cada vez más clara.";
  else tail = "esto ya es tu forma de vivir.";
  return `${lead}: ${tail}`;
}
