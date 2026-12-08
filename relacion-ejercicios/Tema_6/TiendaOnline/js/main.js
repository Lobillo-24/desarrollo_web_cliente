import { getProductos, getProducto, getCategorias } from "./api.js";
import { nuevaPregunta, login, getSesion, logout } from "./login.js";
import {
  setUsuarioCarrito, getCarrito, carritoAnadir, carritoSumar, carritoRestar,
  carritoEliminar, carritoVaciar, carritoUnidades, carritoTotal,
} from "./carrito.js";

const PRODUCTOS_POR_PAGINA = 8;

let productos = []; // todos los productos de la API
let pagina = 1; // página que se está viendo
let resultadoLogin = 0; // respuesta correcta de la pregunta anti-bot del login
let resultadoPedido = 0; // respuesta correcta de la pregunta anti-bot del pedido

// ---------- VISTAS (SPA: se ocultan y se muestran secciones, sin recargar) ----------

// Muestra solo la vista indicada
const mostrarVista = (idVista) => {
  const vistas = document.querySelectorAll(".vista");
  vistas.forEach((vista) => vista.classList.add("oculto"));
  document.getElementById(idVista).classList.remove("oculto");
};

// Mensaje flotante unos segundos
const avisar = (texto) => {
  const aviso = document.getElementById("aviso");
  aviso.textContent = texto;
  aviso.classList.remove("oculto");
  setTimeout(() => aviso.classList.add("oculto"), 1500);
};

// Actualiza el número del botón del carrito
const actualizarContador = () => {
  document.getElementById("contadorCarrito").textContent = carritoUnidades();
};

// ---------- LOGIN ----------

const mostrarLogin = () => {
  document.getElementById("menu").classList.add("oculto");
  resultadoLogin = nuevaPregunta("preguntaLogin");
  mostrarVista("vistaLogin");
};

const enviarLogin = (event) => {
  event.preventDefault();
  const usuario = document.getElementById("loginUsuario").value.trim();
  const password = document.getElementById("loginPassword").value;
  const respuesta = Number(document.getElementById("respuestaLogin").value);
  const error = document.getElementById("errorLogin");

  // Primero la comprobación anti-bot
  if (respuesta !== resultadoLogin) {
    error.textContent = "La respuesta anti-bot no es correcta";
    resultadoLogin = nuevaPregunta("preguntaLogin");
    return;
  }

  login(usuario, password)
    .then(() => {
      error.textContent = "";
      document.getElementById("formLogin").reset();
      entrarTienda();
    })
    .catch((e) => {
      error.textContent = e.message === "Failed to fetch" ? "No se puede conectar con JSON Server (npm.cmd run server)" : e.message;
      resultadoLogin = nuevaPregunta("preguntaLogin");
    });
};

const salir = () => {
  logout();
  mostrarLogin();
};

// ---------- LISTADO ----------

// Aplica la categoría y el orden elegidos y devuelve un array nuevo
const productosFiltrados = () => {
  const categoria = document.getElementById("filtroCategoria").value;
  const orden = document.getElementById("orden").value;

  const lista = productos.filter((p) => categoria === "" || p.category === categoria);

  if (orden === "precioAsc") {
    lista.sort((a, b) => a.price - b.price);
  } else if (orden === "precioDesc") {
    lista.sort((a, b) => b.price - a.price);
  } else if (orden === "nombreAsc") {
    lista.sort((a, b) => a.title.localeCompare(b.title));
  } else if (orden === "nombreDesc") {
    lista.sort((a, b) => b.title.localeCompare(a.title));
  }
  return lista;
};

// Crea la tarjeta de un producto (nombre, imagen y precio)
const crearTarjeta = (producto) => {
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  const imagen = document.createElement("img");
  imagen.src = producto.image;
  imagen.alt = producto.title;
  imagen.addEventListener("click", () => verDetalle(producto.id));

  const titulo = document.createElement("h3");
  titulo.textContent = producto.title;
  titulo.addEventListener("click", () => verDetalle(producto.id));

  const precio = document.createElement("p");
  precio.textContent = producto.price + " €";
  precio.classList.add("precio");

  const boton = document.createElement("button");
  boton.textContent = "Añadir al carrito";
  boton.addEventListener("click", () => {
    carritoAnadir(producto);
    actualizarContador();
    avisar("Añadido al carrito");
  });

  tarjeta.appendChild(imagen);
  tarjeta.appendChild(titulo);
  tarjeta.appendChild(precio);
  tarjeta.appendChild(boton);
  return tarjeta;
};

// Pinta solo los 8 productos de la página actual
const pintarProductos = () => {
  const lista = productosFiltrados();
  const totalPaginas = Math.max(1, Math.ceil(lista.length / PRODUCTOS_POR_PAGINA));
  if (pagina > totalPaginas) {
    pagina = totalPaginas;
  }

  const inicio = (pagina - 1) * PRODUCTOS_POR_PAGINA;
  const trozo = lista.slice(inicio, inicio + PRODUCTOS_POR_PAGINA);

  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";
  trozo.forEach((producto) => contenedor.appendChild(crearTarjeta(producto)));

  document.getElementById("infoPagina").textContent = "Página " + pagina + " de " + totalPaginas;
  document.getElementById("btnAnterior").disabled = pagina === 1;
  document.getElementById("btnSiguiente").disabled = pagina === totalPaginas;
};

// Cambia de página enseñando un mensaje de carga
const cambiarPagina = (cambio) => {
  const mensaje = document.getElementById("mensajeCarga");
  mensaje.textContent = "Cargando productos...";
  setTimeout(() => {
    pagina += cambio;
    pintarProductos();
    mensaje.textContent = "";
    window.scrollTo(0, 0);
  }, 300);
};

// Rellena el select con las categorías de la API
const cargarCategorias = () => {
  getCategorias()
    .then((categorias) => {
      const select = document.getElementById("filtroCategoria");
      categorias.forEach((categoria) => {
        const opcion = document.createElement("option");
        opcion.value = categoria;
        opcion.textContent = categoria;
        select.appendChild(opcion);
      });
    })
    .catch((error) => console.error("Error categorías: " + error));
};

// Descarga los productos una vez y los pinta
const cargarProductos = () => {
  const mensaje = document.getElementById("mensajeCarga");
  mensaje.textContent = "Cargando productos...";
  getProductos()
    .then((datos) => {
      productos = datos;
      mensaje.textContent = "";
      pintarProductos();
    })
    .catch((error) => {
      mensaje.textContent = "Error al cargar los productos (" + error.message + ")";
    });
};

const verTienda = () => {
  mostrarVista("vistaTienda");
};

// ---------- DETALLE ----------

// Pide el producto a la API y enseña todos sus datos
const verDetalle = (id) => {
  mostrarVista("vistaDetalle");
  const detalle = document.getElementById("detalle");
  detalle.textContent = "Cargando...";

  getProducto(id)
    .then((producto) => {
      detalle.innerHTML = `
        <img src="${producto.image}" alt="${producto.title}">
        <div>
          <h2>${producto.title}</h2>
          <p><strong>Categoría:</strong> ${producto.category}</p>
          <p>${producto.description}</p>
          <p><strong>Valoración:</strong> ${producto.rating.rate} / 5 (${producto.rating.count} opiniones)</p>
          <p class="precio">${producto.price} €</p>
          <button id="btnComprarDetalle">Añadir al carrito</button>
        </div>`;
      document.getElementById("btnComprarDetalle").addEventListener("click", () => {
        carritoAnadir(producto);
        actualizarContador();
        avisar("Añadido al carrito");
      });
    })
    .catch((error) => {
      detalle.textContent = "Error al cargar el producto (" + error.message + ")";
    });
};

// ---------- CARRITO ----------

// Pinta el carrito leyendo siempre de localStorage
const pintarCarrito = () => {
  const carrito = getCarrito();
  const contenedor = document.getElementById("carrito");
  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.textContent = "El carrito está vacío";
    document.getElementById("zonaPedido").classList.add("oculto");
  } else {
    document.getElementById("zonaPedido").classList.remove("oculto");
  }

  carrito.forEach((item) => {
    const linea = document.createElement("div");
    linea.classList.add("lineaCarrito");

    const imagen = document.createElement("img");
    imagen.src = item.producto.image;

    const nombre = document.createElement("span");
    nombre.classList.add("nombre");
    nombre.textContent = item.producto.title;

    const menos = document.createElement("button");
    menos.textContent = "-";
    menos.addEventListener("click", () => {
      carritoRestar(item.producto.id);
      refrescarCarrito();
    });

    const unidades = document.createElement("span");
    unidades.textContent = item.unidades;

    const mas = document.createElement("button");
    mas.textContent = "+";
    mas.addEventListener("click", () => {
      carritoSumar(item.producto.id);
      refrescarCarrito();
    });

    const subtotal = document.createElement("span");
    subtotal.textContent = (item.producto.price * item.unidades).toFixed(2) + " €";

    const eliminar = document.createElement("button");
    eliminar.textContent = "Eliminar";
    eliminar.addEventListener("click", () => {
      carritoEliminar(item.producto.id);
      refrescarCarrito();
    });

    linea.appendChild(imagen);
    linea.appendChild(nombre);
    linea.appendChild(menos);
    linea.appendChild(unidades);
    linea.appendChild(mas);
    linea.appendChild(subtotal);
    linea.appendChild(eliminar);
    contenedor.appendChild(linea);
  });

  document.getElementById("totalCarrito").textContent = "Total: " + carritoTotal().toFixed(2) + " €";
};

// Repinta el carrito y el contador
const refrescarCarrito = () => {
  pintarCarrito();
  actualizarContador();
};

const verCarrito = () => {
  document.getElementById("mensajePedido").textContent = "";
  resultadoPedido = nuevaPregunta("preguntaPedido");
  refrescarCarrito();
  mostrarVista("vistaCarrito");
};

// Finaliza el pedido (simulado) tras la pregunta anti-bot
const finalizarPedido = () => {
  const respuesta = Number(document.getElementById("respuestaPedido").value);
  const mensaje = document.getElementById("mensajePedido");

  if (respuesta !== resultadoPedido) {
    mensaje.textContent = "La respuesta anti-bot no es correcta";
    mensaje.className = "error";
    resultadoPedido = nuevaPregunta("preguntaPedido");
    return;
  }

  const total = carritoTotal().toFixed(2);
  carritoVaciar();
  refrescarCarrito();
  document.getElementById("respuestaPedido").value = "";
  mensaje.className = "";
  mensaje.textContent = "¡Pedido realizado! Total pagado: " + total + " €. Gracias por tu compra.";
};

// ---------- INICIO ----------

// Se ejecuta cuando hay sesión: prepara el carrito del usuario y carga la tienda
const entrarTienda = () => {
  const sesion = getSesion();
  setUsuarioCarrito(sesion.usuario);
  document.getElementById("usuarioActual").textContent = "Hola, " + sesion.nombre;
  document.getElementById("menu").classList.remove("oculto");
  actualizarContador();
  pagina = 1;
  if (productos.length === 0) {
    cargarProductos();
  } else {
    pintarProductos();
  }
  verTienda();
};

const prepararEventos = () => {
  document.getElementById("formLogin").addEventListener("submit", enviarLogin);
  document.getElementById("btnLogout").addEventListener("click", salir);
  document.getElementById("btnVerTienda").addEventListener("click", verTienda);
  document.getElementById("btnVerCarrito").addEventListener("click", verCarrito);
  document.getElementById("btnVolver").addEventListener("click", verTienda);
  document.getElementById("btnAnterior").addEventListener("click", () => cambiarPagina(-1));
  document.getElementById("btnSiguiente").addEventListener("click", () => cambiarPagina(1));
  document.getElementById("btnFinalizar").addEventListener("click", finalizarPedido);
  document.getElementById("btnVaciar").addEventListener("click", () => {
    carritoVaciar();
    refrescarCarrito();
  });
  // Al cambiar filtro u orden vuelvo a la página 1
  document.getElementById("filtroCategoria").addEventListener("change", () => {
    pagina = 1;
    pintarProductos();
  });
  document.getElementById("orden").addEventListener("change", () => {
    pagina = 1;
    pintarProductos();
  });
};

const main = () => {
  console.log("ejecutando main.js");
  prepararEventos();
  cargarCategorias();

  // Si hay token en la sesión entra directamente; si no, login
  if (getSesion() !== null) {
    entrarTienda();
  } else {
    mostrarLogin();
  }
};

document.addEventListener("DOMContentLoaded", main);
