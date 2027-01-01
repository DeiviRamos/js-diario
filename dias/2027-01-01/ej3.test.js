import { test } from "node:test";
import assert from "node:assert";
import { donde } from "./ej3.js";

test("objeto con window → navegador", () => {
  assert.strictEqual(donde({ window: {} }), "navegador");
});

test("objeto con process → node", () => {
  assert.strictEqual(donde({ process: {} }), "node");
});

test("objeto vacío → desconocido", () => {
  assert.strictEqual(donde({}), "desconocido");
});

test("el globalThis real de Node → node", () => {
  assert.strictEqual(donde(globalThis), "node");
});
