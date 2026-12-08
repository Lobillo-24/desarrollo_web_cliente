// Todas las recetas tal y como vienen del JSON
let recetas = [];

// Favoritos: array de ids guardado en localStorage
let favoritos = JSON.parse(localStorage.getItem("favoritosRecetas")) || [];

// Carga el JSON con fetch y comprueba que la respuesta es correcta
const cargarRecetas = () => {
  fetch("data/recetas_daw.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error " + response.status);
      }
      return response.json();
    })
    .then((datos) => {
      // Las recetas están dentro de datos.recetas
      recetas = datos.recetas;
      rellenarCategorias();
      actualizar();
    })
    .catch((error) => {
      document.getElementById("estado").textContent = "No se han podido cargar las recetas (" + error.message + ")";
    });
};

// Rellena el select de categorías sacándolas de los datos (sin repetir, con Set)
const rellenarCategorias = () => {
  const categorias = new Set();
  recetas.forEach((receta) => categorias.add(receta.categoria));

  const select = document.getElementById("filtroCategoria");
  categorias.forEach((categoria) => {
    const opcion = document.createElement("option");
    opcion.value = categoria;
    opcion.textContent = categoria;
    select.appendChild(opcion);
  });
};

// Aplica buscador + filtros y devuelve un array nuevo
const filtrarRecetas = () => {
  const texto = document.getElementById("buscador").value.toLowerCase().trim();
  const categoria = document.getElementById("filtroCategoria").value;
  const dificultad = document.getElementById("filtroDificultad").value;
  const soloFavoritos = document.getElementById("soloFavoritos").checked;

  return recetas.filter((receta) => {
    if (!receta.nombre.toLowerCase().includes(texto)) {
      return false;
    }
    if (categoria !== "" && receta.categoria !== categoria) {
      return false;
    }
    if (dificultad !== "" && receta.dificultad !== dificultad) {
      return false;
    }
    if (soloFavoritos && !favoritos.includes(receta.id)) {
      return false;
    }
    return true;
  });
};

// Ordena el array que recibe (ya es una copia porque filter devuelve uno nuevo)
const ordenarRecetas = (lista) => {
  const orden = document.getElementById("orden").value;

  if (orden === "nombre") {
    lista.sort((a, b) => a.nombre.localeCompare(b.nombre));
  } else if (orden === "tiempo") {
    lista.sort((a, b) => a.tiempoTotal - b.tiempoTotal);
  } else if (orden === "valoracion") {
    lista.sort((a, b) => b.valoracion - a.valoracion);
  }
  return lista;
};

// Marca o desmarca una receta como favorita
const cambiarFavorito = (id) => {
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter((fav) => fav !== id);
  } else {
    favoritos.push(id);
  }
  localStorage.setItem("favoritosRecetas", JSON.stringify(favoritos));
  actualizar();
};

// Crea una tarjeta con los datos básicos de la receta
const crearTarjeta = (receta) => {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("tarjeta");

  const fav = document.createElement("button");
  fav.classList.add("favorito");
  fav.textContent = favoritos.includes(receta.id) ? "★" : "☆";
  fav.addEventListener("click", () => cambiarFavorito(receta.id));

  const titulo = document.createElement("h2");
  titulo.textContent = receta.nombre;

  const datos = document.createElement("p");
  datos.innerHTML = `<span class="etiqueta">${receta.categoria}</span>
    <span class="etiqueta">${receta.dificultad}</span>
    <span class="etiqueta">${receta.tiempoTotal} min</span>
    <span class="etiqueta">⭐ ${receta.valoracion}</span>`;

  const descripcion = document.createElement("p");
  descripcion.textContent = receta.descripcion;

  const boton = document.createElement("button");
  boton.textContent = "Ver receta";
  boton.addEventListener("click", () => mostrarDetalle(receta));

  tarjeta.appendChild(fav);
  tarjeta.appendChild(titulo);
  tarjeta.appendChild(datos);
  tarjeta.appendChild(descripcion);
  tarjeta.appendChild(boton);
  return tarjeta;
};

// Borra el listado y lo vuelve a pintar (así no se duplican tarjetas)
const pintarRecetas = (lista) => {
  const contenedor = document.getElementById("recetas");
  contenedor.innerHTML = "";

  if (lista.length === 0) {
    document.getElementById("estado").textContent = "Sin resultados";
    return;
  }

  document.getElementById("estado").textContent = lista.length + " recetas encontradas";
  lista.forEach((receta) => contenedor.appendChild(crearTarjeta(receta)));
};

// Muestra en la ventana modal los ingredientes, pasos, raciones y alérgenos
const mostrarDetalle = (receta) => {
  let ingredientes = "";
  receta.ingredientes.forEach((ing) => {
    ingredientes += `<li>${ing.nombre}: ${ing.cantidad} ${ing.unidad}</li>`;
  });

  let pasos = "";
  receta.pasos.forEach((paso) => {
    pasos += `<li>${paso}</li>`;
  });

  let alergenos = "Ninguno";
  if (receta.alergenos.length > 0) {
    alergenos = receta.alergenos.join(", ");
  }

  document.getElementById("detalle").innerHTML = `
    <h2>${receta.nombre}</h2>
    <p><strong>Raciones:</strong> ${receta.raciones} | <strong>Tiempo:</strong> ${receta.tiempoTotal} min</p>
    <h3>Ingredientes</h3>
    <ul>${ingredientes}</ul>
    <h3>Pasos</h3>
    <ol>${pasos}</ol>
    <p><strong>Alérgenos:</strong> ${alergenos}</p>
    <button id="btnCerrar">Cerrar</button>`;

  document.getElementById("modal").classList.remove("oculto");
  document.getElementById("btnCerrar").addEventListener("click", cerrarDetalle);
};

// Oculta la ventana modal
const cerrarDetalle = () => {
  document.getElementById("modal").classList.add("oculto");
};

// Filtra, ordena y pinta (las tres cosas a la vez)
const actualizar = () => {
  const lista = ordenarRecetas(filtrarRecetas());
  pintarRecetas(lista);
};

// Deja los controles como al principio
const restablecer = () => {
  document.getElementById("buscador").value = "";
  document.getElementById("filtroCategoria").value = "";
  document.getElementById("filtroDificultad").value = "";
  document.getElementById("orden").value = "";
  document.getElementById("soloFavoritos").checked = false;
  actualizar();
};

(function () {
  console.log("ejecutando app.js");
  document.getElementById("buscador").addEventListener("input", actualizar);
  document.getElementById("filtroCategoria").addEventListener("change", actualizar);
  document.getElementById("filtroDificultad").addEventListener("change", actualizar);
  document.getElementById("orden").addEventListener("change", actualizar);
  document.getElementById("soloFavoritos").addEventListener("change", actualizar);
  document.getElementById("btnRestablecer").addEventListener("click", restablecer);

  // Cerrar el detalle pulsando fuera de él
  document.getElementById("modal").addEventListener("click", (event) => {
    if (event.target.id === "modal") {
      cerrarDetalle();
    }
  });

  cargarRecetas();
})();
