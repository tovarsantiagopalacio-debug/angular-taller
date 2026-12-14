// ==========================================================
// Mapa del trabajo: cada sección de la app y la guía que cubre.
// Lo usan el menú (App) y la portada (Inicio).
// ==========================================================
export interface Seccion {
  ruta: string;
  nombre: string;
  guia: string;
  temas: string;
  lista: boolean;
}

export const SECCIONES: Seccion[] = [
  {
    ruta: '/arena-u',
    nombre: 'Arena U',
    guia: 'Forjadores de Interfaces (Angular 22)',
    temas: 'Componentes, data binding, @if/@for/@switch, signal, computed, effect',
    lista: true,
  },
  {
    ruta: '/pidelo-u',
    nombre: 'Pídelo U',
    guia: 'Piezas Conectadas: servicios (Angular 22)',
    temas: '@Service(), inject(), estado privado con signals, servicios compartidos, input() y output()',
    lista: true,
  },
  {
    ruta: '/tienda',
    nombre: 'Mini tienda',
    guia: 'Taller: componentes y data binding (Angular 22)',
    temas: 'Estado en el padre, input.required(), output() (buy/remove), model() con [(quantity)]',
    lista: true,
  },
  {
    ruta: '/labs',
    nombre: 'Laboratorios',
    guia: 'Capítulos 1, 2 y 3 (introducción, componentes, data binding)',
    temas: 'Tarjeta de perfil, galería de libros y dashboard espacial con [(ngModel)]',
    lista: true,
  },
  {
    ruta: '/arbitro',
    nombre: 'Árbitro (protegida)',
    guia: 'Rutas protegidas con guards (canActivate y canDeactivate)',
    temas: 'CanActivateFn con redirección a /ingreso, CanDeactivateFn para cambios sin guardar',
    lista: true,
  },
];
