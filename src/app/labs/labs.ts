// ==========================================================
// Laboratorios de los capítulos 1 a 3, con rutas hijas:
// /labs/perfil, /labs/galeria y /labs/dashboard.
// ==========================================================
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Routes } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-labs',
  styleUrl: '../arena-u/arena-u.css',
  template: `
    <nav class="niveles" aria-label="Laboratorios">
      <ul>
        @for (p of pestanas; track p.ruta) {
          <li>
            <a [routerLink]="p.ruta" routerLinkActive="activo" ariaCurrentWhenActive="page">
              <span class="numero">{{ p.numero }}</span>
              <span>{{ p.tema }}</span>
            </a>
          </li>
        }
      </ul>
    </nav>
    <div class="nivel"><router-outlet /></div>
  `,
})
export class Labs {
  protected readonly pestanas = [
    { ruta: 'perfil', numero: 'C1', tema: 'Tarjeta de perfil' },
    { ruta: 'galeria', numero: 'C2', tema: 'Galería de libros' },
    { ruta: 'dashboard', numero: 'C3', tema: 'Dashboard espacial' },
  ];
}

export const LABS_ROUTES: Routes = [
  {
    path: '',
    component: Labs,
    children: [
      { path: '', redirectTo: 'perfil', pathMatch: 'full' },
      {
        path: 'perfil',
        title: 'Cap. 1 · Tarjeta de perfil · Laboratorios',
        loadComponent: () => import('./perfil/lab-perfil').then((m) => m.LabPerfil),
      },
      {
        path: 'galeria',
        title: 'Cap. 2 · Galería de libros · Laboratorios',
        loadComponent: () => import('./galeria/lab-galeria').then((m) => m.LabGaleria),
      },
      {
        path: 'dashboard',
        title: 'Cap. 3 · Dashboard espacial · Laboratorios',
        loadComponent: () => import('./dashboard/mision').then((m) => m.Mision),
      },
    ],
  },
];
