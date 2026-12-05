// cohorte.js — Mini proyecto 2026-12-05
// Aquí van SOLO cálculos: funciones que reciben datos y RETORNAN un valor.
// Nada de console.log en este archivo (eso va en reporte.js).

export const startups = [
  { nombre: "AguaSur", cohorte: "2026-B", etapa: "seed", mrr: 350 },
  { nombre: "Minerva Lab", cohorte: "2026-B", etapa: "pre-seed", mrr: 4200 },
  { nombre: "SolarNorte", cohorte: "2026-A", etapa: "seed", mrr: 1800 },
  { nombre: "CobreData", cohorte: "2026-B", etapa: "serie-a", mrr: 9500 },
  { nombre: "KelpTech", cohorte: "2026-A", etapa: "pre-seed", mrr: 0 },
  { nombre: "Atacama AI", cohorte: "2026-B", etapa: "seed", mrr: 1000 },
];

// Paso 2 — MRR mensual (número) → MRR anual (número). Ej: mrrAnual(350) → 4200
export function mrrAnual(mrrMensual) {
  // tu código aquí
}

// Paso 3 — arma (y RETORNA) una línea del reporte. Ej:
// lineaReporte({ nombre: "AguaSur", cohorte: "2026-B", etapa: "seed", mrr: 350 })
//   → "AguaSur (seed): MRR anual 4200"
export function lineaReporte(startup) {
  // tu código aquí
}

// Paso 4 — cuántas startups de `cohorte` tienen mrr >= mrrMinimo. Ej:
// contarSobreMinimo(startups, "2026-B", 1000) → 3
export function contarSobreMinimo(listaStartups, cohorte, mrrMinimo) {
  // tu código aquí
}
