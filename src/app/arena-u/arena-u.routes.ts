// ==========================================================
// Rutas hijas de Arena U: /arena-u/nivel-1 … /arena-u/reto-final.
// El componente ArenaU es el "marco" (encabezado, pestañas y pie)
// y cada nivel se pinta en su <router-outlet />.
// ==========================================================
import { Routes } from '@angular/router';
import { ArenaU } from './arena-u';

export const ARENA_U_ROUTES: Routes = [
  {
    path: '',
    component: ArenaU,
    children: [
      { path: '', redirectTo: 'nivel-1', pathMatch: 'full' },
      {
        path: 'nivel-1',
        title: 'Nivel 1 · Componentes · Arena U',
        loadComponent: () => import('./niveles/nivel-1').then((m) => m.Nivel1),
      },
      {
        path: 'nivel-2',
        title: 'Nivel 2 · Data binding · Arena U',
        loadComponent: () => import('./niveles/nivel-2').then((m) => m.Nivel2),
      },
      {
        path: 'nivel-3',
        title: 'Nivel 3 · Control de flujo · Arena U',
        loadComponent: () => import('./niveles/nivel-3').then((m) => m.Nivel3),
      },
      {
        path: 'nivel-4',
        title: 'Nivel 4 · signal · Arena U',
        loadComponent: () => import('./niveles/nivel-4').then((m) => m.Nivel4),
      },
      {
        path: 'nivel-5',
        title: 'Nivel 5 · computed · Arena U',
        loadComponent: () => import('./niveles/nivel-5').then((m) => m.Nivel5),
      },
      {
        path: 'nivel-6',
        title: 'Nivel 6 · effect · Arena U',
        loadComponent: () => import('./niveles/nivel-6').then((m) => m.Nivel6),
      },
      {
        path: 'reto-final',
        title: 'Reto final · Arena U 1.0',
        loadComponent: () => import('./niveles/reto-final').then((m) => m.RetoFinal),
      },
    ],
  },
];
