import { test } from "node:test";
import assert from "node:assert";
import { cierreAnio } from "./ej3.js";

test("devuelve un string (no lo imprime)", () => {
  assert.strictEqual(typeof cierreAnio("AguaSur", 1500, 1000), "string");
});

test("arma la línea con nombre, mrr y meta", () => {
  assert.strictEqual(cierreAnio("AguaSur", 1500, 1000), "AguaSur cerró 2026 con $1500 (meta: $1000)");
});

test("funciona con otra startup", () => {
  assert.strictEqual(cierreAnio("KelpTech", 600, 800), "KelpTech cerró 2026 con $600 (meta: $800)");
});
