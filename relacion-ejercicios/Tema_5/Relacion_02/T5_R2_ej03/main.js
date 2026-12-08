// Imagen del puzle (400x400). Cada ficha enseña su trozo con background-position
const IMAGEN = "https://picsum.photos/id/1025/400/400";

// El tablero es un array de 16 posiciones: los números del 1 al 15 y el 0 es el hueco
let tablero = [];
let movimientos = 0;

// Devuelve true si las posiciones a y b están pegadas (arriba, abajo, izquierda o derecha)
const sonVecinas = (a, b) => {
  const filaA = Math.floor(a / 4);
  const colA = a % 4;
  const filaB = Math.floor(b / 4);
  const colB = b % 4;
  const distancia = Math.abs(filaA - filaB) + Math.abs(colA - colB);
  return distancia === 1;
};

// Cambia de sitio la ficha de la posición indicada con el hueco
const mover = (posicion) => {
  const posHueco = tablero.indexOf(0);
  tablero[posHueco] = tablero[posicion];
  tablero[posicion] = 0;
};

// Desordena haciendo movimientos válidos al azar (así siempre tiene solución)
const desordenar = () => {
  tablero = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];
  for (let i = 0; i < 300; i++) {
    const posHueco = tablero.indexOf(0);
    // Busco las fichas que se pueden mover
    const posibles = [];
    for (let j = 0; j < 16; j++) {
      if (sonVecinas(j, posHueco)) {
        posibles.push(j);
      }
    }
    const elegida = posibles[Math.floor(Math.random() * posibles.length)];
    mover(elegida);
  }
};

// Está resuelto si los números van del 1 al 15 y el hueco al final
const estaResuelto = () => {
  for (let i = 0; i < 15; i++) {
    if (tablero[i] !== i + 1) {
      return false;
    }
  }
  return true;
};

// Pinta las 16 casillas con el DOM a partir del array
const pintar = () => {
  const divTablero = document.getElementById("tablero");
  divTablero.innerHTML = "";

  tablero.forEach((numero, posicion) => {
    const casilla = document.createElement("div");
    casilla.classList.add("casilla");

    if (numero === 0) {
      casilla.classList.add("hueco");
    } else {
      // La ficha número N es el trozo N de la imagen: calculo su fila y columna
      const fila = Math.floor((numero - 1) / 4);
      const columna = (numero - 1) % 4;
      casilla.style.backgroundImage = "url(" + IMAGEN + ")";
      casilla.style.backgroundPosition = -columna * 100 + "px " + -fila * 100 + "px";
      casilla.addEventListener("click", () => pulsarCasilla(posicion));
    }

    divTablero.appendChild(casilla);
  });

  document.getElementById("movimientos").textContent = movimientos;
};

// Al pulsar una ficha: si está al lado del hueco se mueve y se comprueba si se ha ganado
const pulsarCasilla = (posicion) => {
  if (estaResuelto()) {
    return;
  }
  if (sonVecinas(posicion, tablero.indexOf(0))) {
    mover(posicion);
    movimientos++;
    pintar();
    if (estaResuelto()) {
      document.getElementById("mensaje").textContent = "¡Puzle resuelto en " + movimientos + " movimientos!";
    }
  }
};

// Empieza una partida nueva
const nuevaPartida = () => {
  movimientos = 0;
  document.getElementById("mensaje").textContent = "";
  desordenar();
  pintar();
};

(function () {
  console.log("ejecutando main.js");
  document.getElementById("modelo").src = IMAGEN;
  document.getElementById("btnNueva").addEventListener("click", nuevaPartida);
  nuevaPartida();
})();
