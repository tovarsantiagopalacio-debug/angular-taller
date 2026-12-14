// Nivel 05 · misión: el Resumen (padre) baja cada producto con [producto]
// y escucha (quitar) para llamar al servicio Carrito.
import { Component, inject } from '@angular/core';
import { ItemPedido } from '../item-pedido/item-pedido';
import { Carrito } from '../servicios/carrito';

@Component({
  imports: [ItemPedido],
  selector: 'app-resumen',
  templateUrl: './resumen.html',
})
export class Resumen {
  protected readonly carrito = inject(Carrito);
}
