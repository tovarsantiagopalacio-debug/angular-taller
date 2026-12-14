// ==========================================================
// Ingreso · a esta página llega quien intentó abrir /arbitro sin
// permiso (el guard lo redirige aquí con ?volver=/arbitro).
// ==========================================================
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Sesion } from './sesion';

@Component({
  imports: [RouterLink],
  selector: 'app-ingreso',
  template: `
    <h1>Ingreso</h1>

    @if (volver) {
      <p class="aviso" role="alert">
        La ruta <code>{{ volver }}</code> está protegida por un guard: entra como árbitro para verla.
      </p>
    }

    <section class="tarjeta pila">
      @if (sesion.esArbitro()) {
        <p>Ya entraste como <strong>árbitro</strong>.</p>
        <div class="fila">
          <a class="btn btn-principal" routerLink="/arbitro">Ir al panel del árbitro</a>
          <button class="btn" type="button" (click)="sesion.salir()">Salir</button>
        </div>
      } @else {
        <p>Estás como <strong>invitado</strong>. Esta sesión es de práctica: no pide contraseña ni se guarda.</p>
        <button class="btn btn-principal" type="button" (click)="entrar()">Entrar como árbitro</button>
      }
    </section>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> rutas protegidas con guards funcionales.</p>
      <ul>
        <li><code>canActivate: [arbitroGuard]</code> en la ruta <code>/arbitro</code>: si no eres árbitro devuelve un <code>UrlTree</code> que te trae aquí.</li>
        <li>El guard guarda a dónde ibas en <code>?volver=</code> y, al entrar, la app te lleva de vuelta.</li>
        <li><code>canDeactivate: [cambiosSinGuardarGuard]</code> pide confirmación si sales del panel con un resultado sin guardar.</li>
      </ul>
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); max-width: 720px; }
    h1, p { margin: 0; }
    .aviso { padding: var(--esp-2); border-radius: 12px; background: #fff1d6; color: #7a4b00; font-weight: 700; }
  `,
})
export class Ingreso {
  protected readonly sesion = inject(Sesion);
  private readonly router = inject(Router);
  protected readonly volver = inject(ActivatedRoute).snapshot.queryParamMap.get('volver');

  entrar(): void {
    this.sesion.entrarComoArbitro();
    // Solo rutas internas: si ?volver= no empieza por «/», va al panel.
    const interna = this.volver?.startsWith('/') && !this.volver.startsWith('//');
    const destino = interna ? this.volver! : '/arbitro';
    this.router.navigateByUrl(destino);
  }
}
