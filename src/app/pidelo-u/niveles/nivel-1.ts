// Nivel 01 · Qué es un servicio
import { Component } from '@angular/core';
import { Menu } from '../menu/menu';
import { Tablero } from '../tablero/tablero';

@Component({
  imports: [Menu, Tablero],
  selector: 'app-pidelo-nivel-1',
  template: `
    <h1>Nivel 01 · Qué es un servicio</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> un servicio es una clase con datos y lógica que no dibuja nada; los componentes se la piden a Angular.</p>
      <ul>
        <li><code>&#64;Service()</code> marca la clase y la deja disponible en toda la app como una sola instancia.</li>
        <li><code>inject(Catalogo)</code> se escribe al declarar la propiedad (si va dentro de un método sale el error NG0203).</li>
        <li>Los datos son privados; los componentes los piden con <code>todos()</code> y los dibujan con <code>&#64;for</code>.</li>
      </ul>
    </div>

    <div class="rejilla">
      <div class="pila">
        <h2>Ejemplo: Catalogo → Menú</h2>
        <app-menu />
      </div>
      <div class="pila">
        <h2>Misión: Avisos → Tablero</h2>
        <app-tablero />
      </div>
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
  `,
})
export class Nivel1 {}
