// Nivel 03 · misión: la pantalla grande solo LEE el turno.
import { Component, inject } from '@angular/core';
import { Turno } from '../servicios/turno';

@Component({
  selector: 'app-pantalla',
  template: `
    <article class="tarjeta pantalla" aria-live="polite">
      <h3>Turno {{ turno.actual() }}</h3>
    </article>
  `,
  styles: `
    .pantalla { text-align: center; background: var(--marca); color: #fff; }
    h3 { margin: 0; font-size: 2.5rem; font-family: var(--fuente-mono); color: var(--acento); }
  `,
})
export class Pantalla {
  protected readonly turno = inject(Turno);
}
