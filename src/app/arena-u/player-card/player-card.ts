// ==========================================================
// N02 · Misión E09 · PlayerCard (app-player-card).
// Nada queda escrito a mano en la plantilla: todo sale de la clase.
// ==========================================================
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-player-card',
  styleUrl: './player-card.css',
  templateUrl: './player-card.html',
})
export class PlayerCard {
  apodo = 'Zeta';
  foto = 'fotos/zeta.svg';
  rol = 'Capitana de Los Pixelados';
  puntos = 120;
  seguidores = 0;
  siguiendo = false;

  seguir(): void {
    this.seguidores = this.seguidores + 1;
    this.siguiendo = true;
  }
}
