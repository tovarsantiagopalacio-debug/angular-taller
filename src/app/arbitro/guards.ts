// ==========================================================
// Guards: funciones que «atrapan» la navegación antes de que pase.
//
// arbitroGuard (CanActivateFn)
//   Antes de ENTRAR a /arbitro pregunta a la Sesion. Si no es
//   árbitro, no deja pasar: devuelve un UrlTree que redirige a
//   /ingreso y guarda en ?volver= a dónde quería ir.
//
// cambiosSinGuardarGuard (CanDeactivateFn)
//   Antes de SALIR del panel, si hay un resultado escrito sin
//   guardar, pide confirmación.
// ==========================================================
import { inject } from '@angular/core';
import { CanActivateFn, CanDeactivateFn, Router } from '@angular/router';
import { Sesion } from './sesion';

export const arbitroGuard: CanActivateFn = (_route, state) => {
  const sesion = inject(Sesion);
  const router = inject(Router);

  if (sesion.esArbitro()) {
    return true;
  }
  return router.createUrlTree(['/ingreso'], { queryParams: { volver: state.url } });
};

// Cualquier componente que diga si tiene cambios sin guardar.
export interface ConCambios {
  tieneCambios(): boolean;
}

export const cambiosSinGuardarGuard: CanDeactivateFn<ConCambios> = (componente) =>
  componente.tieneCambios()
    ? confirm('Tienes un resultado sin guardar. ¿Salir de todas formas?')
    : true;
