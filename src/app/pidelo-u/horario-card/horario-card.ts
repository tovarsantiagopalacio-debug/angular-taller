// ==========================================================
// Nivel 04 · misión: HorarioCard, tarjeta hija.
// Recibe datos del padre con input(): tres obligatorios
// (input.required) y uno opcional con valor por defecto.
// Las entradas se leen con () y el hijo no las cambia.
// ==========================================================
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-horario-card',
  templateUrl: './horario-card.html',
})
export class HorarioCard {
  readonly dia = input.required<string>();
  readonly abre = input.required<string>();
  readonly cierra = input.required<string>();
  readonly especial = input(false);
}
