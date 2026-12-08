const SIMBOLOS = ["🍎", "🍌", "🍇", "🍒", "🍉", "🍋", "🥝", "🍍"];

let cartas = []; // array con los 16 símbolos desordenados
let levantadas = []; // posiciones de las cartas levantadas en este turno (máx 2)
let encontradas = []; // posiciones ya emparejadas
let intentos = 0;

// Desordena un array (Fisher-Yates)
const desordenar = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const aux = array[i];
    array[i] = array[j];
    array[j] = aux;
  }
  return array;
};

// Pinta las cartas: boca arriba si están levantadas o encontradas
const pintar = () => {
  const tablero = document.getElementById("tablero");
  tablero.innerHTML = "";

  cartas.forEach((simbolo, posicion) => {
    const carta = document.createElement("div");
    carta.classList.add("carta");

    if (encontradas.includes(posicion)) {
      carta.classList.add("encontrada");
      carta.textContent = simbolo;
    } else if (levantadas.includes(posicion)) {
      carta.classList.add("visible");
      carta.textContent = simbolo;
    } else {
      carta.addEventListener("click", () => levantar(posicion));
    }

    tablero.appendChild(carta);
  });

  document.getElementById("intentos").textContent = intentos;
  document.getElementById("parejas").textContent = encontradas.length / 2;
};

// Levanta una carta; con dos levantadas comprueba si son pareja
const levantar = (posicion) => {
  // Si ya hay dos levantadas esperando a darse la vuelta, no hago nada
  if (levantadas.length === 2) {
    return;
  }

  levantadas.push(posicion);
  // Con la segunda carta cuenta un intento
  if (levantadas.length === 2) {
    intentos++;
  }
  pintar();

  if (levantadas.length === 2) {
    const a = levantadas[0];
    const b = levantadas[1];

    if (cartas[a] === cartas[b]) {
      encontradas.push(a, b);
      levantadas = [];
      pintar();
      if (encontradas.length === cartas.length) {
        document.getElementById("mensaje").textContent = "¡Completado en " + intentos + " intentos!";
      }
    } else {
      // No son pareja: las dejo ver 1 segundo y las vuelvo a tapar
      setTimeout(() => {
        levantadas = [];
        pintar();
      }, 1000);
    }
  }
};

// Reparte las cartas otra vez
const nuevaPartida = () => {
  cartas = desordenar([...SIMBOLOS, ...SIMBOLOS]);
  levantadas = [];
  encontradas = [];
  intentos = 0;
  document.getElementById("mensaje").textContent = "";
  pintar();
};

(function () {
  console.log("ejecutando main.js");
  document.getElementById("btnNueva").addEventListener("click", nuevaPartida);
  nuevaPartida();
})();
