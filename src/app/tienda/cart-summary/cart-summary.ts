// ==========================================================
// CartSummary · muestra lo que le pasa el padre.
//   [items] y [total] → inputs (el dueño del carrito es Tienda).
//   (remove)          → output con el id; el padre lo quita.
// ==========================================================
import { Component, computed, input, output } from '@angular/core';
import { CopPipe } from '../cop.pipe';
import { CartItem } from '../modelos';

@Component({
  imports: [CopPipe],
  selector: 'app-cart-summary',
  template: `
    <aside class="tarjeta pila" aria-labelledby="titulo-carrito">
      <h2 id="titulo-carrito">Carrito</h2>
      <p aria-live="polite">Productos en carrito: <strong>{{ unidades() }}</strong></p>

      <ul class="lista-limpia pila">
        @for (item of items(); track item.product.id) {
          <li class="fila entre">
            <span>{{ item.quantity }} × {{ item.product.name }}</span>
            <span class="fila">
              <strong>{{ item.product.price * item.quantity | cop }}</strong>
              <button class="btn" type="button" (click)="remove.emit(item.product.id)" [attr.aria-label]="'Quitar ' + item.product.name">
                Quitar
              </button>
            </span>
          </li>
        } @empty {
          <li class="texto-suave">El carrito está vacío.</li>
        }
      </ul>

      <p class="total">Total: <strong>{{ total() | cop }}</strong></p>
    </aside>
  `,
  styles: `
    h2, p { margin: 0; }
    .total { font-size: 1.25rem; border-top: 1px solid var(--borde); padding-top: var(--esp-2); }
  `,
})
export class CartSummary {
  readonly items = input.required<CartItem[]>();
  readonly total = input.required<number>();
  readonly remove = output<number>();

  protected readonly unidades = computed(() => this.items().reduce((s, i) => s + i.quantity, 0));
}
