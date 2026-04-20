import { validationResult } from 'express-validator';
import {
  createBookUseCase,
  getBookUseCase,
  updateBookUseCase,
  deleteBookUseCase,
  searchBooksUseCase,
  getAllBooksUseCase
} from '../../application/use-cases/books/BookUseCases.js';
import logger from '../../infrastructure/logger.js';

export class BookController {
  create(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.warn('Create book validation errors', { errors: errors.array() });
        return res.status(400).json({ errors: errors.array() });
      }

      const { title, author, isbn, totalCopies, category, publishedYear } = req.body;
      const book = createBookUseCase.execute(
        title,
        author,
        isbn,
        totalCopies,
        category,
        publishedYear
      );

      res.status(201).json({
        message: 'Book created successfully',
        book
      });
    } catch (error) {
      logger.error('Create book controller error', { error: error.message });
      res.status(400).json({ error: error.message });
    }
  }

  get(req, res) {
    try {
      const { bookId } = req.params;
      const book = getBookUseCase.execute(bookId);

      res.status(200).json({
        message: 'Book retrieved successfully',
        book
      });
    } catch (error) {
      logger.error('Get book controller error', { error: error.message });
      res.status(404).json({ error: error.message });
    }
  }

  getAll(req, res) {
    try {
      const books = getAllBooksUseCase.execute();

      res.status(200).json({
        message: 'Books retrieved successfully',
        count: books.length,
        books
      });
    } catch (error) {
      logger.error('Get all books controller error', { error: error.message });
      res.status(500).json({ error: error.message });
    }
  }

  update(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.warn('Update book validation errors', { errors: errors.array() });
        return res.status(400).json({ errors: errors.array() });
      }

      const { bookId } = req.params;
      const updates = req.body;
      const book = updateBookUseCase.execute(bookId, updates);

      res.status(200).json({
        message: 'Book updated successfully',
        book
      });
    } catch (error) {
      logger.error('Update book controller error', { error: error.message });
      res.status(404).json({ error: error.message });
    }
  }

  delete(req, res) {
    try {
      const { bookId } = req.params;
      deleteBookUseCase.execute(bookId);

      res.status(200).json({
        message: 'Book deleted successfully'
      });
    } catch (error) {
      logger.error('Delete book controller error', { error: error.message });
      res.status(404).json({ error: error.message });
    }
  }

  search(req, res) {
    try {
      const { query } = req.query;
      if (!query) {
        return res.status(400).json({ error: 'Search query is required' });
      }

      const results = searchBooksUseCase.execute(query);

      res.status(200).json({
        message: 'Search results',
        count: results.length,
        results
      });
    } catch (error) {
      logger.error('Search books controller error', { error: error.message });
      res.status(400).json({ error: error.message });
    }
  }
}

export const bookController = new BookController();
