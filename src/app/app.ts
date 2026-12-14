// ==========================================================
// App: componente raíz. Arma el cascarón (menú + contenido) y
// deja que el router pinte cada sección en <router-outlet />.
// ==========================================================
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SECCIONES } from './secciones';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly secciones = SECCIONES.filter((s) => s.lista);
}
