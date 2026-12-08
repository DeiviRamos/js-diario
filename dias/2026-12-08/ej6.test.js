import { test } from "node:test";
import assert from "node:assert/strict";
import { etiqueta } from "./ej6.js";

test("arma la etiqueta con etapa y nombre", () => {
  assert.equal(etiqueta("SolarNorte", "seed"), "[seed] SolarNorte");
});

test("no está hardcodeado", () => {
  assert.equal(etiqueta("AguaSur", "pre-seed"), "[pre-seed] AguaSur");
});

test("retorna un string (no undefined)", () => {
  assert.equal(typeof etiqueta("KelpTech", "serie A"), "string");
});
