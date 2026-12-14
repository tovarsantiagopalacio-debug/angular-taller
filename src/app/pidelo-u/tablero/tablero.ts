// Nivel 01 · misión: el tablero muestra los avisos que entrega el servicio Avisos.
import { Component, inject } from '@angular/core';
import { Avisos } from '../servicios/avisos';

@Component({
  selector: 'app-tablero',
  templateUrl: './tablero.html',
})
export class Tablero {
  private readonly avisos = inject(Avisos);
  protected readonly lista = this.avisos.todos();
}
