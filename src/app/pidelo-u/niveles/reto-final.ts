// Reto final · Pídelo U 1.0: las cinco piezas en una pantalla
import { Component } from '@angular/core';
import { MenuTarjetas } from '../menu-tarjetas/menu-tarjetas';
import { Resumen } from '../resumen/resumen';

@Component({
  imports: [MenuTarjetas, Resumen],
  selector: 'app-pidelo-reto-final',
  template: `
    <h1>Reto final · Pídelo U 1.0</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> las cinco piezas unidas en una pantalla.</p>
      <ul>
        <li><strong>Servicio:</strong> <code>Catalogo</code> entrega la lista de productos.</li>
        <li><strong>Estructura:</strong> <code>Carrito</code> con estado privado, <code>computed</code> y métodos.</li>
        <li><strong>Por qué:</strong> el encabezado y el menú comparten el mismo Carrito (con pruebas en <code>pidelo-u.spec.ts</code>).</li>
        <li><strong>input():</strong> <code>ProductoCard</code> recibe su producto desde el menú.</li>
        <li><strong>output():</strong> la tarjeta avisa <code>(agregar)</code> y el menú llama al servicio; el resumen escucha <code>(quitar)</code>.</li>
        <li><strong>Diseño:</strong> estados con texto, contador que se anuncia (<code>aria-live</code>) y botones de 44 px.</li>
      </ul>
    </div>

    <div class="reto">
      <app-menu-tarjetas />
      <app-resumen />
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1 { margin: 0; }
    .reto { display: grid; gap: var(--esp-3); }
    @media (min-width: 1024px) {
      .reto { grid-template-columns: 2fr 1fr; align-items: start; }
    }
  `,
})
export class RetoFinal {}
