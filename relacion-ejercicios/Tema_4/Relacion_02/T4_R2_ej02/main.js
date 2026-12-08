const TAMANO_NORMAL = 16;
const TAMANO_MINIMO = 10;
const TAMANO_MAXIMO = 36;

let tamano = TAMANO_NORMAL;

// Pone el tamaño actual al texto
const aplicarTamano = () => {
  document.getElementById("texto").style.fontSize = `${tamano}px`;
  console.log(`Tamaño de fuente: ${tamano}px`);
};

// Aumenta la fuente 2px (hasta el máximo)
const aumentarFuente = () => {
  if (tamano < TAMANO_MAXIMO) {
    tamano = tamano + 2;
  }
  aplicarTamano();
};

// Disminuye la fuente 2px (hasta el mínimo)
const disminuirFuente = () => {
  if (tamano > TAMANO_MINIMO) {
    tamano = tamano - 2;
  }
  aplicarTamano();
};

// Vuelve al tamaño por defecto
const fuenteNormal = () => {
  tamano = TAMANO_NORMAL;
  aplicarTamano();
};

// Alinea el texto justificado
const justificar = () => {
  document.getElementById("texto").style.textAlign = "justify";
};

// Alinea el texto a la izquierda
const alinearIzquierda = () => {
  document.getElementById("texto").style.textAlign = "left";
};

const inicializaEventos = () => {
  document.getElementById("btnAumentar").addEventListener("click", aumentarFuente);
  document.getElementById("btnDisminuir").addEventListener("click", disminuirFuente);
  document.getElementById("btnNormal").addEventListener("click", fuenteNormal);
  document.getElementById("btnJustificar").addEventListener("click", justificar);
  document.getElementById("btnIzquierda").addEventListener("click", alinearIzquierda);
};

(function () {
  console.log("ejecutando main.js");
  aplicarTamano();
  inicializaEventos();
})();