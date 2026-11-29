# Temario JS diario — Deivi

Orden de avance. Cada módulo dura ~3–7 días según cómo vayan los ejercicios.
El alumno ya programa en Python/SQL y ha usado Next.js con ayuda de IA: comparar siempre con Python.

## Módulo 1 — Fundamentos
1. Cómo se ejecuta JS (navegador vs Node), `console.log`, `node archivo.js`
2. `let`, `const`, `var` (y por qué no usar `var`)
3. Tipos primitivos, `typeof`, `null` vs `undefined`
4. `==` vs `===`, coerción, truthy/falsy
5. Strings y template literals
6. Condicionales, `switch`, operador ternario, `??` y `?.`
7. Bucles: `for`, `for...of`, `for...in`, `while`

## Módulo 2 — Funciones
1. Declaración vs expresión vs arrow function
2. Parámetros por defecto, rest `...args`
3. Scope y hoisting
4. Closures
5. `this` y cómo cambia (y por qué las arrow no tienen `this` propio)

## Módulo 3 — Arrays y objetos
1. Arrays: `push/pop/shift/slice/splice`
2. `map`, `filter`, `reduce`, `find`, `some`, `every`, `sort` (comparar con list comprehensions)
3. Objetos, acceso por punto/corchete, `Object.keys/values/entries`
4. Destructuring y spread
5. Referencia vs copia (shallow/deep copy)
6. JSON: `JSON.parse` / `JSON.stringify`

## Módulo 4 — Asincronía (el salto grande)
1. El event loop (call stack, task queue, microtasks) — con diagrama
2. Callbacks y su problema
3. Promises: `then/catch/finally`
4. `async/await` y `try/catch`
5. `Promise.all`, `Promise.allSettled`, `Promise.race`
6. `fetch` a una API real

## Módulo 5 — Módulos y Node
1. ES Modules (`import/export`) vs CommonJS (`require`)
2. npm, `package.json`, dependencias
3. `fs`, `path`, leer/escribir archivos
4. Un mini servidor HTTP / Express

## Módulo 6 — Clases y POO
1. Prototipos (qué hay debajo)
2. `class`, `constructor`, herencia, `super`
3. Getters/setters, campos privados `#`

## Módulo 7 — Manejo de errores y calidad
1. `throw`, `Error` personalizados
2. Debugging con DevTools / Node inspector
3. Testing básico (node:test o Vitest)

## Módulo 8 — DOM y navegador
1. Seleccionar y modificar elementos
2. Eventos y delegación
3. Formularios
4. localStorage

## Módulo 9 — TypeScript
1. Tipos básicos, interfaces, types
2. Genéricos
3. Tipar funciones async y respuestas de API

## Módulo 10 — Integración
1. Leer y entender código real de Next.js línea por línea
2. Mini proyecto: consumir una API y mostrar datos
3. Preguntas típicas de entrevista JS
