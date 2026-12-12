// Mini proyecto 2026-12-12 — Demo Day
// Aquí solo van funciones que CALCULAN y RETORNAN (nada de console.log).

export const startups = [
  { nombre: "Minerva Lab", etapa: "pre-seed", mrr: 4200 },
  { nombre: "AguaSur", etapa: "seed", mrr: 350 },
  { nombre: "CobreData", etapa: "serie-a", mrr: 9500 },
  { nombre: "KelpTech", etapa: "pre-seed", mrr: 0 },
  { nombre: "Atacama AI", etapa: "seed", mrr: 1000 },
];

// Paso 1 — recibe UN objeto startup y RETORNA un string:
// etiqueta({ nombre: "AguaSur", etapa: "seed", mrr: 350 }) → "AguaSur (seed) — MRR 350"
export function etiqueta(startup) {
  // tu código aquí
}

// Paso 2 — recibe el array y RETORNA la suma de todos los mrr.
// mrrTotal(startups) → 15050      mrrTotal([]) → 0
export function mrrTotal(lista) {
  // tu código aquí
}
