import { validationResult } from 'express-validator';
import {
  issueBookUseCase,
  renewBookUseCase,
  returnBookUseCase,
  getUserTransactionsUseCase,
  getAllTransactionsUseCase
} from '../../application/use-cases/transactions/TransactionUseCases.js';
import logger from '../../infrastructure/logger.js';

export class TransactionController {
  issueBook(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.warn('Issue book validation errors', { errors: errors.array() });
        return res.status(400).json({ errors: errors.array() });
      }

      const userId = req.user.userId;
      const { bookId } = req.body;
      const transaction = issueBookUseCase.execute(userId, bookId);

      res.status(201).json({
        message: 'Book issued successfully',
        transaction
      });
    } catch (error) {
      logger.error('Issue book controller error', { error: error.message });
      res.status(400).json({ error: error.message });
    }
  }

  renewBook(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        logger.warn('Renew book validation errors', { errors: errors.array() });
        return res.status(400).json({ errors: errors.array() });
      }

      const { transactionId } = req.params;
      const { days = 7 } = req.body;
      const transaction = renewBookUseCase.execute(transactionId, days);

      res.status(200).json({
        message: 'Book renewed successfully',
        transaction
      });
    } catch (error) {
      logger.error('Renew book controller error', { error: error.message });
      res.status(400).json({ error: error.message });
    }
  }

  returnBook(req, res) {
    try {
      const { transactionId } = req.params;
      const result = returnBookUseCase.execute(transactionId);

      res.status(200).json({
        message: 'Book returned successfully',
        ...result
      });
    } catch (error) {
      logger.error('Return book controller error', { error: error.message });
      res.status(400).json({ error: error.message });
    }
  }

  getUserTransactions(req, res) {
    try {
      const userId = req.user.userId;
      const transactions = getUserTransactionsUseCase.execute(userId);

      res.status(200).json({
        message: 'Transactions retrieved successfully',
        count: transactions.length,
        transactions
      });
    } catch (error) {
      logger.error('Get user transactions controller error', { error: error.message });
      res.status(404).json({ error: error.message });
    }
  }

  getAllTransactions(req, res) {
    try {
      const transactions = getAllTransactionsUseCase.execute();

      res.status(200).json({
        message: 'All transactions retrieved successfully',
        count: transactions.length,
        transactions
      });
    } catch (error) {
      logger.error('Get all transactions controller error', { error: error.message });
      res.status(500).json({ error: error.message });
    }
  }
}

export const transactionController = new TransactionController();
