import React, { useState } from 'react';
import { reportService } from '../services/api';
import '../styles/Components.css';

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState('overdue');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadReport = async (reportType) => {
    setLoading(true);
    try {
      let response;
      switch (reportType) {
        case 'overdue':
          response = await reportService.getOverdueBooks();
          break;
        case 'popular':
          response = await reportService.getPopularBooks(10);
          break;
        case 'inventory':
          response = await reportService.getInventorySummary();
          break;
        default:
          response = null;
      }
      setReportData(response?.data?.report || response?.data);
      setSelectedReport(reportType);
    } catch (err) {
      alert('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const renderOverdueReport = () => {
    if (!reportData || !Array.isArray(reportData)) return null;

    return (
      <div className="report-content">
        <h3>📌 Overdue Books Report</h3>
        {reportData.length === 0 ? (
          <p>No overdue books at the moment.</p>
        ) : (
          <table className="report-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Book</th>
                <th>Due Date</th>
                <th>Days Overdue</th>
                <th>Estimated Fine</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((item) => (
                <tr key={item.transactionId}>
                  <td>{item.user.name}</td>
                  <td>{item.book.title}</td>
                  <td>{new Date(item.dueDate).toLocaleDateString()}</td>
                  <td className="overdue-text">{item.daysOverdue}</td>
                  <td>Rs {item.estimatedFine}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    );
  };

  const renderPopularReport = () => {
    if (!reportData || !Array.isArray(reportData)) return null;

    return (
      <div className="report-content">
        <h3>⭐ Popular Books Report</h3>
        <table className="report-table">
          <thead>
            <tr>
              <th>Book Title</th>
              <th>Author</th>
              <th>Total Issued</th>
              <th>Available</th>
              <th>Total Copies</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((item, idx) => (
              <tr key={idx}>
                <td>{item.title}</td>
                <td>{item.author}</td>
                <td>{item.totalIssued}</td>
                <td>{item.currentAvailable}</td>
                <td>{item.totalCopies}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderInventoryReport = () => {
    if (!reportData) return null;

    const summary = reportData.summary || reportData;

    return (
      <div className="report-content">
        <h3>📦 Inventory Summary Report</h3>
        <div className="inventory-summary">
          <div className="summary-card">
            <p>Total Unique Books</p>
            <h4>{summary.totalUniqueBooks}</h4>
          </div>
          <div className="summary-card">
            <p>Total Copies</p>
            <h4>{summary.totalCopies}</h4>
          </div>
          <div className="summary-card">
            <p>Available Copies</p>
            <h4>{summary.totalAvailable}</h4>
          </div>
          <div className="summary-card">
            <p>Issued Copies</p>
            <h4>{summary.totalIssued}</h4>
          </div>
          <div className="summary-card highlight">
            <p>Utilization</p>
            <h4>{summary.utilizationPercentage}%</h4>
          </div>
        </div>

        {reportData.categoryWiseBreakdown && (
          <div className="category-breakdown">
            <h4>Category-wise Breakdown</h4>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Books</th>
                  <th>Total Copies</th>
                  <th>Available</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(reportData.categoryWiseBreakdown).map(([category, data]) => (
                  <tr key={category}>
                    <td>{category}</td>
                    <td>{data.count}</td>
                    <td>{data.totalCopies}</td>
                    <td>{data.availableCopies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="reports-container">
      <h2>📊 Reports</h2>

      <div className="report-selector">
        <button
          className={`btn ${selectedReport === 'overdue' ? 'btn-primary' : ''}`}
          onClick={() => loadReport('overdue')}
        >
          📌 Overdue Books
        </button>
        <button
          className={`btn ${selectedReport === 'popular' ? 'btn-primary' : ''}`}
          onClick={() => loadReport('popular')}
        >
          ⭐ Popular Books
        </button>
        <button
          className={`btn ${selectedReport === 'inventory' ? 'btn-primary' : ''}`}
          onClick={() => loadReport('inventory')}
        >
          📦 Inventory
        </button>
      </div>

      {loading ? (
        <p>Loading report...</p>
      ) : (
        <>
          {selectedReport === 'overdue' && renderOverdueReport()}
          {selectedReport === 'popular' && renderPopularReport()}
          {selectedReport === 'inventory' && renderInventoryReport()}
        </>
      )}
    </div>
  );
}
