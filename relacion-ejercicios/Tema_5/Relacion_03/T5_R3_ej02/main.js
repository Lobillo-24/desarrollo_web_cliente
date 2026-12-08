const PALABRAS = ["JAVASCRIPT", "NAVEGADOR", "EVENTO", "FUNCION", "OBJETO", "GRANADA", "PROGRAMA"];
const MAX_FALLOS = 6;

let palabra = "";
let acertadas = []; // letras acertadas
let fallos = 0;

// Pinta la palabra con guiones en las letras que no se han acertado
const pintarPalabra = () => {
  let texto = "";
  for (let i = 0; i < palabra.length; i++) {
    if (acertadas.includes(palabra[i])) {
      texto += palabra[i];
    } else {
      texto += "_";
    }
  }
  document.getElementById("palabra").textContent = texto;
  document.getElementById("fallos").textContent = fallos;
  return texto;
};

// Desactiva todos los botones de letras (fin de partida)
const desactivarLetras = () => {
  const botones = document.querySelectorAll("#letras button");
  botones.forEach((boton) => (boton.disabled = true));
};

// Comprueba la letra pulsada
const probarLetra = (letra, boton) => {
  boton.disabled = true;

  if (palabra.includes(letra)) {
    acertadas.push(letra);
  } else {
    fallos++;
  }

  const texto = pintarPalabra();

  if (!texto.includes("_")) {
    document.getElementById("mensaje").textContent = "¡Has ganado!";
    desactivarLetras();
  } else if (fallos === MAX_FALLOS) {
    document.getElementById("mensaje").textContent = "Has perdido. La palabra era " + palabra;
    desactivarLetras();
  }
};

// Crea un botón por cada letra del abecedario
const crearLetras = () => {
  const divLetras = document.getElementById("letras");
  divLetras.innerHTML = "";
  const abecedario = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

  for (let i = 0; i < abecedario.length; i++) {
    const boton = document.createElement("button");
    boton.textContent = abecedario[i];
    boton.addEventListener("click", () => probarLetra(abecedario[i], boton));
    divLetras.appendChild(boton);
  }
};

// Elige una palabra al azar y reinicia todo
const nuevaPartida = () => {
  palabra = PALABRAS[Math.floor(Math.random() * PALABRAS.length)];
  acertadas = [];
  fallos = 0;
  document.getElementById("mensaje").textContent = "";
  crearLetras();
  pintarPalabra();
};

(function () {
  console.log("ejecutando main.js");
  document.getElementById("btnNueva").addEventListener("click", nuevaPartida);
  nuevaPartida();
})();
