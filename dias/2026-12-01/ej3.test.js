import { test } from "node:test";
import assert from "node:assert/strict";
import { mrrAnual } from "./ej3.js";

test("convierte el texto a número y multiplica por 12", () => {
  assert.equal(mrrAnual("350"), 4200);
});

test("funciona con 0", () => {
  assert.equal(mrrAnual("0"), 0);
});

test("retorna un número, no un string", () => {
  assert.equal(typeof mrrAnual("1000"), "number");
});

test("no concatena: '100' → 1200 (no '10012' ni otra cosa)", () => {
  assert.equal(mrrAnual("100"), 1200);
});
