// ==========================================================
// Capítulo 2 · TarjetaLibro: propiedades fijas (readonly),
// dos signals (votos y disponible) y un computed (esPopular).
// ==========================================================
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-tarjeta-libro',
  template: `
    <article class="libro" [class.agotado]="!disponible()">
      <h3>{{ titulo }}</h3>
      <p>{{ autor }} · {{ anio }}</p>
      @if (disponible()) {
        <p class="estado">Disponible</p>
      } @else {
        <p class="estado">Prestado</p>
      }
      @if (esPopular()) {
        <p class="popular">🔥 Popular</p>
      }
      <p aria-live="polite">Votos: <strong>{{ votos() }}</strong></p>
      <div class="acciones">
        <button class="btn" type="button" (click)="votar()">Votar</button>
        <button class="btn" type="button" (click)="cambiarDisponible()">
          {{ disponible() ? 'Prestar' : 'Devolver' }}
        </button>
      </div>
    </article>
  `,
  styles: `
    :host { display: block; }
    .libro {
      border: 2px solid var(--borde);
      border-radius: 16px;
      padding: var(--esp-3);
      background: var(--panel);
      display: grid;
      gap: var(--esp-1);
    }
    .libro.agotado { background: #f3f3f6; border-style: dashed; }
    h3, p { margin: 0; }
    .estado { font-weight: 700; }
    .popular { color: #8a4b00; font-weight: 700; }
    .acciones { display: flex; flex-wrap: wrap; gap: var(--esp-1); }
  `,
})
export class TarjetaLibro {
  readonly titulo = 'Cien años de soledad';
  readonly autor = 'Gabriel García Márquez';
  readonly anio = 1967;

  protected readonly votos = signal(0);
  protected readonly disponible = signal(true);
  protected readonly esPopular = computed(() => this.votos() >= 10);

  votar(): void {
    this.votos.update((v) => v + 1);
  }

  cambiarDisponible(): void {
    this.disponible.update((d) => !d);
  }
}
