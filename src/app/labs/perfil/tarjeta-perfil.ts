// ==========================================================
// Capítulo 1 · Laboratorio 3: TarjetaPerfil.
// Plantilla y estilos en línea. El contador es un signal: cada
// <app-tarjeta-perfil /> es un objeto distinto con su propio contador.
// ==========================================================
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-tarjeta-perfil',
  template: `
    <article class="tarjeta-perfil">
      <h3 class="nombre">{{ nombre }}</h3>
      <p>{{ profesion }}</p>
      <p aria-live="polite">Me gusta: <strong>{{ meGusta() }}</strong></p>
      <button class="btn" type="button" (click)="darMeGusta()">👍 Me gusta</button>
    </article>
  `,
  styles: `
    .tarjeta-perfil {
      border: 2px solid var(--marca-2);
      border-radius: 16px;
      padding: var(--esp-3);
      background: var(--panel);
      display: grid;
      gap: var(--esp-1);
    }
    h3, p { margin: 0; }
    /* Misma clase que en la página, otro color: los estilos no se estorban. */
    .nombre { color: var(--marca-2); }
  `,
})
export class TarjetaPerfil {
  readonly nombre = 'Ana Gómez';
  readonly profesion = 'Desarrolladora frontend';
  protected readonly meGusta = signal(0);

  darMeGusta(): void {
    this.meGusta.update((n) => n + 1);
  }
}
