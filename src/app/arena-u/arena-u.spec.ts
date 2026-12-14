// Pruebas de la lógica de Arena U (Vitest + TestBed).
import { TestBed } from '@angular/core/testing';
import { Favorites } from './favorites/favorites';
import { MatchCard } from './match-card/match-card';
import { MatchClock } from './match-clock/match-clock';
import { TeamStats } from './team-stats/team-stats';

// localStorage en memoria: así la prueba no depende de la versión de
// Node ni del navegador simulado (en Node 25+ puede venir sin definir).
const memoria = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (k: string) => memoria.get(k) ?? null,
    setItem: (k: string, v: string) => memoria.set(k, String(v)),
    removeItem: (k: string) => memoria.delete(k),
    clear: () => memoria.clear(),
  },
});

describe('Arena U', () => {
  beforeEach(() => localStorage.clear());

  it('N05 · TeamStats calcula puntos, jugados e invicto', () => {
    const stats = TestBed.createComponent(TeamStats).componentInstance;
    stats.ganados.set(2);
    stats.empates.set(1);
    expect(stats.puntos()).toBe(7);
    expect(stats.jugados()).toBe(3);
    expect(stats.invicto()).toBe(true);
    stats.perdidos.update((p) => p + 1);
    expect(stats.invicto()).toBe(false);
  });

  it('N04 · MatchClock no baja de 0 y cuenta pausas', () => {
    const reloj = TestBed.createComponent(MatchClock).componentInstance;
    reloj.segundos.set(1);
    reloj.iniciar();
    reloj.tic();
    reloj.tic();
    expect(reloj.segundos()).toBe(0);
    expect(reloj.corriendo()).toBe(false);
    reloj.pausar();
    expect(reloj.pausas()).toBe(1);
  });

  it('N06 · Favorites guarda en localStorage con effect', async () => {
    const fixture = TestBed.createComponent(Favorites);
    fixture.componentInstance.alternar('Byte Club');
    await fixture.whenStable();
    expect(JSON.parse(localStorage.getItem('arena-u:favoritos') ?? '[]')).toEqual(['Byte Club']);
    expect(document.title).toContain('(1)');
    fixture.componentInstance.deshacer();
    expect(fixture.componentInstance.total()).toBe(0);
  });

  it('Reto final · MatchCard calcula ganador y guarda el historial', async () => {
    const fixture = TestBed.createComponent(MatchCard);
    const partido = fixture.componentInstance;
    partido.iniciar();
    partido.gol('local');
    partido.gol('local');
    partido.gol('visita');
    expect(partido.ganador()).toBe('Los Pixelados');
    expect(partido.diferencia()).toBe(1);
    partido.finalizar();
    await fixture.whenStable();
    expect(partido.estado()).toBe('finalizado');
    expect(JSON.parse(localStorage.getItem('arena-u:historial') ?? '[]')).toHaveLength(1);
  });

  it('Reto final · no deja iniciar con el mismo equipo de los dos lados', () => {
    const partido = TestBed.createComponent(MatchCard).componentInstance;
    partido.visitaId.set(partido.localId());
    partido.iniciar();
    expect(partido.estado()).toBe('programado');
  });
});
