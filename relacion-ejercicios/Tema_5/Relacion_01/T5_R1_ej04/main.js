import { arrArticulos } from "./modulos/articulos.mjs";

// Enlaza el estilos.css creando un <link> en el <head>
const cargarEstilos = () => {
  const enlace = document.createElement("link");
  enlace.rel = "stylesheet";
  enlace.href = "estilos.css";
  document.head.appendChild(enlace);
};

// Crea la tarjeta de un artículo y le pone sus clases del css
const crearArticulo = (articulo) => {
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  const imagen = document.createElement("img");
  imagen.src = articulo.image;
  imagen.alt = articulo.title;

  const titulo = document.createElement("h3");
  titulo.textContent = articulo.title;
  titulo.classList.add("tarjeta-titulo");

  const categoria = document.createElement("p");
  categoria.textContent = articulo.category;
  categoria.classList.add("tarjeta-categoria");

  const precio = document.createElement("p");
  precio.textContent = articulo.price + " €";
  precio.classList.add("tarjeta-precio");

  tarjeta.appendChild(imagen);
  tarjeta.appendChild(titulo);
  tarjeta.appendChild(categoria);
  tarjeta.appendChild(precio);

  return tarjeta;
};

// Pinta todos los artículos y aplica las clases al título y al contenedor
const mostrarArticulos = () => {
  const contenedor = document.getElementById("articulos");
  contenedor.classList.add("lista-articulos");

  document.querySelector("h1").classList.add("titulo-pagina");

  arrArticulos.forEach((articulo) => {
    contenedor.appendChild(crearArticulo(articulo));
  });
};

(function () {
  console.log("ejecutando main.js");
  cargarEstilos();
  mostrarArticulos();
})();
