// Nivel 01 · Proyecto y componentes
import { Component } from '@angular/core';
import { TeamCard } from '../team-card/team-card';

@Component({
  imports: [TeamCard],
  selector: 'app-nivel-1',
  template: `
    <h1>Nivel 01 · Del comando al componente</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> la app es un árbol de componentes standalone.</p>
      <ul>
        <li>Proyecto creado con <code>ng new</code>; piezas con <code>ng generate component</code>.</li>
        <li>Cada componente = decorador + selector + plantilla + estilo + clase.</li>
        <li>Para usar uno dentro de otro: <code>import</code> + arreglo <code>imports</code> + su selector.</li>
        <li>Abajo: <code>&lt;app-team-card /&gt;</code> dos veces. Es el mismo bloque reutilizado y cada copia guarda sus propios datos (prueba a inscribirte en una).</li>
      </ul>
    </div>

    <section class="tarjeta">
      <h2>Árbol de componentes de Arena U</h2>
      <ul class="arbol">
        <li><code>app-root</code>
          <ul>
            <li><code>app-arena-u</code>
              <ul>
                <li><code>app-site-header</code> · logo, nombre, torneo</li>
                <li>pestañas de niveles (rutas hijas)</li>
                <li><code>app-team-card</code> ×2 · escudo, apodo, botón inscribir</li>
                <li><code>app-site-footer</code></li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </section>

    <h2>Equipos inscritos</h2>
    <div class="rejilla">
      <app-team-card />
      <app-team-card />
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
    .arbol, .arbol ul { list-style: none; padding-left: var(--esp-3); margin: 0; }
    .arbol { padding-left: 0; }
    .arbol li { position: relative; padding: 4px 0; }
    .arbol ul li::before { content: '└'; position: absolute; left: -18px; color: var(--tinta-suave); }
  `,
})
export class Nivel1 {}
