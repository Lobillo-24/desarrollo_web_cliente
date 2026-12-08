import { getJuegos, crearJuego, editarJuego, borrarJuego } from "./api.js";
import { mostrarMensaje, pintarTabla, leerFormulario, rellenarFormulario, limpiarFormulario } from "./vista.js";

// Pide los juegos a la API y los pinta
const cargar = async () => {
  try {
    const juegos = await getJuegos();
    pintarTabla(juegos, rellenarFormulario, borrar);
  } catch (error) {
    mostrarMensaje(error.message + ". ¿Has arrancado JSON Server (npm.cmd run server)?", true);
  }
};

// Si el formulario tiene id edita; si no, crea uno nuevo
const guardar = async (event) => {
  event.preventDefault();
  const id = document.getElementById("idJuego").value;
  const juego = leerFormulario();

  try {
    if (id === "") {
      await crearJuego(juego);
      mostrarMensaje("Videojuego añadido", false);
    } else {
      await editarJuego(id, juego);
      mostrarMensaje("Videojuego modificado", false);
    }
    limpiarFormulario();
    cargar();
  } catch (error) {
    mostrarMensaje(error.message, true);
  }
};

// Pide confirmación y borra
const borrar = async (juego) => {
  if (!confirm("¿Borrar " + juego.titulo + "?")) {
    return;
  }
  try {
    await borrarJuego(juego.id);
    mostrarMensaje("Videojuego borrado", false);
    cargar();
  } catch (error) {
    mostrarMensaje(error.message, true);
  }
};

(function () {
  console.log("ejecutando main.js");
  document.getElementById("formJuego").addEventListener("submit", guardar);
  document.getElementById("btnCancelar").addEventListener("click", limpiarFormulario);
  cargar();
})();
