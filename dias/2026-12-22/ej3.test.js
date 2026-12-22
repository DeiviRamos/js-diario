import { test } from "node:test";
import assert from "node:assert";
import { lineaMrr } from "./ej3.js";

test("AguaSur con 1500", () => {
  assert.strictEqual(lineaMrr("AguaSur", 1500), "AguaSur: 1500 USD");
});

test("KelpTech con 0", () => {
  assert.strictEqual(lineaMrr("KelpTech", 0), "KelpTech: 0 USD");
});

test("devuelve, no imprime", () => {
  assert.strictEqual(typeof lineaMrr("Solaris", 320), "string");
});
