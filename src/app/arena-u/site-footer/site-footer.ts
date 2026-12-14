// N01 · Pie de página de Arena U (selector app-site-footer).
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-site-footer',
  template: `
    <footer>
      <p>{{ club }} · {{ universidad }}</p>
      <p class="texto-suave">Datos ficticios del caso de la guía «Forjadores de Interfaces».</p>
    </footer>
  `,
  styles: `
    footer {
      border-top: 1px solid var(--borde);
      padding-top: var(--esp-2);
      font-size: 0.875rem;
    }
    p { margin: 0; }
  `,
})
export class SiteFooter {
  protected readonly club = 'Club Pixel';
  protected readonly universidad = 'Universidad Altamira';
}
