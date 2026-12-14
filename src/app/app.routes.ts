// ==========================================================
// Rutas principales. Cada sección se carga perezosa (lazy):
// el navegador solo baja su código cuando el usuario entra.
// ==========================================================
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  {
    path: 'inicio',
    title: 'Inicio · Taller Angular 22',
    loadComponent: () => import('./paginas/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'arena-u',
    loadChildren: () => import('./arena-u/arena-u.routes').then((m) => m.ARENA_U_ROUTES),
  },
  {
    path: 'pidelo-u',
    loadChildren: () => import('./pidelo-u/pidelo-u.routes').then((m) => m.PIDELO_U_ROUTES),
  },
  {
    path: 'tienda',
    title: 'Mini tienda · Taller Angular 22',
    loadComponent: () => import('./tienda/tienda').then((m) => m.Tienda),
  },
  {
    path: 'labs',
    loadChildren: () => import('./labs/labs').then((m) => m.LABS_ROUTES),
  },
  {
    path: '**',
    title: 'Página no encontrada · Taller Angular 22',
    loadComponent: () =>
      import('./paginas/no-encontrada/no-encontrada').then((m) => m.NoEncontrada),
  },
];
