import { test } from "node:test";
import assert from "node:assert/strict";
import { detectarRuntime } from "./ej3.js";

test("con window → navegador", () => {
  assert.equal(detectarRuntime({ window: {}, document: {} }), "navegador");
});

test("con process → node", () => {
  assert.equal(detectarRuntime({ process: { version: "v22" } }), "node");
});

test("sin nada → desconocido", () => {
  assert.equal(detectarRuntime({}), "desconocido");
});

test("el globalThis real de Node → node", () => {
  assert.equal(detectarRuntime(globalThis), "node");
});
