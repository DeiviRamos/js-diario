import { test } from "node:test";
import assert from "node:assert";
import { totalMrr } from "./ej3.js";

test("suma el mrr de todas las startups", () => {
  const startups = [
    { nombre: "Minerva Lab", mrr: 4200 },
    { nombre: "AguaSur", mrr: 350 },
    { nombre: "KelpTech", mrr: 0 },
  ];
  assert.strictEqual(totalMrr(startups), 4550);
});

test("lista vacía → 0 (no undefined)", () => {
  assert.strictEqual(totalMrr([]), 0);
});

test("una sola startup", () => {
  assert.strictEqual(totalMrr([{ nombre: "CobreData", mrr: 9500 }]), 9500);
});
