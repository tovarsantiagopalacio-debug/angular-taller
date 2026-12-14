# Correcciones

| Fecha | Qué pasó | Por qué | Regla para la próxima |
|---|---|---|---|
| 2026-12-13 | Las pruebas de localStorage fallaron en Node 26: `localStorage` llega sin definir | En Node 25+ el global existe solo con `--localstorage-file`; el entorno de pruebas no lo reemplaza | En specs que usen localStorage, poner un localStorage en memoria al inicio; en el código, leer con guardia `typeof localStorage` |
