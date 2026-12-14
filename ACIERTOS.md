# Aciertos

| Fecha | Qué salió bien | Por qué funcionó | Cómo repetirlo |
|---|---|---|---|
| 2026-12-13 | Se confirmó que `@Service()` existe antes de usarlo | Se buscó en los tipos instalados de `@angular/core` en vez de confiar en la guía o en memoria | Ante una API nueva de la guía, verificarla en `node_modules` o en la documentación antes de escribir código |
| 2026-12-13 | Leer las 7 guías y 4 repos en paralelo antes de proponer | Agentes con resumen técnico por fuente, pidiendo explícitamente "entrega" y "rutas/guards" | Para material de curso: pedir a cada lector requisitos de entrega y huecos, no solo temas |
| 2026-12-13 | Antes de hacer público el repo se sacaron los correos del profe y del compañero, y se firmaron los commits con el noreply de GitHub | Se buscaron correos en los archivos y se revisó la identidad de los commits antes del primer push | Antes de publicar: `git grep` de correos y `git log --format=%ae`; los datos privados van en `CLAUDE.local.md` (ignorado) |
