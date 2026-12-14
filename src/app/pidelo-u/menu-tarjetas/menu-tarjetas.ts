// ==========================================================
// Reto final · el Menú usa ProductoCard: baja cada producto con
// [producto], escucha (agregar) y llama al servicio Carrito.
// ==========================================================
import { Component, inject } from '@angular/core';
import { Producto } from '../modelos/producto';
import { ProductoCard } from '../producto-card/producto-card';
import { Carrito } from '../servicios/carrito';
import { Catalogo } from '../servicios/catalogo';

@Component({
  imports: [ProductoCard],
  selector: 'app-menu-tarjetas',
  template: `
    <section class="pila">
      <h3>Menú de hoy</h3>
      <div class="rejilla">
        @for (p of productos; track p.id) {
          <app-producto-card [producto]="p" [enPedido]="carrito.cantidadDe(p.id)" (agregar)="alAgregar($event)" />
        }
      </div>
    </section>
  `,
})
export class MenuTarjetas {
  protected readonly productos = inject(Catalogo).todos();
  protected readonly carrito = inject(Carrito);

  protected alAgregar(producto: Producto): void {
    this.carrito.agregar(producto);
  }
}
