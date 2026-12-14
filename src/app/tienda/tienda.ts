// ==========================================================
// Tienda · el PADRE y dueño del estado (taller «Componentes y data binding»).
//
//   Tienda                     products, cart, total y acciones
//   ├── ProductCard            [product]  (buy)
//   │   └── QuantityPicker     [(quantity)]
//   └── CartSummary            [items] [total]  (remove)
//
// Los datos bajan por input y las acciones suben por output.
// Nadie toca el DOM a mano: todo es binding.
// ==========================================================
import { Component, computed, signal } from '@angular/core';
import { CartSummary } from './cart-summary/cart-summary';
import { CopPipe } from './cop.pipe';
import { CartItem, Product, Purchase } from './modelos';
import { ProductCard } from './product-card/product-card';

@Component({
  imports: [ProductCard, CartSummary, CopPipe],
  selector: 'app-tienda',
  templateUrl: './tienda.html',
  styleUrl: './tienda.css',
})
export class Tienda {
  protected readonly products = signal<Product[]>([
    { id: 1, name: 'Audífonos inalámbricos', price: 189900, stock: 5, featured: true },
    { id: 2, name: 'Teclado mecánico', price: 249900, stock: 3, featured: false },
    { id: 3, name: 'Mouse ergonómico', price: 79900, stock: 8, featured: false },
    { id: 4, name: 'Base para portátil', price: 59900, stock: 0, featured: false },
  ]);

  protected readonly cart = signal<CartItem[]>([]);
  protected readonly total = computed(() =>
    this.cart().reduce((suma, item) => suma + item.product.price * item.quantity, 0),
  );
  protected readonly confirmacion = signal('');

  // (buy) de ProductCard: el padre descuenta stock y suma al carrito.
  protected onBuy({ product, quantity }: Purchase): void {
    this.products.update((lista) =>
      lista.map((p) => (p.id === product.id ? { ...p, stock: p.stock - quantity } : p)),
    );
    this.cart.update((items) => {
      const existe = items.find((i) => i.product.id === product.id);
      return existe
        ? items.map((i) => (i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i))
        : [...items, { product, quantity }];
    });
    const mensaje = `Compra confirmada: ${quantity} × ${product.name}`;
    console.log(mensaje);
    this.confirmacion.set(mensaje);
  }

  // (remove) de CartSummary: quita la línea y devuelve las unidades al stock.
  protected onRemove(id: number): void {
    const item = this.cart().find((i) => i.product.id === id);
    if (!item) return;
    this.cart.update((items) => items.filter((i) => i.product.id !== id));
    this.products.update((lista) =>
      lista.map((p) => (p.id === id ? { ...p, stock: p.stock + item.quantity } : p)),
    );
    this.confirmacion.set(`Quitaste ${item.product.name} del carrito`);
  }
}
