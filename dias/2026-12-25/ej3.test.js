import { test } from "node:test";
import assert from "node:assert";
import { dondeEstoy } from "./ej3.js";

test("en Node devuelve 'node'", () => {
  assert.strictEqual(dondeEstoy(), "node");
});

test("si simulamos un window, devuelve 'navegador'", () => {
  globalThis.window = {};
  try {
    assert.strictEqual(dondeEstoy(), "navegador");
  } finally {
    delete globalThis.window;
  }
});

test("devuelve un string", () => {
  assert.strictEqual(typeof dondeEstoy(), "string");
});
