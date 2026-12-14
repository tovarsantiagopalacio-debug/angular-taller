# Taller Angular 22

Esta app de Angular reúne los ejercicios de las guías del curso. Cada sección del menú es una ruta y corresponde a una guía.

**Autores:** Santiago Palacio Tovar y Juan David Ferrer
**Repositorio:** https://github.com/tovarsantiagopalacio-debug/angular-taller

## Cómo correrlo

Se necesita Node.js 22.22.3 o más nuevo (o 24.15+) y npm.

```bash
npm install
npx ng serve
```

Después se abre http://localhost:4200.

| Comando | Qué hace |
|---|---|
| `npx ng serve` | Servidor de desarrollo con recarga automática |
| `npx ng test --watch=false` | Corre las pruebas (Vitest + TestBed) |
| `npx ng build` | Compila la app para producción en `dist/` |

## Qué hay en la app

| Sección | Ruta | Guía que cubre |
|---|---|---|
| Arena U | `/arena-u` | *Forjadores de Interfaces*: componentes, data binding, `@if`/`@for`/`@switch`, `signal`, `computed`, `effect` |
| Pídelo U | `/pidelo-u` | *Piezas Conectadas*: servicios con `@Service()`, `inject()`, servicios compartidos, `input()` y `output()` |
| Mini tienda | `/tienda` | *Taller de componentes y data binding*: estado en el padre, `input.required()`, `output()`, `model()` |
| Laboratorios | `/labs` | Capítulos 1, 2 y 3: tarjeta de perfil, galería de libros y dashboard espacial |
| Árbitro (protegida) | `/arbitro` | Rutas protegidas con guards (`canActivate`, `canDeactivate`) |

Cada página tiene un recuadro **«Qué demuestra»** que explica en pocas líneas el concepto que se ve en pantalla. Sirve de apoyo para la defensa oral.

## Mapa de requisitos → archivos

### Base: rutas y navegación
- Las rutas están en `src/app/app.routes.ts`. Las secciones se cargan perezosas: Arena U, Pídelo U y Laboratorios con `loadChildren` y rutas hijas, la tienda con `loadComponent`. Cada ruta tiene `title`, hay un `redirectTo` y un comodín `**` que lleva a la página 404.
- El menú está en `src/app/app.html` y usa `routerLink` y `routerLinkActive`. La lista de secciones sale de `src/app/secciones.ts`.

### Arena U (Forjadores de Interfaces) — `src/app/arena-u/`
| Nivel | Concepto | Archivos |
|---|---|---|
| 01 | Componentes, interpolación, property y event binding | `team-card/` |
| 02 | `[(ngModel)]` y buscador | `player-card/`, `niveles/nivel-2.ts` |
| 03 | `@if`, `@for` con `track` y `@empty`, `@switch` | `team-list/`, `team-detail/` |
| 04 | `signal`, `set`, `update`, `asReadonly`, `effect` con `onCleanup` | `scoreboard/`, `match-clock/` |
| 05 | `computed` | `standings/`, `team-stats/` |
| 06 | `effect` con `localStorage` y `document.title` | `favorites/` |
| Reto final | Marcador de partido con `computed`, historial y validaciones | `match-card/` |

### Pídelo U (Piezas Conectadas) — `src/app/pidelo-u/`
| Nivel | Concepto | Archivos |
|---|---|---|
| 01 | Servicio con `@Service()` e `inject()` | `servicios/catalogo.ts`, `menu/`, `servicios/avisos.ts`, `tablero/` |
| 02 | Estado privado, `asReadonly`, `computed` y métodos | `servicios/carrito.ts`, `servicios/favoritos.ts`, `panel-favoritos/` |
| 03 | Componentes vecinos que comparten un servicio; prueba con `TestBed.inject` | `servicios/turno.ts`, `pantalla/`, `caja/`, `servicios/turno.spec.ts` |
| 04 | `input.required()` e `input()` opcional | `horario-card/`, `horarios/`, `producto-card/` |
| 05 | `output()` y `emit()`; el padre escucha | `item-pedido/`, `resumen/` |
| Reto final | Las cinco piezas juntas. El encabezado y el menú comparten el `Carrito` | `menu-tarjetas/`, `encabezado/`, `pidelo-u.spec.ts` |

### Mini tienda (entrega del taller de data binding) — `src/app/tienda/`
El taller pide «un mini catálogo funcional con al menos dos componentes hijos, inputs tipados, un output y un control con model». Así quedó:

```
Tienda                      dueño del estado: products, cart, total
├── ProductCard             [product]  (buy)
│   └── QuantityPicker      [(quantity)]  ← model(1)
└── CartSummary             [items] [total]  (remove)
```

- **¿Quién es dueño de `products`?** La `Tienda` (`tienda.ts`). Los hijos nunca lo cambian.
- **¿Por qué `[product]` es input?** Porque el dato baja del padre a la tarjeta: `input.required<Product>()`.
- **¿Por qué `(buy)` es output?** Porque la acción sube de la tarjeta al padre con `{ product, quantity }`. El padre descuenta el stock, suma al carrito y escribe la confirmación en la consola.
- **¿Qué sincroniza `[(quantity)]`?** La cantidad de la tarjeta con la del `QuantityPicker`. `model(1)` crea un input que el hijo sí puede escribir, más el output `quantityChange`.

### Laboratorios — `src/app/labs/`
| Capítulo | Laboratorio | Archivos |
|---|---|---|
| 1 | Tarjeta de perfil: el mismo componente tres veces, cada una con su contador `signal` y estilos encapsulados | `perfil/` |
| 2 | Galería de libros: `EncabezadoApp`, `GaleriaLibros`, `TarjetaLibro` (×3) y `PiePagina`; `computed` `esPopular` y `[class.agotado]` | `galeria/` |
| 3 | Dashboard espacial: `[(ngModel)]` sobre un signal, un hijo con `model('')`, `[disabled]`, `(click)` y `[class.alerta-roja]` | `dashboard/` |

### Rutas protegidas (guards) — `src/app/arbitro/`
- `guards.ts` tiene dos guards:
  - **`arbitroGuard`** (`CanActivateFn`): si la `Sesion` no es de árbitro, devuelve un `UrlTree` hacia `/ingreso?volver=/arbitro`.
  - **`cambiosSinGuardarGuard`** (`CanDeactivateFn`): pide confirmación antes de salir del panel si quedó un resultado sin guardar.
- `sesion.ts` es el servicio con el rol. Es una sesión de práctica: vive en memoria, no pide contraseña y no usa servidor.
- `ingreso.ts` es la página a la que redirige el guard. Al entrar como árbitro, la app te devuelve a la ruta que pedías.
- `panel-arbitro.ts` es la ruta protegida: un formulario para registrar resultados.
- Las pruebas están en `guards.spec.ts` y usan el router real con `RouterTestingHarness`.

## Pruebas

```bash
npx ng test --watch=false
```

Son 22 pruebas en 7 archivos:
- los servicios de Pídelo U (`Turno`, `Carrito`, `Favoritos`);
- la comunicación padre-hijo (`output`, `model`);
- la tienda: stock, carrito y producto agotado;
- los laboratorios;
- Arena U;
- los guards.

## Decisiones

- **Angular 22 standalone**, con los nombres del estilo 2025: `product-card.ts` y la clase `ProductCard`, sin el sufijo `Component`.
- **Signals** para el estado, y `@Service()` + `inject()` para los servicios, como piden las guías. No se usan `@Injectable`, `@Input()` ni constructores con parámetros.
- **Diseño** según *Diseño Web 1*:
  - contraste de al menos 4,5:1;
  - texto de 16 px mínimo;
  - espaciado en múltiplos de 8;
  - botones de 44 px o más;
  - los estados se dicen con texto, no solo con color;
  - contadores con `aria-live`;
  - se puede usar todo con el teclado.
- **Datos ficticios**: los equipos, productos, precios y personas son de ejemplo.

## Sustentación y distribución del trabajo

- Santiago Palacio Tovar: Arena U y Pídelo U (componentes, signals y servicios).
- Juan David Ferrer Castillo: mini tienda, laboratorios y rutas protegidas (input, output, model y guards).
