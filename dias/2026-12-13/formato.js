// lib/formato.js — lo importan una página de Next.js (navegador) y un script de Node
const enServidor = typeof window === "undefined";

export function formatearMRR(mrr) {
  return "$" + mrr + " USD";
}

export function moneda() {
  if (enServidor) {
    return process.env.MONEDA || "USD";              // ⏩ 1.4 || y falsy
  }
  return window.localStorage.getItem("moneda") || "USD";
}

export function resumenStartup(s) {
  const linea = s.nombre + " · " + s.etapa + " · " + formatearMRR(s.mrr);
  console.log("debug", s.nombre, s.mrr);
  return linea;
}
