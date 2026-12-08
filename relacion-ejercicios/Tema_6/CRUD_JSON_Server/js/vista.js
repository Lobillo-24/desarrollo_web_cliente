// Muestra un mensaje (verde si va bien, rojo si es error)
export const mostrarMensaje = (texto, esError) => {
  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = texto;
  mensaje.style.color = esError ? "red" : "green";
};

// Pinta la tabla. onEditar y onBorrar son las funciones que se llaman al pulsar los botones
export const pintarTabla = (juegos, onEditar, onBorrar) => {
  const tbody = document.getElementById("tablaJuegos");
  tbody.innerHTML = "";

  juegos.forEach((juego) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `<td>${juego.id}</td>
      <td>${juego.titulo}</td>
      <td>${juego.plataforma}</td>
      <td>${juego.genero}</td>
      <td>${Number(juego.precio).toFixed(2)} €</td>`;

    const acciones = document.createElement("td");

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", () => onEditar(juego));

    const btnBorrar = document.createElement("button");
    btnBorrar.textContent = "Borrar";
    btnBorrar.addEventListener("click", () => onBorrar(juego));

    acciones.appendChild(btnEditar);
    acciones.appendChild(btnBorrar);
    fila.appendChild(acciones);
    tbody.appendChild(fila);
  });
};

// Lee los campos del formulario y devuelve el objeto videojuego
export const leerFormulario = () => {
  return {
    titulo: document.getElementById("titulo").value.trim(),
    plataforma: document.getElementById("plataforma").value.trim(),
    genero: document.getElementById("genero").value.trim(),
    precio: Number(document.getElementById("precio").value),
  };
};

// Rellena el formulario con un videojuego para editarlo
export const rellenarFormulario = (juego) => {
  document.getElementById("idJuego").value = juego.id;
  document.getElementById("titulo").value = juego.titulo;
  document.getElementById("plataforma").value = juego.plataforma;
  document.getElementById("genero").value = juego.genero;
  document.getElementById("precio").value = juego.precio;
  document.getElementById("btnGuardar").textContent = "Guardar cambios";
};

// Vacía el formulario y lo deja en modo "Añadir"
export const limpiarFormulario = () => {
  document.getElementById("formJuego").reset();
  document.getElementById("idJuego").value = "";
  document.getElementById("btnGuardar").textContent = "Añadir";
};
