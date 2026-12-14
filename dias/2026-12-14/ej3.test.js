import { test } from "node:test";
import assert from "node:assert";
import { lineaReporte } from "./ej3.js";

test("arma la línea con nombre y mrr", () => {
  assert.strictEqual(lineaReporte("AguaSur", 350), "AguaSur: 350 USD");
});

test("funciona con mrr 0", () => {
  assert.strictEqual(lineaReporte("KelpTech", 0), "KelpTech: 0 USD");
});

test("retorna un string (no undefined)", () => {
  assert.strictEqual(typeof lineaReporte("CobreData", 9500), "string");
});
