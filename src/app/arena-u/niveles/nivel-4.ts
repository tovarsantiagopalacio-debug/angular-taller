// Nivel 04 · signal
import { Component } from '@angular/core';
import { MatchClock } from '../match-clock/match-clock';
import { Scoreboard } from '../scoreboard/scoreboard';

@Component({
  imports: [MatchClock, Scoreboard],
  selector: 'app-nivel-4',
  template: `
    <h1>Nivel 04 · signal: el estado que avisa</h1>

    <div class="demuestra">
      <p><strong>Qué demuestra:</strong> una <code>signal</code> guarda un valor y avisa a la pantalla cuando cambia.</p>
      <ul>
        <li>Se lee llamándola: <code>segundos()</code>.</li>
        <li>Se cambia con <code>.set(valor)</code> o <code>.update(v =&gt; v + 1)</code>.</li>
        <li>En el marcador, a los 3 s entra un gol «desde afuera» (un <code>setTimeout</code>) y la pantalla se entera sola.</li>
        <li>Patrón seguro: signal privada + <code>asReadonly()</code> pública.</li>
      </ul>
    </div>

    <div class="rejilla">
      <div class="pila">
        <h2>Misión: reloj del partido</h2>
        <app-match-clock />
      </div>
      <div class="pila">
        <h2>Ejemplo: marcador</h2>
        <app-scoreboard />
      </div>
    </div>
  `,
  styles: `
    :host { display: grid; gap: var(--esp-3); }
    h1, h2 { margin: 0; }
  `,
})
export class Nivel4 {}
