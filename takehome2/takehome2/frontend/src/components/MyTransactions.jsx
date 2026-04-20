import React, { useState, useEffect } from 'react';
import { transactionService, bookService } from '../services/api';
import '../styles/Components.css';

export default function MyTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [books, setBooks] = useState({});

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await transactionService.getUserTransactions();
      setTransactions(response.data.transactions);

      // Load book details for each transaction
      const bookDetails = {};
      for (const trans of response.data.transactions) {
        if (!bookDetails[trans.bookId]) {
          try {
            const bookRes = await bookService.getBook(trans.bookId);
            bookDetails[trans.bookId] = bookRes.data.book;
          } catch (err) {
            console.error('Failed to load book:', trans.bookId);
          }
        }
      }
      setBooks(bookDetails);
    } catch (err) {
      setError('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  const handleRenewBook = async (transactionId) => {
    try {
      await transactionService.renewBook(transactionId, 7);
      alert('Book renewed successfully! Extended by 7 days.');
      loadTransactions();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to renew book');
    }
  };

  const handleReturnBook = async (transactionId) => {
    if (confirm('Are you sure you want to return this book?')) {
      try {
        const response = await transactionService.returnBook(transactionId);
        alert(
          `Book returned successfully!${
            response.data.fineAmount > 0
              ? ` Fine amount: Rs ${response.data.fineAmount}`
              : ''
          }`
        );
        loadTransactions();
      } catch (err) {
        alert(err.response?.data?.error || 'Failed to return book');
      }
    }
  };

  const formatDate = (date) => new Date(date).toLocaleDateString();
  const isOverdue = (dueDate) => new Date() > new Date(dueDate);

  return (
    <div className="transactions-container">
      <h2>📋 My Book Transactions</h2>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <p>Loading transactions...</p>
      ) : transactions.length === 0 ? (
        <p className="no-data">You haven't issued any books yet.</p>
      ) : (
        <div className="transactions-list">
          {transactions.map((trans) => {
            const book = books[trans.bookId];
            const overdue = trans.status === 'active' && isOverdue(trans.dueDate);

            return (
              <div
                key={trans.id}
                className={`transaction-card ${trans.status === 'returned' ? 'returned' : ''} ${
                  overdue ? 'overdue' : ''
                }`}
              >
                <div className="transaction-header">
                  <h3>{book?.title || 'Loading...'}</h3>
                  <span className={`status-badge status-${trans.status}`}>
                    {trans.status.toUpperCase()}
                  </span>
                </div>

                <div className="transaction-details">
                  <p>
                    <strong>Author:</strong> {book?.author}
                  </p>
                  <p>
                    <strong>ISBN:</strong> {book?.isbn}
                  </p>
                  <p>
                    <strong>Issue Date:</strong> {formatDate(trans.issueDate)}
                  </p>
                  <p>
                    <strong>Due Date:</strong>{' '}
                    <span className={overdue ? 'overdue-text' : ''}>
                      {formatDate(trans.dueDate)}
                      {overdue && ' ⚠️ OVERDUE'}
                    </span>
                  </p>

                  {trans.returnDate && (
                    <p>
                      <strong>Returned:</strong> {formatDate(trans.returnDate)}
                    </p>
                  )}

                  {trans.fineAmount > 0 && (
                    <p className="fine-text">
                      <strong>Fine Amount:</strong> Rs {trans.fineAmount}
                    </p>
                  )}
                </div>

                {trans.status === 'active' && (
                  <div className="transaction-actions">
                    <button
                      className="btn btn-primary"
                      onClick={() => handleRenewBook(trans.id)}
                    >
                      🔄 Renew (7 days)
                    </button>
                    <button
                      className="btn btn-success"
                      onClick={() => handleReturnBook(trans.id)}
                    >
                      📥 Return
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
