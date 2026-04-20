import { Book } from '../../../domain/entities/Book.js';
import { db } from '../../../infrastructure/database/inMemoryDb.js';
import logger from '../../../infrastructure/logger.js';

export class CreateBookUseCase {
  execute(title, author, isbn, totalCopies, category, publishedYear) {
    try {
      if (!title || !author || !isbn || !totalCopies || !category) {
        throw new Error('Title, author, ISBN, total copies, and category are required');
      }

      // Check if ISBN already exists
      if (db.findBookByIsbn(isbn)) {
        throw new Error('Book with this ISBN already exists');
      }

      const book = new Book(null, title, author, isbn, totalCopies, totalCopies, category, publishedYear);
      const savedBook = db.createBook(book);

      logger.info('Book created', {
        bookId: savedBook.id,
        title: savedBook.title,
        author: savedBook.author,
        isbn: savedBook.isbn
      });

      return savedBook;
    } catch (error) {
      logger.error('Failed to create book', { error: error.message });
      throw error;
    }
  }
}

export class GetBookUseCase {
  execute(bookId) {
    try {
      const book = db.findBookById(bookId);
      if (!book) {
        throw new Error('Book not found');
      }
      logger.debug('Book retrieved', { bookId });
      return book;
    } catch (error) {
      logger.error('Failed to retrieve book', { error: error.message, bookId });
      throw error;
    }
  }
}

export class UpdateBookUseCase {
  execute(bookId, updates) {
    try {
      const book = db.findBookById(bookId);
      if (!book) {
        throw new Error('Book not found');
      }

      // Don't allow updating availableCopies directly
      const { availableCopies, ...safeUpdates } = updates;

      const updatedBook = db.updateBook(bookId, safeUpdates);
      logger.info('Book updated', { bookId, updates: safeUpdates });
      return updatedBook;
    } catch (error) {
      logger.error('Failed to update book', { error: error.message, bookId });
      throw error;
    }
  }
}

export class DeleteBookUseCase {
  execute(bookId) {
    try {
      const book = db.findBookById(bookId);
      if (!book) {
        throw new Error('Book not found');
      }

      db.deleteBook(bookId);
      logger.info('Book deleted', { bookId, title: book.title });
      return { message: 'Book deleted successfully' };
    } catch (error) {
      logger.error('Failed to delete book', { error: error.message, bookId });
      throw error;
    }
  }
}

export class SearchBooksUseCase {
  execute(query) {
    try {
      if (!query || query.trim().length === 0) {
        throw new Error('Search query cannot be empty');
      }

      const results = db.searchBooks(query);
      logger.debug('Books searched', { query, resultCount: results.length });
      return results;
    } catch (error) {
      logger.error('Failed to search books', { error: error.message, query });
      throw error;
    }
  }
}

export class GetAllBooksUseCase {
  execute() {
    try {
      const books = db.getAllBooks();
      logger.debug('All books retrieved', { count: books.length });
      return books;
    } catch (error) {
      logger.error('Failed to retrieve all books', { error: error.message });
      throw error;
    }
  }
}

export const createBookUseCase = new CreateBookUseCase();
export const getBookUseCase = new GetBookUseCase();
export const updateBookUseCase = new UpdateBookUseCase();
export const deleteBookUseCase = new DeleteBookUseCase();
export const searchBooksUseCase = new SearchBooksUseCase();
export const getAllBooksUseCase = new GetAllBooksUseCase();
