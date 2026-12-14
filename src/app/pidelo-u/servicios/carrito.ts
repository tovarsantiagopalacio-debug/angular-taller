// ==========================================================
// Nivel 02 (ejemplo), 03, 05 y reto final · Carrito.
// Estado privado, lectura pública, dos computed y los métodos
// agregar, quitar y vaciar. Como es un servicio, el Encabezado,
// el Menú y el Resumen ven el mismo pedido.
// ==========================================================
import { Service, computed, signal } from '@angular/core';
import { Producto } from '../modelos/producto';

@Service()
export class Carrito {
  private readonly items = signal<Producto[]>([]);

  readonly lista = this.items.asReadonly();
  readonly cantidad = computed(() => this.items().length);
  readonly total = computed(() => this.items().reduce((suma, p) => suma + p.precio, 0));

  agregar(producto: Producto): void {
    this.items.update((actual) => [...actual, producto]);
  }

  // Nivel 05: el padre lo llama cuando ItemPedido avisa (quitar).
  quitar(id: number): void {
    this.items.update((actual) => actual.filter((p) => p.id !== id));
  }

  vaciar(): void {
    this.items.set([]);
  }

  // Cuántas unidades de un producto hay en el pedido (para el texto de cada tarjeta).
  cantidadDe(id: number): number {
    return this.items().filter((p) => p.id === id).length;
  }
}
