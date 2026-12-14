// Página para cualquier ruta que no existe (comodín '**').
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-no-encontrada',
  template: `
    <section class="tarjeta">
      <h1>Esta página no existe</h1>
      <p>Revisa la dirección o vuelve a la portada para elegir una sección.</p>
      <a class="btn btn-principal" routerLink="/inicio">Volver al inicio</a>
    </section>
  `,
})
export class NoEncontrada {}
