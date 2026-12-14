// ==========================================================
// Lectura/escritura segura en localStorage (navegador).
// Si no hay localStorage (pruebas, SSR) o el JSON está dañado,
// se usa el valor por defecto en vez de romper la app.
// ==========================================================
export function leer<T>(clave: string, defecto: T): T {
  if (typeof localStorage === 'undefined') return defecto;
  try {
    const crudo = localStorage.getItem(clave);
    return crudo ? (JSON.parse(crudo) as T) : defecto;
  } catch {
    return defecto;
  }
}

export function guardar<T>(clave: string, valor: T): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(clave, JSON.stringify(valor));
}
