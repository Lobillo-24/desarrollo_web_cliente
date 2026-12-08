import { arrArticulos } from "./modulos/articulos.mjs";

// Crea el bloque de un artículo con su imagen, título, categoría y precio
const crearArticulo = (articulo) => {
  const bloque = document.createElement("div");

  const imagen = document.createElement("img");
  imagen.src = articulo.image;
  imagen.alt = articulo.title;
  imagen.width = 100;

  const titulo = document.createElement("h3");
  titulo.textContent = articulo.title;

  const categoria = document.createElement("p");
  categoria.textContent = "Categoría: " + articulo.category;

  const precio = document.createElement("p");
  precio.textContent = "Precio: " + articulo.price + " €";

  bloque.appendChild(imagen);
  bloque.appendChild(titulo);
  bloque.appendChild(categoria);
  bloque.appendChild(precio);

  return bloque;
};

// Recorre todos los artículos y los mete en la página
const mostrarArticulos = () => {
  const contenedor = document.getElementById("articulos");

  arrArticulos.forEach((articulo) => {
    contenedor.appendChild(crearArticulo(articulo));
  });
};

(function () {
  console.log("ejecutando main.js");
  mostrarArticulos();
})();
