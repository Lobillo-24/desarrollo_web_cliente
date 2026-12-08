import { CrearCookie, LeerCookie, BorrarCookie } from "./cookies.js";

// Muestra un mensaje y todas las cookies actuales
const mostrar = (mensaje) => {
  document.getElementById("resultado").textContent = mensaje;
  document.getElementById("todas").textContent = document.cookie;
};

// Asocia los tres botones a las tres funciones
const prepararBotones = () => {
  const identificador = document.getElementById("identificador");
  const valor = document.getElementById("valor");
  const minutos = document.getElementById("minutos");

  document.getElementById("btnCrear").addEventListener("click", () => {
    let fecha = null;
    if (minutos.value !== "") {
      fecha = new Date(Date.now() + Number(minutos.value) * 60 * 1000);
    }
    CrearCookie(identificador.value, valor.value, fecha);
    mostrar("Cookie creada");
  });

  document.getElementById("btnLeer").addEventListener("click", () => {
    mostrar("Valor: " + LeerCookie(identificador.value));
  });

  document.getElementById("btnBorrar").addEventListener("click", () => {
    BorrarCookie(identificador.value);
    mostrar("Cookie borrada");
  });
};

(function () {
  console.log("ejecutando main.js");
  prepararBotones();
  mostrar("");
})();
