// Nivel 03 · ejemplo: el Menú agrega al mismo Carrito que lee el Encabezado.
import { Component, inject } from '@angular/core';
import { Carrito } from '../servicios/carrito';
import { Catalogo } from '../servicios/catalogo';

@Component({
  selector: 'app-menu-con-carrito',
  templateUrl: './menu-con-carrito.html',
})
export class MenuConCarrito {
  protected readonly productos = inject(Catalogo).todos();
  protected readonly carrito = inject(Carrito);
}
