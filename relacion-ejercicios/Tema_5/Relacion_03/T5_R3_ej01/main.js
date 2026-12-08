let decimas = 0; // tiempo en décimas de segundo
let intervalo = null; // id del setInterval (null = parado)

// Pone un 0 delante si el número es de una cifra
const dosCifras = (numero) => {
  if (numero < 10) {
    return "0" + numero;
  }
  return "" + numero;
};

// Muestra el tiempo con formato mm:ss.d
const pintarTiempo = () => {
  const minutos = Math.floor(decimas / 600);
  const segundos = Math.floor(decimas / 10) % 60;
  const decima = decimas % 10;
  document.getElementById("tiempo").textContent = dosCifras(minutos) + ":" + dosCifras(segundos) + "." + decima;
};

// Arranca el intervalo (solo si no estaba ya en marcha)
const start = () => {
  if (intervalo === null) {
    intervalo = setInterval(() => {
      decimas++;
      pintarTiempo();
    }, 100);
  }
};

// Para el intervalo
const stop = () => {
  clearInterval(intervalo);
  intervalo = null;
};

// Para y vuelve a 0
const reset = () => {
  stop();
  decimas = 0;
  pintarTiempo();
};

(function () {
  console.log("ejecutando main.js");
  document.getElementById("btnStart").addEventListener("click", start);
  document.getElementById("btnStop").addEventListener("click", stop);
  document.getElementById("btnReset").addEventListener("click", reset);
  pintarTiempo();
})();
