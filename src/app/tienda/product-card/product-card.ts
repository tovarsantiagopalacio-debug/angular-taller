// ==========================================================
// ProductCard · presenta y comunica.
//   [product]  input.required<Product>()  → baja del padre (tipado).
//   (buy)      output<Purchase>()         → sube al padre con producto y cantidad.
//   [(quantity)] con el QuantityPicker hijo.
// La tarjeta no cambia el stock ni el carrito: eso lo decide el padre.
// ==========================================================
import { Component, computed, input, output, signal } from '@angular/core';
import { CopPipe } from '../cop.pipe';
import { Product, Purchase } from '../modelos';
import { QuantityPicker } from '../quantity-picker/quantity-picker';

@Component({
  imports: [QuantityPicker, CopPipe],
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly buy = output<Purchase>();

  // Cantidad elegida en esta tarjeta; se sincroniza con el QuantityPicker.
  protected readonly quantity = signal(1);
  protected readonly agotado = computed(() => this.product().stock === 0);
  protected readonly subtotal = computed(() => this.product().price * this.quantity());

  protected comprar(): void {
    this.buy.emit({ product: this.product(), quantity: this.quantity() });
    this.quantity.set(1);
  }
}
