import { Component } from '@angular/core';

@Component({
  selector: 'app-pie-pagina',
  template: `<footer class="titulo">Galería de ejemplo · capítulo 2</footer>`,
  styles: `
    /* Misma clase .titulo que el encabezado, otro estilo: cada componente tiene su burbuja. */
    .titulo { padding: var(--esp-2); color: var(--tinta-suave, #555); border-top: 1px solid var(--borde); }
  `,
})
export class PiePagina {}
