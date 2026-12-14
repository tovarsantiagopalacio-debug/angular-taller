// ==========================================================
// N01/N02 · TeamCard (app-team-card): tarjeta de equipo.
// Muestra los 4 tipos de binding:
//   {{ }} interpolación · [prop] propiedad · (evento) · [(ngModel)]
// Cada instancia guarda sus propios datos (son independientes).
// ==========================================================
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-team-card',
  styleUrl: './team-card.css',
  templateUrl: './team-card.html',
})
export class TeamCard {
  nombre = 'Los Pixelados';
  escudo = 'escudos/pixelados.svg';
  cupos = 2;
  apodo = '';

  inscribirme(): void {
    this.cupos = this.cupos - 1;
  }
}
