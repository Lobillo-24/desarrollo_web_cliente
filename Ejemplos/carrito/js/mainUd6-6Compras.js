import { getAPI, getAPICallback } from "../utils/apiAjax.js";
import { carritoAdd, carritoShowMejorado } from "../utils/compras.js";

//utilizamos esta variable donde tendremos todos los
//productos que mostramos
let productos = [];

//pedimos las categorias a la api y las metemos en el select
const cargarCategorias = () => {
  fetch("https://fakestoreapi.com/products/categories")
    .then((response) => response.json())
    .then((categorias) => {
      const select = document.getElementById("selectCategoria");

      categorias.forEach((categoria) => {
        const opcion = document.createElement("option");
        opcion.value = categoria;
        opcion.textContent = categoria;
        select.appendChild(opcion);
      });
    });
};

function filtrarProductos() {
  const categoria = document.getElementById("selectCategoria").value;

  if (categoria === "") {
    showDatos(productos);
    return;
  }

  const productosFiltrados = productos.filter(
    (producto) => producto.category === categoria,
  );

  showDatos(productosFiltrados);
}

export const showDatos = (datos) => {
  const contenedor = document.getElementById("productos");

  contenedor.innerHTML = ``;
  datos.forEach((producto) => {
    /* contenedor.innerHTML += `
                <div class="producto">
                    <img src="${producto.image}" alt="${producto.title}">
                    <h3>${producto.title}</h3>
                    <p>${producto.category}</p>
                    <p class="precio">${producto.price} $</p>
                </div>
            `;*/

    // Crear la tarjeta del producto
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("producto");

    // Crear la imagen
    const imagen = document.createElement("img");
    imagen.src = producto.image;
    imagen.alt = producto.title;

    imagen.addEventListener("click", () => {
      window.location.href = "detalle.html?id=" + producto.id;
    } )

    // Crear el título
    const titulo = document.createElement("h3");
    titulo.textContent = producto.title;

    // Crear la categoría
    const categoria = document.createElement("p");
    categoria.textContent = producto.category;

    // Crear el precio
    const precio = document.createElement("p");
    precio.textContent = producto.price + " $";
    precio.classList.add("precio");

    // Crear el botón de compra
    const botonCompras = document.createElement("button");
    botonCompras.textContent = "Añadir al carrito";
    botonCompras.classList.add("boton-compra");

    // Asociar el evento click al botón
    botonCompras.addEventListener("click", () => {
      carritoAdd(producto);
    });

    // Añadir los elementos a la tarjeta
    tarjeta.appendChild(imagen);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(categoria);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(botonCompras);

    // Añadir la tarjeta al contenedor principal
    contenedor.appendChild(tarjeta);
  });
};

export const procesandoerror = (error) => {
  document.getElementById("productos").innerHTML = "Error en petición..";
  console.error("Error en petición..." + error);
};

export //guardamos todos los productos una sola vez y los pintamos
const guardarProductos = (datos) => {
  productos = datos;
  showDatos(datos);
};

const EjecutaLlamadaAPIRest = () => {
  //opcion 1
  // getAPI devuelve una promesa
  /*getAPI("https://fakestoreapi.com/products").then((datos) => {
    console.log(datos);
    showDatos(datos);
  });*/

  //opcion2
  // getAPICallback, recibe como argumento
  // la función para procesamiento de datos y el error
  getAPICallback(
    "https://fakestoreapi.com/products",
    guardarProductos,
    procesandoerror,
  );
};

/**
 * Asociamos al evento la funcion a ejecutar
 */
const eventoLeer = () => {
  document.getElementById("btnCargarDatos").addEventListener("click", () => {
    alert("Llamando a getAPI.https://fakestoreapi.com/products..");
    EjecutaLlamadaAPIRest();
    carritoShowMejorado();
    

    //getAPI devuelve una promesa
    /*
    getAPI("https://fakestoreapi.com/products").then((datos) => {
      console.log(datos);
      showDatos(datos);
    });*/
  });

  document
    .getElementById("btnBuscar")
    .addEventListener("click", filtrarProductos);
};

const main = () => {
  console.log("Ejecutando main UD6-6 ");
  cargarCategorias();
  eventoLeer();
};

document.addEventListener("DOMContentLoaded", main);
