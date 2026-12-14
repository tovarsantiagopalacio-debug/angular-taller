// ==========================================================
// PideloU: marco de la sección (guía «Piezas Conectadas»).
//   app-pidelo-u
//   ├── app-encabezado    (lee el Carrito: se ve en todos los niveles)
//   ├── nav de niveles    (rutas hijas)
//   └── <router-outlet /> (el nivel activo)
// El encabezado vive fuera de las rutas hijas y aun así se entera
// de lo que se agrega en cualquier nivel: es el mismo Carrito.
// ==========================================================
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Encabezado } from './encabezado/encabezado';

interface Pestana {
  ruta: string;
  numero: string;
  tema: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Encabezado],
  selector: 'app-pidelo-u',
  styleUrl: '../arena-u/arena-u.css',
  template: `
    <app-encabezado />

    <nav class="niveles" aria-label="Niveles de Pídelo U">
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

    <div class="nivel">
      <router-outlet />
    </div>

    <p class="texto-suave">Pídelo U y la Cafetería Byte son ficticios. Los productos y precios son de ejemplo.</p>
  `,
})
export class PideloU {
  protected readonly pestanas: Pestana[] = [
    { ruta: 'nivel-1', numero: '01', tema: 'Servicio' },
    { ruta: 'nivel-2', numero: '02', tema: 'Estructura' },
    { ruta: 'nivel-3', numero: '03', tema: 'Compartir' },
    { ruta: 'nivel-4', numero: '04', tema: 'input()' },
    { ruta: 'nivel-5', numero: '05', tema: 'output()' },
    { ruta: 'reto-final', numero: '★', tema: 'Reto final' },
  ];
}
