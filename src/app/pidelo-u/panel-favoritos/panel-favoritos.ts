// Nivel 02 · misión: el panel lee lista y cuantos, y cambia el estado solo con marcar() y limpiar().
import { Component, inject } from '@angular/core';
import { Catalogo } from '../servicios/catalogo';
import { Favoritos } from '../servicios/favoritos';

@Component({
  selector: 'app-panel-favoritos',
  templateUrl: './panel-favoritos.html',
})
export class PanelFavoritos {
  protected readonly favoritos = inject(Favoritos);
  protected readonly productos = inject(Catalogo).todos();

  protected esFavorito(id: number): boolean {
    return this.favoritos.lista().includes(id);
  }
}
