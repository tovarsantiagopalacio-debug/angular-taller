// ==========================================================
// N03 · Misión E09 · TeamDetail (app-team-detail).
// Detalle de Byte Club: máximo 4 jugadores, roles con @switch.
// ==========================================================
import { Component } from '@angular/core';
import { Jugador, Rol } from '../datos';

@Component({
  imports: [],
  selector: 'app-team-detail',
  styleUrl: './team-detail.css',
  templateUrl: './team-detail.html',
})
export class TeamDetail {
  readonly equipo = 'Byte Club';
  readonly maximo = 4;

  jugadores: Jugador[] = [
    { id: 1, apodo: 'Nova', rol: 'capitan' },
    { id: 2, apodo: 'Kilo', rol: 'titular' },
    { id: 3, apodo: 'Ping', rol: 'suplente' },
  ];

  private siguienteId = 4;

  unirme(rol: Rol = 'titular'): void {
    this.jugadores = [
      ...this.jugadores,
      { id: this.siguienteId, apodo: `Jugador ${this.siguienteId}`, rol },
    ];
    this.siguienteId = this.siguienteId + 1;
  }

  salir(id: number): void {
    this.jugadores = this.jugadores.filter((j) => j.id !== id);
  }

  vaciar(): void {
    this.jugadores = [];
  }
}
