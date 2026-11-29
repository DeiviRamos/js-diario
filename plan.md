# Plan — JavaScript + Software Engineering

Objetivo: no solo dominar JS, sino formar criterio de developer (estructuras de datos, algoritmos, clean code, diseño, git, testing, web).
Duración estimada: ~24–26 semanas (lun–vie lección; sáb mini proyecto; dom leer código).

Cada subtema tiene etiqueta de rama: **[JS]** lenguaje · **[DSA]** estructuras/algoritmos · **[CLEAN]** clean code/diseño · **[GIT]** · **[TEST]** · **[WEB]** · **[DEBUG]**

Regla transversal: desde el día 1, toda corrección incluye un comentario de calidad (nombres, legibilidad, complejidad Big O cuando aplique).

---

## FASE 1 — Bases (semanas 1–5)

### Módulo 1 — Fundamentos del lenguaje
1. [JS] Cómo se ejecuta JS (navegador vs Node), `console.log`, `node archivo.js`
2. [JS] `let`, `const`, `var` (y por qué no usar `var`)
3. [JS] Tipos primitivos, `typeof`, `null` vs `undefined`
4. [JS] `==` vs `===`, coerción, truthy/falsy
5. [JS] Strings y template literals
6. [CLEAN] Nombrar bien: variables, constantes, booleanos (`isActive`, `hasItems`)
7. [GIT] Qué es un commit, `git add`, `git commit`, `git log`, mensajes de commit buenos

### Módulo 2 — Control de flujo y complejidad
1. [JS] Condicionales, `switch`, ternario, `??` y `?.`
2. [JS] Bucles: `for`, `for...of`, `for...in`, `while`, `break/continue`
3. [DSA] Big O I: contar operaciones, O(1), O(n), O(n²)
4. [DSA] Big O II: O(log n), O(n log n), espacio vs tiempo
5. [CLEAN] Early return y evitar anidamiento profundo

### Módulo 3 — Funciones
1. [JS] Declaración vs expresión vs arrow function
2. [JS] Parámetros por defecto, rest `...args`
3. [JS] Scope y hoisting
4. [JS] Closures
5. [JS] `this` y cómo cambia
6. [CLEAN] Funciones pequeñas, una sola responsabilidad, funciones puras vs efectos secundarios
7. [DSA] Recursión: caso base, call stack, recursión vs iteración

### Módulo 4 — Arrays y objetos
1. [JS] Arrays: `push/pop/shift/unshift/slice/splice` y su costo Big O
2. [JS] `map`, `filter`, `reduce`, `find`, `some`, `every`, `sort`
3. [JS] Objetos, `Object.keys/values/entries`, destructuring y spread
4. [JS] Referencia vs copia (shallow/deep copy), inmutabilidad
5. [JS] JSON: `parse` / `stringify`
6. [DSA] Búsqueda lineal vs búsqueda binaria
7. [DSA] Técnica de dos punteros y ventana deslizante
8. [GIT] Branches: crear, cambiar, merge (desde aquí, mini proyectos del sábado en branch)

---

## FASE 2 — Estructuras de datos y calidad (semanas 6–10)

### Módulo 5 — Hash maps y conjuntos
1. [JS] `Map` y `Set` vs objetos
2. [DSA] Cómo funciona una tabla hash por dentro (implementar una simple)
3. [DSA] Patrones: conteo de frecuencias, two-sum, detectar duplicados
4. [CLEAN] DRY: no repetir código, extraer funciones

### Módulo 6 — Pilas y colas
1. [DSA] Pila (stack): implementación y usos (deshacer, paréntesis balanceados)
2. [DSA] Cola (queue): implementación y usos
3. [DSA] Problemas clásicos con pilas y colas
4. [GIT] Pull requests y code review (mini proyectos con PR desde aquí)

### Módulo 7 — Errores, debugging y testing
1. [JS] `throw`, `try/catch/finally`, errores personalizados
2. [DEBUG] Método de debugging: reproducir, aislar, hipótesis, verificar
3. [DEBUG] DevTools / Node inspector, breakpoints
4. [TEST] Tests con `node:test`: qué testear y qué no
5. [TEST] TDD: rojo → verde → refactor
6. [CLEAN] Manejo de errores limpio: fallar rápido, mensajes útiles

---

## FASE 3 — Asincronía y web (semanas 11–15)

### Módulo 8 — Asincronía
1. [JS] El event loop (call stack, task queue, microtasks)
2. [JS] Callbacks y su problema
3. [JS] Promises: `then/catch/finally`
4. [JS] `async/await` y manejo de errores
5. [JS] `Promise.all`, `allSettled`, `race`: concurrencia vs secuencial
6. [TEST] Testear código asíncrono

### Módulo 9 — HTTP y APIs
1. [WEB] Cómo funciona HTTP: request/response, métodos, status codes, headers
2. [WEB] `fetch` a una API real, manejo de errores de red
3. [WEB] Diseño de APIs REST: recursos, rutas, verbos
4. [WEB] Autenticación: sesiones vs tokens (JWT), qué es CORS
5. [WEB] Seguridad básica: no exponer secretos, validar input, inyección, XSS

### Módulo 10 — Node y módulos
1. [JS] ES Modules vs CommonJS
2. [JS] npm, `package.json`, dependencias y versionado semántico
3. [JS] `fs`, `path`, leer/escribir archivos, variables de entorno
4. [WEB] Mini API con Express: rutas, middleware, validación
5. [GIT] Resolver conflictos de merge

---

## FASE 4 — Diseño (semanas 16–21)

### Módulo 11 — POO en JS
1. [JS] Prototipos: qué hay debajo
2. [JS] `class`, constructor, herencia, `super`
3. [JS] Getters/setters, campos privados `#`
4. [DSA] Lista enlazada con clases
5. [CLEAN] Composición vs herencia

### Módulo 12 — Principios y patrones de diseño
1. [CLEAN] SOLID I: responsabilidad única y abierto/cerrado
2. [CLEAN] SOLID II: Liskov, segregación de interfaces, inversión de dependencias
3. [CLEAN] Patrones: factory, strategy, observer
4. [CLEAN] Refactoring: code smells y cómo arreglarlos
5. [CLEAN] Arquitectura en capas: separar rutas, lógica de negocio y acceso a datos

### Módulo 13 — Árboles y grafos
1. [DSA] Árboles: conceptos, recorrer en profundidad y anchura
2. [DSA] Árbol binario de búsqueda (BST)
3. [DSA] Grafos: representación, BFS y DFS
4. [DSA] Problemas clásicos (camino más corto simple, islas)

### Módulo 14 — Ordenamiento y búsqueda
1. [DSA] Bubble/insertion sort y por qué son O(n²)
2. [DSA] Merge sort y quick sort: divide y vencerás
3. [DSA] Cómo ordena `Array.prototype.sort` y comparadores
4. [GIT] Rebase vs merge, historial limpio

---

## FASE 5 — Profesional (semanas 22–26)

### Módulo 15 — TypeScript
1. [JS] Tipos básicos, `type` vs `interface`
2. [JS] Unions, narrowing, tipos literales
3. [JS] Genéricos
4. [JS] Tipar funciones async y respuestas de API

### Módulo 16 — DOM y navegador
1. [WEB] Seleccionar y modificar elementos
2. [WEB] Eventos y delegación
3. [WEB] Formularios y localStorage
4. [WEB] Cómo se relaciona esto con React/Next.js

### Módulo 17 — Proyecto integrador
1. Diseño: requisitos, modelo de datos, endpoints (doc antes de codear)
2. Backend: API en TS con capas, validación y tests
3. Frontend simple que consuma la API
4. Flujo profesional: issues, branches, PRs, code review, README
5. Entrevista final: preguntas técnicas de JS + DSA + diseño
