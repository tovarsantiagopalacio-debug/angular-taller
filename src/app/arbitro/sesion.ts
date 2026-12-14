// ==========================================================
// Sesion · servicio con el rol de quien usa la app.
// Es una sesión de práctica (en memoria, sin servidor ni
// contraseñas): sirve para mostrar cómo un guard protege rutas.
// ==========================================================
import { Service, computed, signal } from '@angular/core';

export type Rol = 'invitado' | 'arbitro';

@Service()
export class Sesion {
  private readonly rol = signal<Rol>('invitado');

  readonly rolActual = this.rol.asReadonly();
  readonly esArbitro = computed(() => this.rol() === 'arbitro');

  entrarComoArbitro(): void {
    this.rol.set('arbitro');
  }

  salir(): void {
    this.rol.set('invitado');
  }
}
