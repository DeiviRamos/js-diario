import { test } from "node:test";
import assert from "node:assert/strict";
import { lineaReporte } from "./ej4.js";

test("formatea una startup con MRR", () => {
  assert.equal(lineaReporte("Minerva", 4200), "Minerva: 4200 CLP");
});

test("funciona con MRR 0", () => {
  assert.equal(lineaReporte("AguaSur", 0), "AguaSur: 0 CLP");
});

test("retorna un string (no lo imprime)", () => {
  assert.equal(typeof lineaReporte("SolNorte", 3100), "string");
});
