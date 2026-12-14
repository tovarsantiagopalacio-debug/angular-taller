// Nivel 02 · Data binding
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PlayerCard } from '../player-card/player-card';
import { TeamCard } from '../team-card/team-card';

@Component({
  imports: [FormsModule, TeamCard, PlayerCard],
  selector: 'app-nivel-2',
  template: `
    <h1>Nivel 02 · Data binding: la clase conversa con la pantalla</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> los cuatro enlaces de datos.</p>
      <ul>
        <li><code ngNonBindable>{{ apodo }}</code> interpolación: de la clase a la pantalla.</li>
        <li><code>[src]</code>, <code>[alt]</code>, <code>[disabled]</code>, <code>[class.lleno]</code>: enlace de propiedad.</li>
        <li><code>(click)="seguir()"</code>: enlace de evento, de la pantalla a la clase.</li>
        <li><code>[(ngModel)]</code> con <code>FormsModule</code>: doble vía, el campo y la clase siempre iguales.</li>
      </ul>
    </div>

    <div class="rejilla">
      <div class="pila">
        <h2>Misión: tarjeta de jugador</h2>
        <app-player-card />
      </div>
      <div class="pila">
        <h2>Ejemplo: tarjeta de equipo</h2>
        <app-team-card />
      </div>
    </div>

    <section class="tarjeta pila">
      <h2>Buscar jugador</h2>
      <label class="campo">
        Apodo a buscar
        <input [(ngModel)]="busqueda" name="busqueda" type="search" />
      </label>
      <p aria-live="polite">
        @if (busqueda) {
          Buscando «{{ busqueda }}»: {{ encontrados().length }} resultado(s).
        } @else {
          Escribe un apodo; el resultado cambia mientras tecleas.
        }
      </p>
      <ul>
        @for (j of encontrados(); track j) {
          <li>{{ j }}</li>
        }
      </ul>
    </section>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2, p { margin: 0; }
    ul { margin: 0; }
  `,
})
export class Nivel2 {
  busqueda = '';
  readonly jugadores = ['Zeta', 'Nova', 'Kilo', 'Ping', 'Lucía', 'Andrés', 'Samuel'];

  encontrados(): string[] {
    const texto = this.busqueda.trim().toLowerCase();
    return this.jugadores.filter((j) => j.toLowerCase().includes(texto));
  }
}
