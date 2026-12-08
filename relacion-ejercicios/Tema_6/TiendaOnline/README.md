# Proyecto Tienda Online

Tienda hecha con JavaScript sin frameworks. Los productos salen de https://fakestoreapi.com/ y el login se hace contra JSON Server.

## Cómo arrancarla

1. `npm.cmd install` (en PowerShell)
2. `npm.cmd run server` → JSON Server en http://localhost:3000 (usuarios en `db.json`)
3. Abrir `index.html` con Live Server
4. Entrar con **lobillo / 1234** (o profe / profe)

## Qué hace

| Requisito | Dónde |
|---|---|
| Login contra JSON Server | `js/login.js` (`GET /usuarios?usuario=...`) |
| Seguridad anti-bot | Pregunta de suma aleatoria en el login y al confirmar el pedido |
| Token simulado | `js/login.js`: se genera un token al entrar y se guarda en sessionStorage |
| Listado de productos (nombre, imagen y precio) | `js/main.js` → `pintarProductos` |
| De 8 en 8 con paginación y mensaje de carga | `js/main.js` → `PRODUCTOS_POR_PAGINA`, botones Anterior/Siguiente |
| Listado por categoría | Select relleno con `/products/categories` |
| Ordenar ascendente / descendente | Select de orden por precio y por nombre |
| Carrito | `js/carrito.js` |
| Detalle con todos los datos y botón de comprar | Vista detalle (`/products/:id`) |
| Ver el carrito y finalizar pedido | Vista carrito |
| **Extra:** carrito guardado en local | localStorage (uno por usuario) |
| **Extra:** unidades por artículo sin duplicar | `carritoAnadir` |
| **Extra:** modificar unidades y borrar | Botones + / − / Eliminar |
| **Extra (opcional):** SPA sin recargas | Las vistas se cambian ocultando y mostrando secciones |

No incluye el envío de correo con emailjs.
