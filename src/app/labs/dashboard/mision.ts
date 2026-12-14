// ==========================================================
// Capítulo 3 · Reto final: Dashboard espacial.
//   mision   signal('')     → [(ngModel)] / [(valor)] (dos vías)
//   contador signal(0)     → interpolación
//   alarma   signal(false) → [class.alerta-roja]
// Sin document.querySelector(): todo es binding.
// ==========================================================
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CampoMision } from './campo-mision';

@Component({
  imports: [FormsModule, CampoMision],
  selector: 'app-mision',
  templateUrl: './mision.html',
  styleUrl: './mision.css',
})
export class Mision {
  protected readonly mision = signal('');
  protected readonly contador = signal(0);
  protected readonly alarma = signal(false);
  protected readonly ultima = signal('');

  asignar(): void {
    this.ultima.set(this.mision().trim());
    this.contador.update((n) => n + 1);
    this.mision.set('');
  }

  panico(): void {
    this.alarma.update((a) => !a);
  }
}
