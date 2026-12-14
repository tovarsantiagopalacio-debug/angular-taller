// Nivel 03 · Por qué usar servicios
import { Component } from '@angular/core';
import { Caja } from '../caja/caja';
import { MenuConCarrito } from '../menu-con-carrito/menu-con-carrito';
import { Pantalla } from '../pantalla/pantalla';

@Component({
  imports: [MenuConCarrito, Pantalla, Caja],
  selector: 'app-pidelo-nivel-3',
  template: `
    <h1>Nivel 03 · Una pieza, muchas pantallas</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> dos componentes vecinos (ninguno es padre del otro) comparten datos porque reciben la misma instancia del servicio.</p>
      <ul>
        <li>El encabezado de Pídelo U y este menú leen el mismo <code>Carrito</code>.</li>
        <li>La Caja cambia el <code>Turno</code> y la Pantalla se actualiza sola.</li>
        <li>Si un componente pone <code>providers: [Turno]</code> o hace <code>new Turno()</code>, recibe una copia aparte y deja de compartir.</li>
        <li>El servicio se prueba sin pantalla: <code>servicios/turno.spec.ts</code> usa <code>TestBed.inject(Turno)</code>.</li>
      </ul>
    </div>

    <div class="rejilla">
      <div class="pila">
        <h2>Ejemplo: Encabezado + Menú</h2>
        <app-menu-con-carrito />
      </div>
      <div class="pila">
        <h2>Misión: tablero de turnos</h2>
        <app-pantalla />
        <app-caja />
      </div>
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
  `,
})
export class Nivel3 {}
