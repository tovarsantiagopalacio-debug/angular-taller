// ==========================================================
// N06 · Misión E09 · Favorites (app-favorites).
// Dos effect, cada uno con UNA tarea y ninguno copia signals:
//   1) guardar la lista en localStorage (sobrevive al recargar)
//   2) poner el total en el título de la pestaña
// ==========================================================
import { Component, computed, effect, signal } from '@angular/core';
import { guardar, leer } from '../almacen';
import { EQUIPOS } from '../datos';

const CLAVE = 'arena-u:favoritos';

@Component({
  imports: [],
  selector: 'app-favorites',
  styleUrl: './favorites.css',
  templateUrl: './favorites.html',
})
export class Favorites {
  readonly equipos = EQUIPOS;
  readonly favoritos = signal<string[]>(leer<string[]>(CLAVE, []));
  readonly total = computed(() => this.favoritos().length);

  /** Lista anterior, para poder deshacer el último cambio. */
  private readonly anterior = signal<string[] | null>(null);
  readonly puedeDeshacer = computed(() => this.anterior() !== null);

  constructor() {
    effect(() => guardar(CLAVE, this.favoritos()));
    effect(() => {
      document.title = `(${this.total()}) Favoritos · Arena U`;
    });
  }

  esFavorito(nombre: string): boolean {
    return this.favoritos().includes(nombre);
  }

  alternar(nombre: string): void {
    this.anterior.set(this.favoritos());
    this.favoritos.update((lista) =>
      lista.includes(nombre) ? lista.filter((n) => n !== nombre) : [...lista, nombre],
    );
  }

  deshacer(): void {
    const previa = this.anterior();
    if (previa === null) return;
    this.favoritos.set(previa);
    this.anterior.set(null);
  }
}
