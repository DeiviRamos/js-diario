// reporte.js — Mini proyecto 2026-12-05
// Aquí va la parte de TERMINAL: leer argumentos, validar e imprimir.
// Uso: node dias/2026-12-05/reporte.js 2026-B 1000
import { startups, lineaReporte, contarSobreMinimo } from "./cohorte.js";

// Paso 1 — lee la cohorte y el MRR mínimo desde process.argv.
// Si falta alguno: mensaje con console.error y exit code 1.
// Ojo: lo que viene de argv es TEXTO.


// Paso 4 — recorre `startups` e imprime lineaReporte(...) de cada una
// que sea de la cohorte pedida y tenga mrr >= mínimo.
// Al final imprime: "Total: N startups de 2026-B con MRR >= 1000"
// Si N es 0: avísalo con console.error y termina con exit code 2.

