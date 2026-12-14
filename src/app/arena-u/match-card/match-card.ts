// ==========================================================
// Reto final · Arena U 1.0 · MatchCard (app-match-card).
// Reúne las 6 piezas del cuaderno en un solo componente:
//   N01 componente propio      N02 escudos [alt], (click), ngModel
//   N03 @for/@empty, @switch   N04 goles con set/update
//   N05 ganador y diferencia   N06 historial guardado con effect
// ==========================================================
import { Component, computed, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { guardar, leer } from '../almacen';
import { EQUIPOS, Equipo, Estado } from '../datos';

interface Resultado {
  id: number;
  local: string;
  visita: string;
  golesLocal: number;
  golesVisita: number;
}

type Lado = 'local' | 'visita';

const CLAVE = 'arena-u:historial';

@Component({
  imports: [FormsModule],
  selector: 'app-match-card',
  styleUrl: './match-card.css',
  templateUrl: './match-card.html',
})
export class MatchCard {
  readonly equipos = EQUIPOS;

  readonly localId = signal(EQUIPOS[0].id);
  readonly visitaId = signal(EQUIPOS[1].id);
  readonly local = computed(() => this.buscar(this.localId()));
  readonly visita = computed(() => this.buscar(this.visitaId()));
  readonly mismosEquipos = computed(() => this.localId() === this.visitaId());

  readonly estado = signal<Estado>('programado');
  readonly golesLocal = signal(0);
  readonly golesVisita = signal(0);

  readonly diferencia = computed(() => Math.abs(this.golesLocal() - this.golesVisita()));
  readonly ganador = computed(() => {
    if (this.golesLocal() > this.golesVisita()) return this.local().nombre;
    if (this.golesVisita() > this.golesLocal()) return this.visita().nombre;
    return null;
  });

  readonly historial = signal<Resultado[]>(leer<Resultado[]>(CLAVE, []));

  constructor() {
    effect(() => guardar(CLAVE, this.historial()));
  }

  private buscar(id: number): Equipo {
    return this.equipos.find((e) => e.id === Number(id)) ?? this.equipos[0];
  }

  iniciar(): void {
    if (this.mismosEquipos()) return;
    this.estado.set('en-vivo');
  }

  gol(lado: Lado): void {
    (lado === 'local' ? this.golesLocal : this.golesVisita).update((g) => g + 1);
  }

  finalizar(): void {
    this.estado.set('finalizado');
    const resultado: Resultado = {
      id: Date.now(),
      local: this.local().nombre,
      visita: this.visita().nombre,
      golesLocal: this.golesLocal(),
      golesVisita: this.golesVisita(),
    };
    this.historial.update((lista) => [resultado, ...lista]);
  }

  nuevoPartido(): void {
    this.golesLocal.set(0);
    this.golesVisita.set(0);
    this.estado.set('programado');
  }

  borrarHistorial(): void {
    this.historial.set([]);
  }
}
