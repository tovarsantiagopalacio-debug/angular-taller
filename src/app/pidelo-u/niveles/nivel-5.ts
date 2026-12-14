// Nivel 05 · output(): avisos que suben al padre
import { Component } from '@angular/core';
import { PedidoRapido } from '../pedido-rapido/pedido-rapido';
import { Resumen } from '../resumen/resumen';

@Component({
  imports: [PedidoRapido, Resumen],
  selector: 'app-pidelo-nivel-5',
  template: `
    <h1>Nivel 05 · Avisos que suben al padre</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> <code>output()</code> deja que el hijo avise y el padre decida qué hacer.</p>
      <ul>
        <li><code>ItemPedido</code> declara <code>quitar = output&lt;number&gt;()</code> y hace <code>emit(id)</code>.</li>
        <li><code>Resumen</code> escucha <code>(quitar)="carrito.quitar($event)"</code> y es quien llama al servicio.</li>
        <li>El hijo no inyecta el Carrito: solo recibe (<code>[producto]</code>) y avisa (<code>(quitar)</code>).</li>
      </ul>
    </div>

    <div class="rejilla">
      <div class="pila">
        <h2>Agrega productos</h2>
        <app-pedido-rapido />
      </div>
      <div class="pila">
        <h2>Misión: quitar del pedido</h2>
        <app-resumen />
      </div>
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
  `,
})
export class Nivel5 {}
