// El carrito es un array de { producto, unidades } guardado en localStorage.
// Se guarda uno por usuario: la clave es "carrito_" + usuario
let clave = "carrito";

// Indica de qué usuario es el carrito
export const setUsuarioCarrito = (usuario) => {
  clave = "carrito_" + usuario;
};

// Lee el carrito (si no hay, array vacío)
export const getCarrito = () => {
  return JSON.parse(localStorage.getItem(clave)) || [];
};

// Guarda el carrito
const guardar = (carrito) => {
  localStorage.setItem(clave, JSON.stringify(carrito));
};

// Añade un producto: si ya está suma una unidad, si no lo mete con 1
export const carritoAnadir = (producto) => {
  const carrito = getCarrito();
  const linea = carrito.find((item) => item.producto.id === producto.id);
  if (linea) {
    linea.unidades++;
  } else {
    carrito.push({ producto: producto, unidades: 1 });
  }
  guardar(carrito);
};

// Suma una unidad
export const carritoSumar = (id) => {
  const carrito = getCarrito();
  const linea = carrito.find((item) => item.producto.id === id);
  linea.unidades++;
  guardar(carrito);
};

// Resta una unidad; si llega a 0 se quita
export const carritoRestar = (id) => {
  let carrito = getCarrito();
  const linea = carrito.find((item) => item.producto.id === id);
  linea.unidades--;
  if (linea.unidades === 0) {
    carrito = carrito.filter((item) => item.producto.id !== id);
  }
  guardar(carrito);
};

// Quita el producto entero
export const carritoEliminar = (id) => {
  const carrito = getCarrito().filter((item) => item.producto.id !== id);
  guardar(carrito);
};

// Vacía el carrito
export const carritoVaciar = () => {
  guardar([]);
};

// Número total de unidades
export const carritoUnidades = () => {
  let total = 0;
  getCarrito().forEach((item) => (total += item.unidades));
  return total;
};

// Precio total (precio x unidades)
export const carritoTotal = () => {
  let total = 0;
  getCarrito().forEach((item) => (total += item.producto.price * item.unidades));
  return total;
};
