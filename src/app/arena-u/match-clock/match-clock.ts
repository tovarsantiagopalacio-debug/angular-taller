// ==========================================================
// N04 · Misión E09 · MatchClock (app-match-clock).
// Reloj de partido de 5 minutos (300 s) hecho con signals.
// El tic de cada segundo lo dispara un effect con onCleanup
// (patrón del nivel 6): si se pausa, el intervalo se limpia.
// ==========================================================
import { Component, effect, signal } from '@angular/core';

const DURACION = 300;

@Component({
  imports: [],
  selector: 'app-match-clock',
  styleUrl: './match-clock.css',
  templateUrl: './match-clock.html',
})
export class MatchClock {
  readonly segundos = signal(DURACION);
  readonly corriendo = signal(false);
  readonly pausas = signal(0);

  constructor() {
    effect((onCleanup) => {
      if (!this.corriendo()) return;
      const id = setInterval(() => this.tic(), 1000);
      onCleanup(() => clearInterval(id));
    });
  }

  iniciar(): void {
    if (this.segundos() > 0) this.corriendo.set(true);
  }

  pausar(): void {
    this.corriendo.set(false);
    this.pausas.update((p) => p + 1);
  }

  tic(): void {
    this.segundos.update((s) => Math.max(s - 1, 0));
    if (this.segundos() === 0) this.corriendo.set(false);
  }

  reiniciar(): void {
    this.corriendo.set(false);
    this.segundos.set(DURACION);
    this.pausas.set(0);
  }
}
