// ==========================================================
// Rutas hijas de Pídelo U: /pidelo-u/nivel-1 … /pidelo-u/reto-final.
// ==========================================================
import { Routes } from '@angular/router';
import { PideloU } from './pidelo-u';

export const PIDELO_U_ROUTES: Routes = [
  {
    path: '',
    component: PideloU,
    children: [
      { path: '', redirectTo: 'nivel-1', pathMatch: 'full' },
      {
        path: 'nivel-1',
        title: 'Nivel 1 · Qué es un servicio · Pídelo U',
        loadComponent: () => import('./niveles/nivel-1').then((m) => m.Nivel1),
      },
      {
        path: 'nivel-2',
        title: 'Nivel 2 · Estructura · Pídelo U',
        loadComponent: () => import('./niveles/nivel-2').then((m) => m.Nivel2),
      },
      {
        path: 'nivel-3',
        title: 'Nivel 3 · Compartir · Pídelo U',
        loadComponent: () => import('./niveles/nivel-3').then((m) => m.Nivel3),
      },
      {
        path: 'nivel-4',
        title: 'Nivel 4 · input() · Pídelo U',
        loadComponent: () => import('./niveles/nivel-4').then((m) => m.Nivel4),
      },
      {
        path: 'nivel-5',
        title: 'Nivel 5 · output() · Pídelo U',
        loadComponent: () => import('./niveles/nivel-5').then((m) => m.Nivel5),
      },
      {
        path: 'reto-final',
        title: 'Reto final · Pídelo U 1.0',
        loadComponent: () => import('./niveles/reto-final').then((m) => m.RetoFinal),
      },
    ],
  },
];
