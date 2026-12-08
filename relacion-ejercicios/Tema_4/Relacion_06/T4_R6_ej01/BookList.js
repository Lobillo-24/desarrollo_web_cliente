// Clase BookList: la lista de libros con sus contadores
export class BookList {
  constructor() {
    this.books = [];
    this.leidos = 0;
    this.noLeidos = 0;
    this.actual = null; // libro que estoy leyendo
    this.siguiente = null; // libro que leeré después
    this.ultimo = null; // último libro que terminé
  }

  // Añade un libro a la lista
  add(book) {
    this.books.push(book);
    this.noLeidos++;

    // Si no estoy leyendo ninguno, este pasa a ser el actual
    if (this.actual === null) {
      this.actual = book;
    } else if (this.siguiente === null) {
      // Si ya hay actual pero no siguiente, este es el siguiente
      this.siguiente = book;
    }
  }

  // Termina el libro actual y pasa al siguiente
  finishCurrentBook() {
    // Si no hay libro actual no hay nada que terminar
    if (this.actual === null) {
      return false;
    }

    // 1. Marco el actual como leído con la fecha de hoy
    this.actual.read = true;
    this.actual.readDate = new Date(Date.now());

    // 2. Actualizo los contadores
    this.leidos++;
    this.noLeidos--;

    // 3. El actual pasa a ser el último leído
    this.ultimo = this.actual;

    // 4. El siguiente pasa a ser el actual
    this.actual = this.siguiente;

    // 5. El nuevo siguiente es el primer libro sin leer que no sea el actual
    this.siguiente = null;
    for (let i = 0; i < this.books.length; i++) {
      const libro = this.books[i];
      if (libro.read === false && libro !== this.actual) {
        this.siguiente = libro;
        break;
      }
    }

    return true;
  }
}
