import { CrearCookie, LeerCookie, BorrarCookie } from "../T4_R5_ej04/cookies.js";

// Igual que el ejercicio 1: saluda con el nombre guardado en la cookie
const saludar = () => {
  let nombre = LeerCookie("nombre");
  if (nombre === null) {
    nombre = prompt("¿Cómo te llamas?");
    CrearCookie("nombre", nombre, new Date(Date.now() + 5 * 60 * 1000));
  }
  document.getElementById("saludo").textContent = "Hola, " + nombre;
};

// Aplica a la página los estilos que recibe
const aplicarEstilos = (fondo, parrafo, tamano) => {
  document.body.style.backgroundColor = fondo;
  const parrafos = document.getElementsByTagName("p");
  for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].style.color = parrafo;
    parrafos[i].style.fontSize = tamano;
  }
};

// Si hay cookie de preferencias la lee y la aplica
const cargarPreferencias = () => {
  const preferencias = LeerCookie("preferencias");
  if (preferencias !== null) {
    // Guardo los 3 valores separados por | en una sola cookie
    const partes = preferencias.split("|");
    document.getElementById("colorFondo").value = partes[0];
    document.getElementById("colorParrafo").value = partes[1];
    document.getElementById("tamano").value = partes[2];
    aplicarEstilos(partes[0], partes[1], partes[2]);
  }
};

// Ejercicio 3: la cookie se crea sin fecha (null), así es una cookie de sesión
// y el navegador la borra solo al cerrarse
const guardarPreferencias = () => {
  const fondo = document.getElementById("colorFondo").value;
  const parrafo = document.getElementById("colorParrafo").value;
  const tamano = document.getElementById("tamano").value;

  CrearCookie("preferencias", fondo + "|" + parrafo + "|" + tamano, null);
  aplicarEstilos(fondo, parrafo, tamano);
};

(function () {
  console.log("ejecutando main.js");
  saludar();
  cargarPreferencias();
  document.getElementById("guardar").addEventListener("click", guardarPreferencias);
  document.getElementById("borrar").addEventListener("click", (event) => {
    event.preventDefault();
    BorrarCookie("nombre");
    BorrarCookie("preferencias");
    location.reload();
  });
})();
