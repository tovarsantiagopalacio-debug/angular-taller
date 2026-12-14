// ==========================================================
// N05 · Standings (app-standings): cupos del torneo con computed.
// cuposLibres, ocupacion y lleno se recalculan solos cuando
// cambia la signal inscritos; no se guardan aparte.
// ==========================================================
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CUPOS_MAX } from '../datos';

@Component({
  imports: [FormsModule],
  selector: 'app-standings',
  styleUrl: './standings.css',
  templateUrl: './standings.html',
})
export class Standings {
  readonly cuposMax = CUPOS_MAX;
  readonly inscritos = signal(['Los Pixelados', 'Byte Club', 'Lag Cero']);

  readonly cuposLibres = computed(() => this.cuposMax - this.inscritos().length);
  readonly ocupacion = computed(() => Math.round((this.inscritos().length / this.cuposMax) * 100));
  readonly lleno = computed(() => this.cuposLibres() === 0);

  nuevo = '';

  inscribir(nombre: string): void {
    const limpio = nombre.trim() || `Equipo ${this.inscritos().length + 1}`;
    if (this.lleno()) return;
    this.inscritos.update((lista) => [...lista, limpio]);
    this.nuevo = '';
  }

  reiniciar(): void {
    this.inscritos.set(['Los Pixelados', 'Byte Club', 'Lag Cero']);
  }
}
