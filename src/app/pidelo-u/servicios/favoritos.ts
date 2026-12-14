// ==========================================================
// Nivel 02 · misión: Favoritos.
// Estructura de un servicio: estado privado (signal), lecturas
// públicas (asReadonly y computed) y métodos que son la única
// puerta para cambiar el estado.
// ==========================================================
import { Service, computed, signal } from '@angular/core';

@Service()
export class Favoritos {
  private readonly ids = signal<number[]>([]);

  readonly lista = this.ids.asReadonly();
  readonly cuantos = computed(() => this.ids().length);

  marcar(id: number): void {
    // Arreglo nuevo con update (nunca push) para que la signal avise.
    // Si ya estaba marcado no se repite.
    this.ids.update((actual) => (actual.includes(id) ? actual : [...actual, id]));
  }

  limpiar(): void {
    this.ids.set([]);
  }
}
