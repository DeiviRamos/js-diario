import { test } from "node:test";
import assert from "node:assert";
import { contarActivas } from "./ej2.js";

test("cuenta solo las activas", () => {
  const startups = [
    { nombre: "Minerva Lab", mrr: 4200, activa: true },
    { nombre: "AguaSur", mrr: 350, activa: true },
    { nombre: "KelpTech", mrr: 0, activa: false },
  ];
  assert.strictEqual(contarActivas(startups), 2);
});

test("ninguna activa → 0", () => {
  assert.strictEqual(contarActivas([{ nombre: "X", mrr: 0, activa: false }]), 0);
});
