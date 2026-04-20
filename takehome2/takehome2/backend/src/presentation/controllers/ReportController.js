import {
  getOverdueBooksUseCase,
  getPopularBooksUseCase,
  getUserHistoryUseCase,
  getInventorySummaryUseCase
} from '../../application/use-cases/reports/ReportUseCases.js';
import logger from '../../infrastructure/logger.js';

export class ReportController {
  getOverdueBooks(req, res) {
    try {
      const report = getOverdueBooksUseCase.execute();

      res.status(200).json({
        message: 'Overdue books report',
        count: report.length,
        report
      });
    } catch (error) {
      logger.error('Get overdue books report error', { error: error.message });
      res.status(500).json({ error: error.message });
    }
  }

  getPopularBooks(req, res) {
    try {
      const { limit = 10 } = req.query;
      const report = getPopularBooksUseCase.execute(parseInt(limit));

      res.status(200).json({
        message: 'Popular books report',
        count: report.length,
        report
      });
    } catch (error) {
      logger.error('Get popular books report error', { error: error.message });
      res.status(500).json({ error: error.message });
    }
  }

  getUserHistory(req, res) {
    try {
      const { userId } = req.params;
      const report = getUserHistoryUseCase.execute(userId);

      res.status(200).json({
        message: 'User history report',
        report
      });
    } catch (error) {
      logger.error('Get user history report error', { error: error.message });
      res.status(404).json({ error: error.message });
    }
  }

  getInventorySummary(req, res) {
    try {
      const report = getInventorySummaryUseCase.execute();

      res.status(200).json({
        message: 'Inventory summary report',
        report
      });
    } catch (error) {
      logger.error('Get inventory summary report error', { error: error.message });
      res.status(500).json({ error: error.message });
    }
  }
}

export const reportController = new ReportController();
