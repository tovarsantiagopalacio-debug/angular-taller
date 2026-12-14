// ==========================================================
// Capítulo 3 · ejercicio avanzado: hijo que expone model('').
// El padre lo usa con [(valor)]="mision" y queda sincronizado.
// Dentro, [(ngModel)] conecta el <input> con el model.
// ==========================================================
import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-campo-mision',
  template: `
    <label class="campo">
      <span>Nombre de la misión</span>
      <input type="text" [(ngModel)]="valor" placeholder="Ej.: Sonda a Europa" />
    </label>
  `,
})
export class CampoMision {
  readonly valor = model('');
}
