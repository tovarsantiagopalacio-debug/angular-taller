// ==========================================================
// PanelArbitro · ruta protegida /arbitro.
// Solo se ve si arbitroGuard deja pasar. Implementa ConCambios
// para que cambiosSinGuardarGuard pregunte antes de salir.
// ==========================================================
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EQUIPOS } from '../arena-u/datos';
import { ConCambios } from './guards';
import { Sesion } from './sesion';

interface Resultado {
  local: string;
  visita: string;
  golesLocal: number;
  golesVisita: number;
}

@Component({
  imports: [FormsModule],
  selector: 'app-panel-arbitro',
  templateUrl: './panel-arbitro.html',
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2, p { margin: 0; }
    .marcador { display: grid; gap: var(--esp-2); grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }
  `,
})
export class PanelArbitro implements ConCambios {
  protected readonly sesion = inject(Sesion);
  private readonly router = inject(Router);

  protected readonly equipos = EQUIPOS.map((e) => e.nombre);
  protected readonly local = signal(this.equipos[0]);
  protected readonly visita = signal(this.equipos[1]);
  protected readonly golesLocal = signal(0);
  protected readonly golesVisita = signal(0);
  protected readonly resultados = signal<Resultado[]>([]);

  protected readonly mismoEquipo = computed(() => this.local() === this.visita());
  private readonly tocado = signal(false);

  tieneCambios(): boolean {
    return this.tocado();
  }

  protected marcarCambio(): void {
    this.tocado.set(true);
  }

  protected guardar(): void {
    if (this.mismoEquipo()) return;
    this.resultados.update((lista) => [
      { local: this.local(), visita: this.visita(), golesLocal: this.golesLocal(), golesVisita: this.golesVisita() },
      ...lista,
    ]);
    this.golesLocal.set(0);
    this.golesVisita.set(0);
    this.tocado.set(false);
  }

  protected salir(): void {
    this.sesion.salir();
    this.router.navigateByUrl('/inicio');
  }
}
