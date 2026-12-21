import { test } from "node:test";
import assert from "node:assert";
import { crecimiento } from "./ej3.js";

test("AguaSur creció 300", () => {
  assert.strictEqual(crecimiento(1500, 1200), 300);
});

test("KelpTech no cambió", () => {
  assert.strictEqual(crecimiento(900, 900), 0);
});

test("si bajó, devuelve negativo", () => {
  assert.strictEqual(crecimiento(800, 1000), -200);
});
