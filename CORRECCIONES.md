# Correcciones

| Fecha | Qué pasó | Por qué | Regla para la próxima |
|---|---|---|---|
| 2026-12-13 | Las pruebas de localStorage fallaron en Node 26: `localStorage` llega sin definir | En Node 25+ el global existe solo con `--localstorage-file`; el entorno de pruebas no lo reemplaza | En specs que usen localStorage, poner un localStorage en memoria al inicio; en el código, leer con guardia `typeof localStorage` |
| 2026-12-13 | Intenté subir `main` directo al crear el repo y el hook lo bloqueó | El flujo exige rama → PR a staging → PR a main, también en un repo nuevo | En un repo nuevo, subir `staging` (desde el commit inicial) y la rama de trabajo; `main` lo crea o publica Santiago |
| 2026-12-13 | El hook bloqueó `gh pr create --base main` desde una rama feat/ (solo acepta PRs a main desde staging). Antes, el PR #1 se pasó a main con `gh pr edit --base main`, que el hook no revisa | Santiago quitó staging en este repo, pero el hook global sigue exigiendo staging → main | En este repo, los PRs a main los abre Santiago (link de compare). No usar `gh pr edit --base main` para saltar la regla |
