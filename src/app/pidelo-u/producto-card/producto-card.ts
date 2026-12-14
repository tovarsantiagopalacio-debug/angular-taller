// ==========================================================
// Nivel 04 (ejemplo) y reto final · ProductoCard.
//   input.required<Producto>()  → el producto baja del padre.
//   input(0)                    → cuántas unidades hay en el pedido (opcional).
//   output<Producto>()          → avisa «agregar»; el padre decide qué hacer.
// La tarjeta no conoce el Carrito: solo recibe y avisa.
// ==========================================================
import { Component, input, output } from '@angular/core';
import { Producto } from '../modelos/producto';

@Component({
  selector: 'app-producto-card',
  templateUrl: './producto-card.html',
  styles: `
    .precio { font-size: 1.5rem; font-weight: 700; margin: 0; }
    .estado { margin: 0; }
  `,
})
export class ProductoCard {
  readonly producto = input.required<Producto>();
  readonly enPedido = input(0);
  readonly agregar = output<Producto>();

  protected pedirAgregar(): void {
    this.agregar.emit(this.producto());
  }
}
