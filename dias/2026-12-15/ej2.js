// Ejercicio 2 — 2026-12-15
// Arregla contarActivas para que RETORNE cuántas startups tienen activa: true.
export function contarActivas(startups) {
  let total = 0;
  for (const s of startups) {
    if (s.activa) total = total + 1;
  }
  total;
}
