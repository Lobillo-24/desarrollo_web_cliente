import { CrearCookie, LeerCookie, BorrarCookie } from "../T4_R5_ej04/cookies.js";

// Si no hay cookie pide el nombre y la guarda 5 minutos; después saluda
const saludar = () => {
  let nombre = LeerCookie("nombre");

  if (nombre === null) {
    nombre = prompt("¿Cómo te llamas?");
    // La cookie caduca dentro de 5 minutos
    const caducidad = new Date(Date.now() + 5 * 60 * 1000);
    CrearCookie("nombre", nombre, caducidad);
  }

  document.getElementById("saludo").textContent = "Hola, " + nombre;
};

// El enlace borra la cookie y recarga la página para volver a preguntar
const prepararBorrado = () => {
  document.getElementById("borrar").addEventListener("click", (event) => {
    event.preventDefault();
    BorrarCookie("nombre");
    location.reload();
  });
};

(function () {
  console.log("ejecutando main.js");
  saludar();
  prepararBorrado();
})();
