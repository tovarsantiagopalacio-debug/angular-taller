// Nivel 01 · ejemplo: el menú del día pide los productos al servicio Catalogo.
import { Component, inject } from '@angular/core';
import { Catalogo } from '../servicios/catalogo';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
})
export class Menu {
  // inject() va al declarar la propiedad (contexto de inyección), no dentro de un método.
  private readonly catalogo = inject(Catalogo);
  protected readonly productos = this.catalogo.todos();
}
