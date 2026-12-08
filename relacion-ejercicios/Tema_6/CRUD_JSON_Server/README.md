# CRUD con JSON Server

CRUD de videojuegos (crear, listar, editar y borrar) con JSON Server y JavaScript modular (import/export).

## Cómo arrancarlo

1. Instalar dependencias (en PowerShell usar `npm.cmd`):
   ```
   npm.cmd install
   ```
2. Arrancar JSON Server (API en http://localhost:3000/videojuegos):
   ```
   npm.cmd run server
   ```
3. Abrir `index.html` con Live Server.

## Estructura

- `db.json`: la "base de datos" de JSON Server.
- `js/api.js`: las peticiones fetch (GET, POST, PUT, DELETE).
- `js/vista.js`: pintar la tabla y manejar el formulario con el DOM.
- `js/main.js`: une las dos partes y asocia los eventos.
