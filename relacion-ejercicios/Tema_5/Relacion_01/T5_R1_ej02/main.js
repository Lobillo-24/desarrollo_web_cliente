const personas = [
  { codigo: 1, dni: "4455544X", Nombre: "Juan López López", edad: 18 },
  { codigo: 2, dni: "7778888X", Nombre: "Luis Mateo López", edad: 25 },
  { codigo: 3, dni: "6654545M", Nombre: "Pedro Guitierrez López", edad: 41 },
  { codigo: 4, dni: "9998897X", Nombre: "María Guitierrez López", edad: 32 },
];

// Crea una celda (th o td) con su texto
const crearCelda = (tipo, texto) => {
  const celda = document.createElement(tipo);
  celda.textContent = texto;
  return celda;
};

// Genera la tabla con los datos de las personas usando el DOM
const mostrarPersonas = () => {
  const contenedor = document.getElementById("contenedor");
  const tabla = document.createElement("table");

  // Fila de cabecera
  const cabecera = document.createElement("tr");
  cabecera.appendChild(crearCelda("th", "Código"));
  cabecera.appendChild(crearCelda("th", "DNI"));
  cabecera.appendChild(crearCelda("th", "Nombre"));
  cabecera.appendChild(crearCelda("th", "Edad"));
  tabla.appendChild(cabecera);

  // Una fila por cada persona
  personas.forEach((persona) => {
    const fila = document.createElement("tr");
    fila.appendChild(crearCelda("td", persona.codigo));
    fila.appendChild(crearCelda("td", persona.dni));
    fila.appendChild(crearCelda("td", persona.Nombre));
    fila.appendChild(crearCelda("td", persona.edad));
    tabla.appendChild(fila);
  });

  contenedor.appendChild(tabla);
};

(function () {
  console.log("ejecutando main.js");
  mostrarPersonas();
})();
