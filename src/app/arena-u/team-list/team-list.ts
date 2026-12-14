// ==========================================================
// N03 · TeamList (app-team-list): ejemplo de control de flujo.
// @if / @else · @for con track y @empty · @switch con @default
// ==========================================================
import { Component } from '@angular/core';
import { CUPOS_MAX, EQUIPOS, Equipo, Estado } from '../datos';

@Component({
  imports: [],
  selector: 'app-team-list',
  styleUrl: './team-list.css',
  templateUrl: './team-list.html',
})
export class TeamList {
  cuposMax = CUPOS_MAX;
  estado: Estado = 'en-vivo';
  equipos: Equipo[] = EQUIPOS.slice(0, 2);
  private siguienteId = 100;

  inscribirEquipo(): void {
    this.siguienteId = this.siguienteId + 1;
    this.equipos = [
      ...this.equipos,
      { id: this.siguienteId, nombre: `Equipo ${this.equipos.length + 1}`, escudo: '' },
    ];
  }

  vaciar(): void {
    this.equipos = [];
  }

  llenar(): void {
    const faltan = this.cuposMax - this.equipos.length;
    for (let i = 0; i < faltan; i++) this.inscribirEquipo();
  }

  cambiarEstado(estado: Estado): void {
    this.estado = estado;
  }
}
