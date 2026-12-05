import { test } from "node:test";
import assert from "node:assert/strict";
import { startups, mrrAnual, lineaReporte, contarSobreMinimo } from "./cohorte.js";

test("mrrAnual: 350 → 4200", () => {
  assert.equal(mrrAnual(350), 4200);
});

test("mrrAnual: 0 → 0", () => {
  assert.equal(mrrAnual(0), 0);
});

test("lineaReporte arma el texto exacto", () => {
  const aguaSur = { nombre: "AguaSur", cohorte: "2026-B", etapa: "seed", mrr: 350 };
  assert.equal(lineaReporte(aguaSur), "AguaSur (seed): MRR anual 4200");
});

test("lineaReporte retorna (no imprime): el resultado es un string", () => {
  assert.equal(typeof lineaReporte(startups[1]), "string");
});

test("contarSobreMinimo: 2026-B con mínimo 1000 → 3 (el >= incluye a Atacama AI)", () => {
  assert.equal(contarSobreMinimo(startups, "2026-B", 1000), 3);
});

test("contarSobreMinimo: 2026-A con mínimo 0 → 2 (KelpTech tiene mrr 0 y cuenta)", () => {
  assert.equal(contarSobreMinimo(startups, "2026-A", 0), 2);
});

test("contarSobreMinimo: cohorte que no existe → 0", () => {
  assert.equal(contarSobreMinimo(startups, "2025-Z", 0), 0);
});
