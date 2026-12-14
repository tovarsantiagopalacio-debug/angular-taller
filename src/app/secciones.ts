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
];
