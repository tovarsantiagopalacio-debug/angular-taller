// N01 · Encabezado constante de Arena U (selector app-site-header).
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-site-header',
  styleUrl: './site-header.css',
  templateUrl: './site-header.html',
})
export class SiteHeader {
  protected readonly app = 'Arena U';
  protected readonly lema = 'La app de la Copa Pixel';
  protected readonly torneo = 'Copa Pixel 2026 · 16 cupos';
}
