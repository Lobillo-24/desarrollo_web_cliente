const API = "https://fakestoreapi.com";

// Devuelve todos los productos
export const getProductos = () => {
  return fetch(API + "/products").then((response) => {
    if (!response.ok) {
      throw new Error("Error " + response.status);
    }
    return response.json();
  });
};

// Devuelve un producto por su id
export const getProducto = (id) => {
  return fetch(API + "/products/" + id).then((response) => {
    if (!response.ok) {
      throw new Error("Error " + response.status);
    }
    return response.json();
  });
};

// Devuelve la lista de categorías
export const getCategorias = () => {
  return fetch(API + "/products/categories").then((response) => {
    if (!response.ok) {
      throw new Error("Error " + response.status);
    }
    return response.json();
  });
};
