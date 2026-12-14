// Pipe puro: muestra un número como pesos colombianos ($ 189.900).
import { Pipe, PipeTransform } from '@angular/core';

const FORMATO = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

@Pipe({ name: 'cop' })
export class CopPipe implements PipeTransform {
  transform(valor: number): string {
    return FORMATO.format(valor);
  }
}
