import { getAPICallback } from "../utils/apiAjax.js";

const leerId = () => {
  const parametros = new URLSearchParams(window.location.search);
  const valor = parametros.get("id");
  return valor;
};

const rellenarDetalle = (producto) => {

    const div = document.getElementById("detalle");

    // Crear el título
    const nombre = document.createElement("h3");
    nombre.textContent = producto.title;

    // Imagen
    const imagen = document.createElement("img");
    imagen.src = producto.image;
    imagen.alt = producto.title;

    // Crear el precio
    const precio = document.createElement("p");
    precio.textContent = producto.price + " $";

    div.appendChild(nombre);
    div.appendChild(imagen);
    div.appendChild(precio);

};

const procesandoerror = (error) => {
  document.getElementById("detalle").innerHTML = "Error en petición..";
  console.error("Error en petición..." + error);
};

const main = () => {
  console.log("Ejecutando main mainDetalle ");

  const id = leerId();
  console.log(id);

  getAPICallback(
    "https://fakestoreapi.com/products/" + id,
    rellenarDetalle,
    procesandoerror,
  );
};


document.addEventListener("DOMContentLoaded", main);
