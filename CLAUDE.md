# angular-taller

Tipo: código. Trabajo de la materia de Angular (no es de Monacua, Tueste ni REVVO).

## Cómo trabajar aquí
- Leer `CORRECCIONES.md` y `ACIERTOS.md` antes de empezar; anotar cada corrección/fallo y cada acierto en el momento.
- Ramas `feat/`/`fix/`; `main` solo por PR (el merge lo hace Santiago).

## Comandos
- Desarrollo: `npx ng serve` → http://localhost:4200 (en `.claude/launch.json` como "taller")
- Pruebas: `npx ng test --watch=false`
- Build: `npx ng build`

## Contexto que no se ve en el código
- Fuente: guías PDF del curso (Forjadores de Interfaces, Piezas Conectadas, taller de data binding, caps. 1–3, Diseño Web 1) y repos de ejemplo del profe.
- Ninguna guía dice cómo se entrega; falta el correo del profe con el enunciado.
- Fases: 0 base · 1 Arena U · 2 Pídelo U (servicios) · 3 tienda + labs · 4 guard + README · 5 subir a GitHub y correo.
- `@Service()` sí existe en Angular 22.3 (verificado en `node_modules/@angular/core/types/core.d.ts`).
