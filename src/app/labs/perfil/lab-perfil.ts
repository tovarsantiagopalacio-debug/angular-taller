// Capítulo 1 · página del laboratorio: tres etiquetas de la misma clase.
import { Component } from '@angular/core';
import { TarjetaPerfil } from './tarjeta-perfil';

@Component({
  imports: [TarjetaPerfil],
  selector: 'app-lab-perfil',
  template: `
    <h1>Capítulo 1 · Tarjeta de perfil</h1>
    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> un componente se declara una vez y se usa muchas veces.</p>
      <ul>
        <li>Los dos pasos para usar un componente: importar la clase y ponerla en <code>imports: []</code> (si falta: NG8001 «is not a known element»).</li>
        <li>Los tres contadores son independientes: cada etiqueta crea un objeto nuevo con su propio <code>signal</code>.</li>
        <li>Estilos encapsulados: la clase <code>.nombre</code> existe aquí (naranja) y en la tarjeta (azul) y no se estorban.</li>
      </ul>
    </div>
    <p class="nombre">Equipo de desarrollo</p>
    <div class="rejilla">
      <app-tarjeta-perfil />
      <app-tarjeta-perfil />
      <app-tarjeta-perfil />
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1 { margin: 0; }
    .nombre { margin: 0; font-weight: 700; color: #8a4b00; }
  `,
})
export class LabPerfil {}
