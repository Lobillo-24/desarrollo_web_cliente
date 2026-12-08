// Dirección de JSON Server
const URL = "http://localhost:3000/videojuegos";

// READ: devuelve todos los videojuegos
export const getJuegos = async () => {
  const respuesta = await fetch(URL);
  if (!respuesta.ok) {
    throw new Error("Error al cargar: " + respuesta.status);
  }
  return await respuesta.json();
};

// CREATE: añade un videojuego nuevo (JSON Server le pone el id)
export const crearJuego = async (juego) => {
  const respuesta = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(juego),
  });
  if (!respuesta.ok) {
    throw new Error("Error al crear: " + respuesta.status);
  }
  return await respuesta.json();
};

// UPDATE: sustituye el videojuego con ese id
export const editarJuego = async (id, juego) => {
  const respuesta = await fetch(URL + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(juego),
  });
  if (!respuesta.ok) {
    throw new Error("Error al editar: " + respuesta.status);
  }
  return await respuesta.json();
};

// DELETE: borra el videojuego con ese id
export const borrarJuego = async (id) => {
  const respuesta = await fetch(URL + "/" + id, { method: "DELETE" });
  if (!respuesta.ok) {
    throw new Error("Error al borrar: " + respuesta.status);
  }
};
