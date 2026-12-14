// ==========================================================
// Capítulo 2 · Laboratorio final: la galería completa.
//   LabGaleria
//   ├── EncabezadoApp
//   ├── GaleriaLibros
//   │   ├── TarjetaLibro
//   │   ├── TarjetaLibro
//   │   └── TarjetaLibro
//   └── PiePagina
// ==========================================================
import { Component } from '@angular/core';
import { EncabezadoApp } from './encabezado-app';
import { GaleriaLibros } from './galeria-libros';
import { PiePagina } from './pie-pagina';

@Component({
  imports: [EncabezadoApp, GaleriaLibros, PiePagina],
  selector: 'app-lab-galeria',
  template: `
    <h1>Capítulo 2 · Galería de libros</h1>
    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> decorador, clase, plantilla, estilos, selector y anidamiento.</p>
      <ul>
        <li><code>TarjetaLibro</code> se escribe una vez y se usa tres: vota solo en la del medio y las otras siguen en cero.</li>
        <li><code>esPopular</code> es un <code>computed</code> que se activa desde 10 votos.</li>
        <li><code>&#64;if</code> para el estado, <code>(click)</code> en los botones y <code>[class.agotado]</code> cuando está prestado.</li>
        <li>Encabezado y pie usan la misma clase <code>.titulo</code> con estilos distintos.</li>
      </ul>
    </div>
    <app-encabezado-app />
    <app-galeria-libros />
    <app-pie-pagina />
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1 { margin: 0; }
  `,
})
export class LabGaleria {}
