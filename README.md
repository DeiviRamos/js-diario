# js-diario

Cuaderno de aprendizaje diario: JavaScript + Software Engineering (17 módulos, ~6 meses).

- `plan.md` — temario
- `progreso.md` — tema actual y lo dominado
- `errores.md` — mis errores con repaso espaciado (1, 3, 7, 14 días)
- `estado.json` — datos del panel (lo actualiza la rutina)
- `index.html` — panel visual de progreso (GitHub Pages)
- `dias/AAAA-MM-DD.md` — lección, ejercicios, respuestas y corrección

## Semana tipo
| Día | Qué toca |
|---|---|
| Lun–Jue | Lección nueva + ejercicios + 🔁 repasos |
| Viernes | Lección + 🎯 ejercicio modo entrevista |
| Sábado | 🛠️ Mini proyecto que integra la semana |
| Domingo | 📖 Leer código real línea por línea |

## Tests ejecutables (opcional)
Los ejercicios de "escribe una función" traen un test en `dias/AAAA-MM-DD/ejN.test.js`
y un archivo `ejN.js` donde va tu solución.

En **Codespaces** (botón verde *Code* → *Codespaces* → *Create codespace on main*):

```bash
npm test                         # corre todos los tests del repo
node --test dias/2026-12-01/*.test.js   # solo los de un día (Node 22 no acepta carpetas)
```
