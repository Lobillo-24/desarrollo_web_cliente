// Cada clic en el botón suma 1 al número del div
const prepararContador = () => {
  const divContador = document.getElementById("contador");
  let contador = 0;

  document.getElementById("btnSumar").addEventListener("click", () => {
    contador++;
    divContador.textContent = contador;
  });
};

(function () {
  console.log("ejecutando main.js");
  prepararContador();
})();
