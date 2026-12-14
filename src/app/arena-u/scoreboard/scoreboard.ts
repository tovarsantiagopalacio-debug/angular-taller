// ==========================================================
// N04 · Scoreboard (app-scoreboard): marcador con signal().
// Buena práctica de la guía: la signal escribible es privada y
// afuera solo se expone la versión de lectura (asReadonly).
// ==========================================================
import { Component, signal } from '@angular/core';

type Lado = 'local' | 'visita';

@Component({
  imports: [],
  selector: 'app-scoreboard',
  styleUrl: './scoreboard.css',
  templateUrl: './scoreboard.html',
})
export class Scoreboard {
  readonly nombreLocal = 'Los Pixelados';
  readonly nombreVisita = 'Byte Club';

  private readonly _local = signal(0);
  private readonly _visita = signal(0);
  readonly local = this._local.asReadonly();
  readonly visita = this._visita.asReadonly();

  readonly enJuego = signal(true);
  readonly mensaje = signal('Partido en juego');
  private readonly goles = signal<Lado[]>([]);

  constructor() {
    // A los 3 s llega un gol "desde afuera": la pantalla se entera sola.
    setTimeout(() => {
      if (this._visita() === 0 && this.goles().length === 0) this.gol('visita');
    }, 3000);
  }

  gol(lado: Lado): void {
    const marcador = lado === 'local' ? this._local : this._visita;
    marcador.update((g) => g + 1);
    this.goles.update((lista) => [...lista, lado]);
    const quien = lado === 'local' ? this.nombreLocal : this.nombreVisita;
    this.mensaje.set(`¡Gol de ${quien}! ${this._local()} – ${this._visita()}`);
  }

  deshacer(): void {
    const ultimo = this.goles().at(-1);
    if (!ultimo) return;
    (ultimo === 'local' ? this._local : this._visita).update((g) => g - 1);
    this.goles.update((lista) => lista.slice(0, -1));
    this.mensaje.set(`Gol anulado. ${this._local()} – ${this._visita()}`);
  }

  terminar(): void {
    this.enJuego.set(false);
    this.mensaje.set(`Final: ${this._local()} – ${this._visita()}`);
  }

  reiniciar(): void {
    this._local.set(0);
    this._visita.set(0);
    this.goles.set([]);
    this.enJuego.set(true);
    this.mensaje.set('Partido en juego');
  }

  hayGoles(): boolean {
    return this.goles().length > 0;
  }
}
