// ==========================================================
// Nivel 05 · misión: ItemPedido.
// Recibe su producto con input.required() y avisa con
// output<number>() cuando quieren quitarlo. Emite solo el id:
// el padre (Resumen) es quien llama al servicio.
// ==========================================================
import { Component, input, output } from '@angular/core';
import { Producto } from '../modelos/producto';

@Component({
  selector: 'app-item-pedido',
  templateUrl: './item-pedido.html',
  styles: `:host { display: block; }`,
})
export class ItemPedido {
  readonly producto = input.required<Producto>();
  readonly quitar = output<number>();

  pedirQuitar(): void {
    this.quitar.emit(this.producto().id);
  }
}
