// Capítulo 2 · GaleriaLibros: la misma TarjetaLibro tres veces en una rejilla.
import { Component } from '@angular/core';
import { TarjetaLibro } from './tarjeta-libro';

@Component({
  imports: [TarjetaLibro],
  selector: 'app-galeria-libros',
  template: `
    <section class="rejilla">
      <app-tarjeta-libro />
      <app-tarjeta-libro />
      <app-tarjeta-libro />
    </section>
  `,
})
export class GaleriaLibros {}
