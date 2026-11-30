# Registro de errores

Repaso espaciado: cada error vuelve a los **1, 3, 7 y 14 días**.
- Nivel 0 → próximo repaso en 1 día · Nivel 1 → 3 días · Nivel 2 → 7 días · Nivel 3 → 14 días
- Si en el repaso lo resuelve bien: sube un nivel. Si falla: vuelve a nivel 0 y suma 1 a "Veces".
- Si acierta en nivel 3 → estado "superado".

| ID | Fecha | Tema | Qué hice | Por qué está mal | Concepto | Veces | Nivel | Próximo repaso | Estado |
|---|---|---|---|---|---|---|---|---|---|
| E001 | 2026-11-29 | 1.3 [JS] undefined / typeof | No supe qué hacía `startups[1].inversionista` ni `typeof` | Acceder a una propiedad que no existe da `undefined` (no error como `KeyError`); `typeof` devuelve el tipo como string | Propiedad inexistente → `undefined`; `typeof` | 1 | 0 | 2026-11-30 | abierto |
| E002 | 2026-11-29 | 1.2 [JS] const vs let | No dije qué pasa al reasignar un `const` | Reasignar un `const` lanza `TypeError: Assignment to constant variable.`; `const` impide reasignar, no mutar el contenido | Reasignar `const` → TypeError | 1 | 0 | 2026-11-30 | abierto |
| E003 | 2026-11-29 | [CLEAN] Calidad | "Veo bien el código": no detecté mejoras | El ciclo mezcla cálculo e impresión, nombre de una letra `s`, log de debug olvidado | Separar calcular de mostrar; nombres descriptivos | 1 | 0 | 2026-11-30 | abierto |
