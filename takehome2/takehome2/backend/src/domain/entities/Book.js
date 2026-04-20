// Domain Entity: Book
export class Book {
  constructor(
    id,
    title,
    author,
    isbn,
    totalCopies,
    availableCopies = totalCopies,
    category,
    publishedYear,
    createdAt = new Date(),
    updatedAt = new Date()
  ) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.totalCopies = totalCopies;
    this.availableCopies = availableCopies;
    this.category = category;
    this.publishedYear = publishedYear;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  isAvailable() {
    return this.availableCopies > 0;
  }

  decreaseAvailableCopies() {
    if (this.availableCopies > 0) {
      this.availableCopies--;
      this.updatedAt = new Date();
    }
  }

  increaseAvailableCopies() {
    if (this.availableCopies < this.totalCopies) {
      this.availableCopies++;
      this.updatedAt = new Date();
    }
  }
}
