// Cambia la hoja de estilos de la página por la que se le pasa
const cambiarHoja = (archivo) => {
  console.log(`Cargando la hoja de estilos ${archivo}`);
  document.getElementById("hojaEstilos").href = archivo;
};

const inicializaEventos = () => {
  document.getElementById("temaNormal").addEventListener("click", (event) => {
    event.preventDefault(); // Para que el enlace no recargue la página
    cambiarHoja("normal.css");
  });

  document.getElementById("temaMinimalista").addEventListener("click", (event) => {
    event.preventDefault();
    cambiarHoja("minimalista.css");
  });
};

(function () {
  console.log("ejecutando main.js");
  inicializaEventos();
})();