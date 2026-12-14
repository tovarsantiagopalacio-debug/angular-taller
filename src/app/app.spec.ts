import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('crea la app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra el menú con todas las secciones', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const nav = (fixture.nativeElement as HTMLElement).querySelector('nav');
    expect(nav?.textContent).toContain('Inicio');
    expect(nav?.textContent).toContain('Arena U');
    expect(nav?.textContent).toContain('Pídelo U');
    expect(nav?.textContent).toContain('Mini tienda');
    expect(nav?.textContent).toContain('Laboratorios');
    expect(nav?.textContent).toContain('Árbitro');
  });
});
