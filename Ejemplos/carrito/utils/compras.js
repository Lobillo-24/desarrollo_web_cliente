export const carritoAdd = (item) => {
  console.log("añadir al carrito", item);
  let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

  // buscamos si el producto ya esta en el carrito (mismo id)
  const articulo = carrito.find((elemento) => elemento.producto.id === item.id);

  // si ya esta, le sumamos una unidad; si no, lo añadimos con 1
  if (articulo) {
    articulo.unidades++;
  } else {
    carrito.push({ producto: item, unidades: 1 });
  }
  sessionStorage.setItem("carrito", JSON.stringify(carrito));
  console.log("carrito", carrito);

  carritoShowMejorado();
};

// funcion para el boton +
// busca el producto por su id, le suma una unidad, guarda y vuelve a pintar
export const carritoSumar = (id) => {
  let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

  const articulo = carrito.find((elemento) => elemento.producto.id === id);
  articulo.unidades++;

  sessionStorage.setItem("carrito", JSON.stringify(carrito));
  carritoShowMejorado();
};

// funcion para el boton -
// resta una unidad y, si llega a 0, quita el producto del carrito
export const carritoRestar = (id) => {
  let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

  const articulo = carrito.find((elemento) => elemento.producto.id === id);
  articulo.unidades--;

  // con filter nos quedamos con todos menos el que tiene 0 unidades
  if (articulo.unidades === 0) {
    carrito = carrito.filter((elemento) => elemento.producto.id !== id);
  }

  sessionStorage.setItem("carrito", JSON.stringify(carrito));
  carritoShowMejorado();
};

export const carritoShow = () => {
  const carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

  console.log("ver carrito", carrito);
  const divCarrito = document.getElementById("Carrido");
  divCarrito.innerHTML = "";
  console.log("carrido", carrito);

  if (carrito.length === 0) {
    return;
  }

  const h2 = document.createElement("H2");
  h2.textContent = `Carrito (${carrito.length} items)`;
  divCarrito.appendChild(h2);

  carrito.forEach((item) => {
    const p = document.createElement("p");
    p.textContent = `${item.name} - ${item.species}`;
    divCarrito.appendChild(p);
  });
};

export const carritoShowMejorado = () => {
  const carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

  const divCarrito = document.getElementById("Carrido");
  divCarrito.innerHTML = "";

  const h2 = document.createElement("h2");
  h2.textContent = `Carrito (${carrito.length})`;
  divCarrito.appendChild(h2);

  if (carrito.length === 0) {
    divCarrito.innerHTML += "<p>El carrito está vacío</p>";
    return;
  }

  let total = 0;

  carrito.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("item-carrito");

    const imagen = document.createElement("img");
    // item es { producto, unidades }, asi que los datos
    // del producto estan dentro de item.producto
    imagen.src = item.producto.image;
    imagen.alt = item.producto.title;

    const p = document.createElement("p");
    // leo de item.producto y mostramos tambien las unidades
    p.textContent = `${item.producto.title} - ${item.producto.price} $ x ${item.unidades}`;

    // Boton +
    const botonSumar = document.createElement("button");
    botonSumar.textContent = "+";
    botonSumar.classList.add("boton-unidades");
    // al pulsar, llamamos a carritoSumar con el id del producto
    botonSumar.addEventListener("click", () => {
      carritoSumar(item.producto.id);
    });

    // Boton -
    const botonRestar = document.createElement("button");
    botonRestar.textContent = "-";
    botonRestar.classList.add("boton-unidades");
    // al pulsar, llamamos a carritoRestar con el id del producto
    botonRestar.addEventListener("click", () => {
      carritoRestar(item.producto.id);
    });

    div.appendChild(imagen);
    div.appendChild(p);
    div.appendChild(botonSumar);
    div.appendChild(botonRestar);
    divCarrito.appendChild(div);

    // el total es precio x unidades (si llevas 3, pagas 3)
    total += item.producto.price * item.unidades;
  });

  const importe = document.createElement("h3");
  importe.textContent = `Total: ${total.toFixed(2)} $`;
  importe.classList.add("total-carrito");

  divCarrito.appendChild(importe);
};