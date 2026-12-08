import { Book } from "./Book.js";
import { BookList } from "./BookList.js";

// La lista con la que trabaja toda la página
const miLista = new BookList();

// Comprueba un texto con una expresión regular (la función de Sergio)
const validaExpresionRegular = (scadena, sexpresion) => {
  const expR = new RegExp(sexpresion);
  return expR.test(scadena);
};

// Devuelve el título de un libro, o "-" si no hay libro
const tituloDe = (libro) => {
  if (libro === null) {
    return "-";
  }
  return libro.title;
};

// Vuelve a pintar el estado y la lista entera a partir de miLista
const pintar = () => {
  document.getElementById("leidos").textContent = miLista.leidos;
  document.getElementById("noLeidos").textContent = miLista.noLeidos;
  document.getElementById("actual").textContent = tituloDe(miLista.actual);
  document.getElementById("siguiente").textContent = tituloDe(miLista.siguiente);
  document.getElementById("ultimo").textContent = tituloDe(miLista.ultimo);

  const lista = document.getElementById("listaLibros");
  lista.innerHTML = "";

  miLista.books.forEach((libro) => {
    const li = document.createElement("li");
    li.textContent = libro.title + " - " + libro.author + " (" + libro.genre + ") - " + libro.fechaTexto();
    if (libro.read) {
      li.classList.add("leido");
    }
    lista.appendChild(li);
  });
};

// Valida los 3 campos cada vez que se escribe y activa o desactiva el botón
const validarFormulario = () => {
  const titulo = document.getElementById("titulo");
  const genero = document.getElementById("genero");
  const autor = document.getElementById("autor");

  // Título: al menos 1 carácter que no sea espacio
  const tituloOk = validaExpresionRegular(titulo.value, "\\S+");
  // Género y autor: solo letras (con tildes y ñ) y espacios, mínimo 3
  const generoOk = validaExpresionRegular(genero.value, "^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]{3,}$");
  const autorOk = validaExpresionRegular(autor.value, "^[a-zA-ZáéíóúÁÉÍÓÚñÑ. ]{3,}$");

  // Marco en rojo los campos que están mal
  titulo.classList.toggle("error", !tituloOk);
  genero.classList.toggle("error", !generoOk);
  autor.classList.toggle("error", !autorOk);

  let mensaje = "";
  if (!generoOk) {
    mensaje += "El género solo puede tener letras (mínimo 3). ";
  }
  if (!autorOk) {
    mensaje += "El autor solo puede tener letras (mínimo 3).";
  }
  document.getElementById("errores").textContent = mensaje;

  document.getElementById("btnAnadir").disabled = !(tituloOk && generoOk && autorOk);
};

// Al enviar el formulario creo el libro, lo añado y repinto
const anadirLibro = (event) => {
  // Evito que el formulario recargue la página
  event.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const genero = document.getElementById("genero").value.trim();
  const autor = document.getElementById("autor").value.trim();

  miLista.add(new Book(titulo, genero, autor));

  // Vacío el formulario y vuelvo a desactivar el botón
  document.getElementById("formLibro").reset();
  document.getElementById("btnAnadir").disabled = true;

  pintar();
};

// Al pulsar el botón termino el libro actual
const terminarLibro = () => {
  const ok = miLista.finishCurrentBook();
  if (!ok) {
    alert("No estás leyendo ningún libro");
  }
  pintar();
};

(function () {
  console.log("ejecutando main.js");

  // Unos libros de ejemplo para probar
  miLista.add(new Book("El Hobbit", "Fantasía", "J.R.R. Tolkien"));
  miLista.add(new Book("Dune", "Ciencia ficción", "Frank Herbert"));
  miLista.add(new Book("Don Quijote", "Novela", "Miguel de Cervantes"));

  document.getElementById("formLibro").addEventListener("input", validarFormulario);
  document.getElementById("formLibro").addEventListener("submit", anadirLibro);
  document.getElementById("btnTerminar").addEventListener("click", terminarLibro);

  pintar();
})();
