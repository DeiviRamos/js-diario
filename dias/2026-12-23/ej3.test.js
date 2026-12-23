import { test } from "node:test";
import assert from "node:assert";
import { sumarMrr } from "./ej3.js";

test("1500 + 900 = 2400", () => {
  assert.strictEqual(sumarMrr(1500, 900), 2400);
});

test("0 + 320 = 320", () => {
  assert.strictEqual(sumarMrr(0, 320), 320);
});

test("devuelve un número, no un string", () => {
  assert.strictEqual(typeof sumarMrr(1, 2), "number");
});
