// Nivel 02 · ejemplo: usa dos servicios. Lee cantidad y total (computed) del
// Carrito y solo lo cambia con sus métodos agregar() y vaciar().
import { Component, inject } from '@angular/core';
import { Carrito } from '../servicios/carrito';
import { Catalogo } from '../servicios/catalogo';

@Component({
  selector: 'app-pedido-rapido',
  templateUrl: './pedido-rapido.html',
})
export class PedidoRapido {
  protected readonly carrito = inject(Carrito);
  protected readonly productos = inject(Catalogo).todos();
}
