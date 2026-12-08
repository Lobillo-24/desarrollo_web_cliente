// Cada producto es un objeto { nombre, comprado }. Se guarda en localStorage
let productos = JSON.parse(localStorage.getItem("listaCompra")) || [];

// Guarda la lista en localStorage
const guardar = () => {
  localStorage.setItem("listaCompra", JSON.stringify(productos));
};

// Vuelve a pintar toda la lista
const pintar = () => {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";
  let pendientes = 0;

  productos.forEach((producto, posicion) => {
    const li = document.createElement("li");

    // Al pulsar el nombre se marca o desmarca como comprado
    const nombre = document.createElement("span");
    nombre.textContent = producto.nombre;
    if (producto.comprado) {
      nombre.classList.add("comprado");
    } else {
      pendientes++;
    }
    nombre.addEventListener("click", () => {
      producto.comprado = !producto.comprado;
      guardar();
      pintar();
    });

    const borrar = document.createElement("button");
    borrar.textContent = "X";
    borrar.addEventListener("click", () => {
      productos.splice(posicion, 1);
      guardar();
      pintar();
    });

    li.appendChild(nombre);
    li.appendChild(borrar);
    lista.appendChild(li);
  });

  document.getElementById("pendientes").textContent = pendientes;
};

// Añade el producto del input si no está vacío
const anadir = (event) => {
  event.preventDefault();
  const input = document.getElementById("producto");
  const texto = input.value.trim();
  if (texto !== "") {
    productos.push({ nombre: texto, comprado: false });
    guardar();
    pintar();
  }
  input.value = "";
};

// Quita de la lista los productos comprados
const borrarComprados = () => {
  productos = productos.filter((producto) => !producto.comprado);
  guardar();
  pintar();
};

(function () {
  console.log("ejecutando main.js");
  document.getElementById("formProducto").addEventListener("submit", anadir);
  document.getElementById("btnBorrarComprados").addEventListener("click", borrarComprados);
  pintar();
})();
