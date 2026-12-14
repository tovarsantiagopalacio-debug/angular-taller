// ==========================================================
// N05 · Misión E09 · TeamStats (app-team-stats).
// Victoria = 3 puntos, empate = 1. Puntos, jugados e invicto
// son computed: se derivan de ganados/empates/perdidos.
// ==========================================================
import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-team-stats',
  styleUrl: './team-stats.css',
  templateUrl: './team-stats.html',
})
export class TeamStats {
  readonly equipo = 'Lag Cero';

  readonly ganados = signal(0);
  readonly empates = signal(0);
  readonly perdidos = signal(0);

  readonly puntos = computed(() => this.ganados() * 3 + this.empates() * 1);
  readonly jugados = computed(() => this.ganados() + this.empates() + this.perdidos());
  readonly invicto = computed(() => this.perdidos() === 0);

  reiniciar(): void {
    this.ganados.set(0);
    this.empates.set(0);
    this.perdidos.set(0);
  }
}
