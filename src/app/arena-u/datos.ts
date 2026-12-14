// ==========================================================
// Datos del caso Arena U (Copa Pixel 2026 del Club Pixel).
// Son ficticios, tomados de la guía "Forjadores de Interfaces".
// ==========================================================

export type Estado = 'programado' | 'en-vivo' | 'finalizado';
export type Rol = 'capitan' | 'titular' | 'suplente' | 'reserva';

export interface Equipo {
  id: number;
  nombre: string;
  escudo: string;
}

export interface Jugador {
  id: number;
  apodo: string;
  rol: Rol;
}

export const CUPOS_MAX = 16;

export const EQUIPOS: Equipo[] = [
  { id: 1, nombre: 'Los Pixelados', escudo: 'escudos/pixelados.svg' },
  { id: 2, nombre: 'Byte Club', escudo: 'escudos/byte-club.svg' },
  { id: 3, nombre: 'Lag Cero', escudo: 'escudos/lag-cero.svg' },
];
