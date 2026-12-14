// Reto final · Arena U 1.0
import { Component } from '@angular/core';
import { MatchCard } from '../match-card/match-card';

@Component({
  imports: [MatchCard],
  selector: 'app-reto-final',
  template: `
    <h1>Reto final · Arena U 1.0</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> las 6 piezas juntas en <code>app-match-card</code>.</p>
      <ul>
        <li><strong>Componentes y binding:</strong> escudos con <code>[src]</code>/<code>[alt]</code>, botones con <code>(click)</code>, selección de equipos con <code>ngModel</code>.</li>
        <li><strong>Control de flujo:</strong> estado del partido con <code>&#64;switch</code>, historial con <code>&#64;for</code> + <code>track</code> + <code>&#64;empty</code>.</li>
        <li><strong>signal:</strong> goles con <code>update</code>, reinicio con <code>set</code>.</li>
        <li><strong>computed:</strong> ganador y diferencia de goles.</li>
        <li><strong>effect:</strong> el historial se guarda en el navegador y sobrevive al recargar.</li>
      </ul>
    </div>

    <app-match-card />
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1 { margin: 0; }
  `,
})
export class RetoFinal {}
