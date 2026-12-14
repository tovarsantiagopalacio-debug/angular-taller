// Nivel 02 · Estructura de un servicio
import { Component } from '@angular/core';
import { PanelFavoritos } from '../panel-favoritos/panel-favoritos';
import { PedidoRapido } from '../pedido-rapido/pedido-rapido';

@Component({
  imports: [PedidoRapido, PanelFavoritos],
  selector: 'app-pidelo-nivel-2',
  template: `
    <h1>Nivel 02 · Por dentro del servicio</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> la estructura de un servicio: estado privado, lectura pública y métodos como única puerta.</p>
      <ul>
        <li>Estado: <code>private readonly items = signal&lt;Producto[]&gt;([])</code>.</li>
        <li>Lectura: <code>lista = items.asReadonly()</code> y <code>cantidad</code>/<code>total</code> con <code>computed</code>.</li>
        <li>Cambios: <code>agregar()</code>, <code>vaciar()</code>, <code>marcar()</code> y <code>limpiar()</code> con <code>update</code> y <code>set</code> (nunca <code>push</code>).</li>
        <li>Desde un componente, <code>carrito.items.set([])</code> no compila (TS2341: la propiedad es privada).</li>
      </ul>
    </div>

    <div class="rejilla">
      <div class="pila">
        <h2>Ejemplo: Carrito</h2>
        <app-pedido-rapido />
      </div>
      <div class="pila">
        <h2>Misión: Favoritos</h2>
        <app-panel-favoritos />
      </div>
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
  `,
})
export class Nivel2 {}
