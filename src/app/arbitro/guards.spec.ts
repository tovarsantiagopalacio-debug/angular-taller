// Pruebas de los guards con el router real (RouterTestingHarness).
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { cambiosSinGuardarGuard } from './guards';
import { Sesion } from './sesion';

describe('Guards de /arbitro', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  it('sin sesión, arbitroGuard redirige a /ingreso?volver=/arbitro', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/arbitro');
    expect(TestBed.inject(Router).url).toBe('/ingreso?volver=%2Farbitro');
    expect(harness.routeNativeElement?.textContent).toContain('está protegida por un guard');
  });

  it('como árbitro, deja entrar al panel', async () => {
    TestBed.inject(Sesion).entrarComoArbitro();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/arbitro');
    expect(TestBed.inject(Router).url).toBe('/arbitro');
    expect(harness.routeNativeElement?.textContent).toContain('Panel del árbitro');
  });

  it('al entrar desde /ingreso vuelve a la ruta que pedía', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/arbitro');
    (harness.routeNativeElement!.querySelector('.btn-principal') as HTMLButtonElement).click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/arbitro');
  });

  it('cambiosSinGuardarGuard solo pregunta si hay cambios', () => {
    const confirmar = vi.spyOn(globalThis, 'confirm').mockReturnValue(false);
    const correr = (cambios: boolean) =>
      TestBed.runInInjectionContext(() =>
        cambiosSinGuardarGuard({ tieneCambios: () => cambios }, null!, null!, null!),
      );
    expect(correr(false)).toBe(true);
    expect(confirmar).not.toHaveBeenCalled();
    expect(correr(true)).toBe(false);
    expect(confirmar).toHaveBeenCalledOnce();
    confirmar.mockRestore();
  });
});
