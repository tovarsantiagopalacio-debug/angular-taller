// ==========================================================
// Inicio: portada del trabajo con el mapa guía → sección.
// ==========================================================
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SECCIONES } from '../../secciones';

@Component({
  imports: [RouterLink],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly secciones = SECCIONES;
}
