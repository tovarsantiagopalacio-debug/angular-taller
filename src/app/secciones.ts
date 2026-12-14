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
];
