// ==========================================================
// Nivel 03 · misión: Turno. Pantalla y Caja son componentes
// vecinos (ninguno es padre del otro): los conecta este servicio
// porque ambos reciben la misma instancia con inject(Turno).
// ==========================================================
import { Service, signal } from '@angular/core';

@Service()
export class Turno {
  private readonly numero = signal(1);

  readonly actual = this.numero.asReadonly();

  siguiente(): void {
    this.numero.update((n) => n + 1);
  }
}
