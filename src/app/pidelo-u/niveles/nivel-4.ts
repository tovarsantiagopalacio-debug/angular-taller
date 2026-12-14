// Nivel 04 · input(): datos que bajan del padre
import { Component } from '@angular/core';
import { Producto } from '../modelos/producto';
import { Horarios } from '../horarios/horarios';
import { ProductoCard } from '../producto-card/producto-card';

@Component({
  imports: [ProductoCard, Horarios],
  selector: 'app-pidelo-nivel-4',
  template: `
    <h1>Nivel 04 · Datos que bajan del padre</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> <code>input()</code> recibe datos del padre; el padre los pasa con <code>[entrada]="valor"</code>.</p>
      <ul>
        <li><code>input.required&lt;string&gt;()</code> obliga al padre a pasarlo (si falta: NG8008).</li>
        <li><code>input(false)</code> es opcional y tiene valor por defecto.</li>
        <li>Se lee con paréntesis, <code>dia()</code>, y el hijo no puede hacer <code>set</code> (TS2339).</li>
      </ul>
    </div>

    <div class="rejilla">
      <div class="pila">
        <h2>Ejemplo: ProductoCard</h2>
        <app-producto-card [producto]="destacado" />
      </div>
      <div class="pila">
        <h2>Misión: horario de la cafetería</h2>
        <app-horarios />
      </div>
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
  `,
})
export class Nivel4 {
  protected readonly destacado: Producto = { id: 2, nombre: 'Arepa con queso', precio: 4000 };
}
