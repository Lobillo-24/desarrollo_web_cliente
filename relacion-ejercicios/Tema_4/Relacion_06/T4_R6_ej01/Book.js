// Clase Book: guarda los datos de un libro
export class Book {
  constructor(title, genre, author) {
    this.title = title;
    this.genre = genre;
    this.author = author;
    // Al crearlo todavía no se ha leído
    this.read = false;
    this.readDate = null;
  }

  // Devuelve la fecha de lectura en texto, o "Pendiente" si no se ha leído
  fechaTexto() {
    if (this.readDate === null) {
      return "Pendiente";
    }
    return this.readDate.toLocaleDateString();
  }
}
