# angular-taller

Tipo: código. Trabajo de la materia de Angular (no es de Monacua, Tueste ni REVVO).

## Cómo trabajar aquí
- Leer `CORRECCIONES.md` y `ACIERTOS.md` antes de empezar; anotar cada corrección/fallo y cada acierto en el momento.
- Proyecto del SENA, no se despliega: **sin `staging`**, todo va a `main` (lo dijo Santiago el 2026-12-13). Ramas `feat/`/`fix/` con PR directo a `main`; el merge lo hace Santiago. El hook global bloquea `git push` a `main`: ese push lo corre Santiago.

## Comandos
- Desarrollo: `npx ng serve` → http://localhost:4200 (en `.claude/launch.json` como "taller")
- Pruebas: `npx ng test --watch=false`
- Build: `npx ng build`

## Contexto que no se ve en el código
- Fuente: guías PDF del curso (Forjadores de Interfaces, Piezas Conectadas, taller de data binding, caps. 1–3, Diseño Web 1) y repos de ejemplo del profe.
- Entrega: el link del repo de GitHub se envía por correo al profe (dirección en `CLAUDE.local.md`, que no se sube; lo dijo Santiago el 2026-12-13). No hay en Gmail un correo del profe con enunciado. Enviar el correo solo con el OK de Santiago sobre el texto final.
- Trabajo en pareja: Santiago (GitHub `tovarsantiagopalacio-debug`, dueño del repo) y su compañero (GitHub `Ferrer007`). El compañero entra como colaborador del repo y conviene que tenga commits propios. El correo de entrega va con copia a él. (Lo dijo Santiago el 2026-12-13.)
- Fases: 0 base · 1 Arena U · 2 Pídelo U (servicios) · 3 tienda + labs · 4 guard + README · 5 subir a GitHub y correo. Ramas: feat/base-arena-u → feat/pidelo-u → feat/tienda-y-labs → feat/guard-y-readme (encadenadas, cada una con su PR a main).
- `@Service()` sí existe en Angular 22.3 (verificado en `node_modules/@angular/core/types/core.d.ts`).
