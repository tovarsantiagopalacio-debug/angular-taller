// Nivel 03 · ejemplo y reto final: el encabezado muestra el carrito.
// No recibe nada del Menú: los dos piden el mismo Carrito con inject().
import { Component, inject } from '@angular/core';
import { Carrito } from '../servicios/carrito';

@Component({
  selector: 'app-encabezado',
  templateUrl: './encabezado.html',
  styles: `
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--esp-2);
      padding: var(--esp-2) var(--esp-3);
      border-radius: 12px;
      background: var(--marca);
      color: #fff;
    }
    .marca { font-size: 1.25rem; }
    .carrito { font-weight: 700; }
    .carrito strong { color: var(--acento); }
  `,
})
export class Encabezado {
  protected readonly carrito = inject(Carrito);
}
