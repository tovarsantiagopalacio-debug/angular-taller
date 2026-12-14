// Nivel 05 · computed
import { Component } from '@angular/core';
import { Standings } from '../standings/standings';
import { TeamStats } from '../team-stats/team-stats';

@Component({
  imports: [TeamStats, Standings],
  selector: 'app-nivel-5',
  template: `
    <h1>Nivel 05 · computed: valores que se calculan solos</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> un <code>computed</code> se deriva de otras signals y nunca se escribe a mano.</p>
      <ul>
        <li><code>puntos = computed(() =&gt; ganados() * 3 + empates())</code>.</li>
        <li><code>invicto</code>, <code>jugados</code>, <code>cuposLibres</code>, <code>ocupacion</code> y <code>lleno</code> también son computed.</li>
        <li>Solo se recalculan cuando cambia algo de lo que leen, y no hay datos repetidos que se desincronicen.</li>
      </ul>
    </div>

    <div class="rejilla">
      <div class="pila">
        <h2>Misión: estadísticas del equipo</h2>
        <app-team-stats />
      </div>
      <div class="pila">
        <h2>Ejemplo: cupos del torneo</h2>
        <app-standings />
      </div>
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
  `,
})
export class Nivel5 {}
