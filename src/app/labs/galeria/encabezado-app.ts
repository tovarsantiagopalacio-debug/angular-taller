import { Component } from '@angular/core';

@Component({
  selector: 'app-encabezado-app',
  template: `<header class="titulo"><h2>Biblioteca del grupo</h2></header>`,
  styles: `
    .titulo { padding: var(--esp-2); border-radius: 12px; background: var(--marca); color: #fff; }
    h2 { margin: 0; }
  `,
})
export class EncabezadoApp {}
