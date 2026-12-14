// ==========================================================
// ArenaU: marco de la sección. Árbol de componentes:
//   app-arena-u
//   ├── app-site-header   (encabezado constante)
//   ├── nav de niveles    (rutas hijas)
//   ├── <router-outlet /> (el nivel activo)
//   └── app-site-footer
// ==========================================================
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SiteFooter } from './site-footer/site-footer';
import { SiteHeader } from './site-header/site-header';

interface Pestana {
  ruta: string;
  numero: string;
  tema: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, SiteHeader, SiteFooter],
  selector: 'app-arena-u',
  styleUrl: './arena-u.css',
  templateUrl: './arena-u.html',
})
export class ArenaU {
  protected readonly pestanas: Pestana[] = [
    { ruta: 'nivel-1', numero: '01', tema: 'Componentes' },
    { ruta: 'nivel-2', numero: '02', tema: 'Data binding' },
    { ruta: 'nivel-3', numero: '03', tema: 'Control de flujo' },
    { ruta: 'nivel-4', numero: '04', tema: 'signal' },
    { ruta: 'nivel-5', numero: '05', tema: 'computed' },
    { ruta: 'nivel-6', numero: '06', tema: 'effect' },
    { ruta: 'reto-final', numero: '★', tema: 'Reto final' },
  ];
}
