// Nivel 01 · misión: Avisos, los avisos de la cafetería.
import { Service } from '@angular/core';

@Service()
export class Avisos {
  private readonly lista: string[] = [
    'Hoy hay arepa de choclo',
    'El jugo de mora va con 2x1 después de las 4:00 p. m.',
  ];

  todos(): string[] {
    return this.lista;
  }
}
