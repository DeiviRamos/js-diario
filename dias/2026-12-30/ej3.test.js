import { test } from "node:test";
import assert from "node:assert";
import { lineaAnual } from "./ej3.js";

test("devuelve un string (no lo imprime)", () => {
  assert.strictEqual(typeof lineaAnual("AguaSur", 1500), "string");
});

test("multiplica el MRR mensual por 12", () => {
  assert.strictEqual(lineaAnual("AguaSur", 1500), "AguaSur: $18000 al año");
});

test("funciona con otra startup", () => {
  assert.strictEqual(lineaAnual("KelpTech", 900), "KelpTech: $10800 al año");
});
