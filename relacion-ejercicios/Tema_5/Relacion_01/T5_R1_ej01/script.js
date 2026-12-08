// Añade una línea a la lista de resultados
const mostrarDato = (texto) => {
  const lista = document.getElementById("resultados");
  const li = document.createElement("li");
  li.textContent = texto;
  lista.appendChild(li);
};

// Saca los datos de los enlaces usando solo el DOM
const showNodosA = () => {
  // Recojo todos los <a> del html
  const todosA = document.getElementsByTagName("a");

  // Penúltimo enlace del documento
  const penultimo = todosA[todosA.length - 2];

  // Cuento los enlaces que llevan a google mirando su href
  let contadorGoogle = 0;
  for (let i = 0; i < todosA.length; i++) {
    const direccion = todosA[i].getAttribute("href");
    if (direccion.includes("google.com")) {
      contadorGoogle++;
    }
  }

  // Enlaces del tercer párrafo
  const parrafos = document.getElementsByTagName("p");
  const enlacesTercero = parrafos[2].getElementsByTagName("a");

  mostrarDato("Número de enlaces de la página: " + todosA.length);
  mostrarDato("Dirección del penúltimo enlace: " + penultimo.getAttribute("href"));
  mostrarDato("Número de enlaces a Google: " + contadorGoogle);
  mostrarDato("Número de enlaces del tercer párrafo: " + enlacesTercero.length);
};

(function () {
  console.log("ejecutando script.js");
  showNodosA();
})();
