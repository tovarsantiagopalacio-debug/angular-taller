// Pruebas de los laboratorios de los capítulos 1 a 3.
import { TestBed } from '@angular/core/testing';
import { Mision } from './dashboard/mision';
import { LabGaleria } from './galeria/lab-galeria';

describe('Laboratorios', () => {
  it('Galería: votar en la tarjeta del medio no cambia las otras', async () => {
    const f = TestBed.createComponent(LabGaleria);
    await f.whenStable();
    const libros = (f.nativeElement as HTMLElement).querySelectorAll('app-tarjeta-libro');
    expect(libros.length).toBe(3);
    (libros[1].querySelector('button') as HTMLButtonElement).click();
    await f.whenStable();
    expect(libros[0].textContent).toContain('Votos: 0');
    expect(libros[1].textContent).toContain('Votos: 1');
    expect(libros[2].textContent).toContain('Votos: 0');
  });

  it('Dashboard: Asignar se habilita al escribir, suma y limpia; pánico pinta rojo', async () => {
    const f = TestBed.createComponent(Mision);
    await f.whenStable();
    const el = f.nativeElement as HTMLElement;
    const asignar = el.querySelector('.btn-principal') as HTMLButtonElement;
    expect(asignar.disabled).toBe(true);

    const input = el.querySelector('input') as HTMLInputElement;
    input.value = 'Sonda a Europa';
    input.dispatchEvent(new Event('input'));
    await f.whenStable();
    expect(asignar.disabled).toBe(false);
    // El hijo con model('') quedó sincronizado con el padre.
    const inputs = el.querySelectorAll('input');
    expect((inputs[1] as HTMLInputElement).value).toBe('Sonda a Europa');

    asignar.click();
    await f.whenStable();
    expect(el.textContent).toContain('Misiones asignadas: 1');
    expect(input.value).toBe('');

    (el.querySelector('.panico') as HTMLButtonElement).click();
    await f.whenStable();
    expect(el.querySelector('.panel')!.classList).toContain('alerta-roja');
  });
});
