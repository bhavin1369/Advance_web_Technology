import { Transaction } from '../../../domain/entities/Transaction.js';
import { db } from '../../../infrastructure/database/inMemoryDb.js';
import logger from '../../../infrastructure/logger.js';

const FINE_PER_DAY = 10; // Rs/$ per day

export class IssueBookUseCase {
  execute(userId, bookId) {
    try {
      // Validate user exists
      const user = db.findUserById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Validate book exists
      const book = db.findBookById(bookId);
      if (!book) {
        throw new Error('Book not found');
      }

      // Check availability
      if (!book.isAvailable()) {
        throw new Error('Book is not available');
      }

      // Check if user already has active transaction for this book
      const activeTransaction = db.findActiveTransactionByUserAndBook(userId, bookId);
      if (activeTransaction) {
        throw new Error('User already has an active transaction for this book');
      }

      // Create transaction with 14-day due date
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);

      const transaction = new Transaction(
        null,
        userId,
        bookId,
        new Date(),
        dueDate,
        null,
        'active',
        0
      );

      const savedTransaction = db.createTransaction(transaction);
      book.decreaseAvailableCopies();
      db.updateBook(bookId, { availableCopies: book.availableCopies });

      logger.info('Book issued', {
        transactionId: savedTransaction.id,
        userId,
        bookId,
        dueDate,
        availableNow: book.availableCopies
      });

      return savedTransaction;
    } catch (error) {
      logger.error('Failed to issue book', { error: error.message, userId, bookId });
      throw error;
    }
  }
}

export class RenewBookUseCase {
  execute(transactionId, days = 7) {
    try {
      const transaction = db.findTransactionById(transactionId);
      if (!transaction) {
        throw new Error('Transaction not found');
      }

      if (transaction.status !== 'active') {
        throw new Error('Cannot renew an inactive transaction');
      }

      transaction.extendDueDate(days);
      const updated = db.updateTransaction(transactionId, {
        dueDate: transaction.dueDate
      });

      logger.info('Book renewed', {
        transactionId,
        userId: transaction.userId,
        bookId: transaction.bookId,
        newDueDate: updated.dueDate
      });

      return updated;
    } catch (error) {
      logger.error('Failed to renew book', { error: error.message, transactionId });
      throw error;
    }
  }
}

export class ReturnBookUseCase {
  execute(transactionId) {
    try {
      const transaction = db.findTransactionById(transactionId);
      if (!transaction) {
        throw new Error('Transaction not found');
      }

      if (transaction.status !== 'active') {
        throw new Error('This transaction is already closed');
      }

      // Calculate fine if overdue
      let fineAmount = 0;
      if (transaction.isOverdue()) {
        fineAmount = transaction.calculateFine(FINE_PER_DAY);
      }

      // Mark transaction as returned
      transaction.markAsReturned(fineAmount);
      db.updateTransaction(transactionId, {
        returnDate: transaction.returnDate,
        status: 'returned',
        fineAmount
      });

      // Increase book availability
      const book = db.findBookById(transaction.bookId);
      if (book) {
        book.increaseAvailableCopies();
        db.updateBook(transaction.bookId, { availableCopies: book.availableCopies });
      }

      logger.info('Book returned', {
        transactionId,
        userId: transaction.userId,
        bookId: transaction.bookId,
        isOverdue: transaction.isOverdue(),
        fineAmount,
        bookAvailableNow: book?.availableCopies
      });

      return {
        transaction: transaction,
        fineAmount,
        isOverdue: transaction.isOverdue()
      };
    } catch (error) {
      logger.error('Failed to return book', { error: error.message, transactionId });
      throw error;
    }
  }
}

export class GetUserTransactionsUseCase {
  execute(userId) {
    try {
      const user = db.findUserById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const transactions = db.findUserTransactions(userId);
      logger.debug('User transactions retrieved', { userId, count: transactions.length });
      return transactions;
    } catch (error) {
      logger.error('Failed to retrieve user transactions', { error: error.message, userId });
      throw error;
    }
  }
}

export class GetAllTransactionsUseCase {
  execute() {
    try {
      const transactions = db.getAllTransactions();
      logger.debug('All transactions retrieved', { count: transactions.length });
      return transactions;
    } catch (error) {
      logger.error('Failed to retrieve transactions', { error: error.message });
      throw error;
    }
  }
}

export const issueBookUseCase = new IssueBookUseCase();
export const renewBookUseCase = new RenewBookUseCase();
export const returnBookUseCase = new ReturnBookUseCase();
export const getUserTransactionsUseCase = new GetUserTransactionsUseCase();
export const getAllTransactionsUseCase = new GetAllTransactionsUseCase();
