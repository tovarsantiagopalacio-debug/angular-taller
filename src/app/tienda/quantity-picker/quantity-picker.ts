// ==========================================================
// QuantityPicker · control editable con model().
// model(1) crea un input que el hijo SÍ puede escribir y un
// output «quantityChange». Por eso el padre usa [(quantity)]
// y los dos quedan sincronizados (binding de dos vías).
// ==========================================================
import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-quantity-picker',
  template: `
    <div class="picker" role="group" aria-label="Cantidad">
      <button type="button" (click)="decrease()" [disabled]="disabled() || quantity() <= 1" aria-label="Quitar uno">−</button>
      <output aria-live="polite">{{ quantity() }}</output>
      <button type="button" (click)="increase()" [disabled]="disabled() || quantity() >= max()" aria-label="Agregar uno">+</button>
    </div>
  `,
  styles: `
    .picker { display: inline-flex; align-items: center; gap: var(--esp-1); }
    button {
      width: 44px; height: 44px;
      border-radius: 50%;
      border: 2px solid var(--marca);
      background: var(--panel);
      color: var(--marca);
      font-size: 1.25rem; font-weight: 700;
      cursor: pointer;
    }
    button:disabled { opacity: 0.4; cursor: not-allowed; }
    output { min-width: 2ch; text-align: center; font-weight: 700; font-size: 1.125rem; }
  `,
})
export class QuantityPicker {
  readonly quantity = model(1);
  readonly max = input(99);
  readonly disabled = input(false);

  increase(): void {
    this.quantity.update((q) => Math.min(this.max(), q + 1));
  }

  // Math.max: la cantidad nunca baja de 1.
  decrease(): void {
    this.quantity.update((q) => Math.max(1, q - 1));
  }
}
