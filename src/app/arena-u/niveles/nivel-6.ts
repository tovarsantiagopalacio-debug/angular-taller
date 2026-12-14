// Nivel 06 · effect
import { Component } from '@angular/core';
import { Favorites } from '../favorites/favorites';

@Component({
  imports: [Favorites],
  selector: 'app-nivel-6',
  template: `
    <h1>Nivel 06 · effect: acciones que reaccionan</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> un <code>effect</code> actúa <em>fuera</em> de la pantalla cuando cambia una signal.</p>
      <ul>
        <li>Efecto 1: guarda los favoritos en <code>localStorage</code>; recarga y siguen ahí.</li>
        <li>Efecto 2: pone el total en el título de la pestaña: «(2) Favoritos · Arena U».</li>
        <li>Cada effect hace una sola tarea y ninguno copia una signal en otra (para eso está computed).</li>
        <li>El reloj del nivel 4 usa <code>effect((onCleanup) =&gt; ...)</code> para limpiar su intervalo al pausar.</li>
      </ul>
    </div>

    <h2>Misión: favoritos que sobreviven al recargar</h2>
    <app-favorites />
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
  `,
})
export class Nivel6 {}
