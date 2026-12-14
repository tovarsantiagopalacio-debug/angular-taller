// Nivel 03 · misión: la caja CAMBIA el turno; la pantalla se entera sola.
import { Component, inject } from '@angular/core';
import { Turno } from '../servicios/turno';

@Component({
  selector: 'app-caja',
  template: `
    <article class="tarjeta pila">
      <h3>Caja</h3>
      <button class="btn btn-principal" type="button" (click)="turno.siguiente()">Llamar siguiente</button>
    </article>
  `,
})
export class Caja {
  protected readonly turno = inject(Turno);
}
