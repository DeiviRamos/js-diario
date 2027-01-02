import { test } from "node:test";
import assert from "node:assert";
import { mrrTotal } from "./mrr.js";

test("suma la cohorte de verano", () => {
  const startups = [
    { nombre: "AguaSur", mrr: 1500 },
    { nombre: "KelpTech", mrr: 600 },
    { nombre: "Minerva Lab", mrr: 4200 },
  ];
  assert.strictEqual(mrrTotal(startups), 6300);
});

test("una sola startup", () => {
  assert.strictEqual(mrrTotal([{ nombre: "AguaSur", mrr: 1500 }]), 1500);
});

test("cohorte vacía → 0", () => {
  assert.strictEqual(mrrTotal([]), 0);
});

test("startups sin ingresos → 0", () => {
  assert.strictEqual(mrrTotal([{ nombre: "X", mrr: 0 }, { nombre: "Y", mrr: 0 }]), 0);
});
