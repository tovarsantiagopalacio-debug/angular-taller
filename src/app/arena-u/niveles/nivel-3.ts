// Nivel 03 · Control de flujo
import { Component } from '@angular/core';
import { TeamDetail } from '../team-detail/team-detail';
import { TeamList } from '../team-list/team-list';

@Component({
  imports: [TeamList, TeamDetail],
  selector: 'app-nivel-3',
  template: `
    <h1>Nivel 03 · Control de flujo: la plantilla decide</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> los bloques nativos de Angular (reemplazan a *ngIf y *ngFor).</p>
      <ul>
        <li><code>&#64;if / &#64;else</code>: mostrar «Equipo completo» o el botón «Unirme».</li>
        <li><code>&#64;for (...; track j.id)</code> con <code>$index</code> y <code>&#64;empty</code> para la lista vacía.</li>
        <li><code>&#64;switch / &#64;case / &#64;default</code>: el rol (Capitán, Titular, Suplente) y el estado del torneo.</li>
        <li>Usa los botones «Probar los bordes»: lista vacía, equipo de 4 y rol desconocido.</li>
      </ul>
    </div>

    <div class="rejilla">
      <div class="pila">
        <h2>Misión: detalle de equipo</h2>
        <app-team-detail />
      </div>
      <div class="pila">
        <h2>Ejemplo: lista del torneo</h2>
        <app-team-list />
      </div>
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
  `,
})
export class Nivel3 {}
