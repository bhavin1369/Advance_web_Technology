import { db } from '../../../infrastructure/database/inMemoryDb.js';
import logger from '../../../infrastructure/logger.js';

export class GetOverdueBooksUseCase {
  execute() {
    try {
      const overdueTransactions = db.getAllTransactions().filter(t => {
        if (t.status !== 'active') return false;
        const daysOverdue = Math.ceil(
          (new Date() - new Date(t.dueDate)) / (1000 * 60 * 60 * 24)
        );
        return daysOverdue > 0;
      });

      const report = overdueTransactions.map(t => {
        const book = db.findBookById(t.bookId);
        const user = db.findUserById(t.userId);
        const daysOverdue = Math.ceil(
          (new Date() - new Date(t.dueDate)) / (1000 * 60 * 60 * 24)
        );
        const fineAmount = daysOverdue * 10; // Rs/$ per day

        return {
          transactionId: t.id,
          user: {
            id: user.id,
            name: user.name,
            email: user.email
          },
          book: {
            id: book.id,
            title: book.title,
            author: book.author,
            isbn: book.isbn
          },
          issueDate: t.issueDate,
          dueDate: t.dueDate,
          daysOverdue,
          estimatedFine: fineAmount
        };
      });

      logger.info('Overdue books report generated', { count: report.length });
      return report;
    } catch (error) {
      logger.error('Failed to generate overdue books report', { error: error.message });
      throw error;
    }
  }
}

export class GetPopularBooksUseCase {
  execute(limit = 10) {
    try {
      const popular = db.getPopularBooks(limit);
      const report = popular.map(item => ({
        bookId: item.book.id,
        title: item.book.title,
        author: item.book.author,
        isbn: item.book.isbn,
        totalIssued: item.issueCount,
        currentAvailable: item.book.availableCopies,
        totalCopies: item.book.totalCopies
      }));

      logger.info('Popular books report generated', { count: report.length });
      return report;
    } catch (error) {
      logger.error('Failed to generate popular books report', { error: error.message });
      throw error;
    }
  }
}

export class GetUserHistoryUseCase {
  execute(userId) {
    try {
      const user = db.findUserById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const transactions = db.findUserTransactions(userId);
      const report = transactions.map(t => {
        const book = db.findBookById(t.bookId);
        return {
          transactionId: t.id,
          book: {
            id: book.id,
            title: book.title,
            author: book.author,
            isbn: book.isbn
          },
          issueDate: t.issueDate,
          dueDate: t.dueDate,
          returnDate: t.returnDate,
          status: t.status,
          fineAmount: t.fineAmount || 0
        };
      });

      logger.info('User history report generated', {
        userId,
        transactionCount: report.length
      });

      return {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        transactions: report
      };
    } catch (error) {
      logger.error('Failed to generate user history report', { error: error.message, userId });
      throw error;
    }
  }
}

export class GetInventorySummaryUseCase {
  execute() {
    try {
      const books = db.getAllBooks();
      const totalBooks = books.length;
      const totalCopies = books.reduce((sum, b) => sum + b.totalCopies, 0);
      const totalAvailable = books.reduce((sum, b) => sum + b.availableCopies, 0);
      const totalIssued = totalCopies - totalAvailable;

      const categoryWiseBreakdown = {};
      books.forEach(book => {
        if (!categoryWiseBreakdown[book.category]) {
          categoryWiseBreakdown[book.category] = {
            count: 0,
            totalCopies: 0,
            availableCopies: 0
          };
        }
        categoryWiseBreakdown[book.category].count++;
        categoryWiseBreakdown[book.category].totalCopies += book.totalCopies;
        categoryWiseBreakdown[book.category].availableCopies += book.availableCopies;
      });

      const report = {
        summary: {
          totalUniqueBooks: totalBooks,
          totalCopies,
          totalAvailable,
          totalIssued,
          utilizationPercentage: totalCopies > 0 ? ((totalIssued / totalCopies) * 100).toFixed(2) : 0
        },
        categoryWiseBreakdown
      };

      logger.info('Inventory summary report generated', {
        totalBooks,
        totalCopies,
        utilizationPercentage: report.summary.utilizationPercentage
      });

      return report;
    } catch (error) {
      logger.error('Failed to generate inventory summary', { error: error.message });
      throw error;
    }
  }
}

export const getOverdueBooksUseCase = new GetOverdueBooksUseCase();
export const getPopularBooksUseCase = new GetPopularBooksUseCase();
export const getUserHistoryUseCase = new GetUserHistoryUseCase();
export const getInventorySummaryUseCase = new GetInventorySummaryUseCase();
