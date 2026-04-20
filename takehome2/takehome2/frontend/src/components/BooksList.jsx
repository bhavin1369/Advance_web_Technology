import React, { useState, useEffect, useContext } from 'react';
import { bookService, transactionService } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../styles/Components.css';

export default function BooksList() {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    totalCopies: '',
    category: '',
    publishedYear: new Date().getFullYear()
  });

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await bookService.getAllBooks();
      setBooks(response.data.books);
    } catch (err) {
      setError('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      loadBooks();
      return;
    }

    setLoading(true);
    try {
      const response = await bookService.searchBooks(searchQuery);
      setBooks(response.data.results);
    } catch (err) {
      setError('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBook = async (e) => {
    e.preventDefault();
    try {
      await bookService.createBook(formData);
      setFormData({
        title: '',
        author: '',
        isbn: '',
        totalCopies: '',
        category: '',
        publishedYear: new Date().getFullYear()
      });
      setShowCreateForm(false);
      loadBooks();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create book');
    }
  };

  const handleIssueBook = async (bookId) => {
    try {
      await transactionService.issueBook(bookId);
      alert('Book issued successfully! Due date: 14 days from now');
      loadBooks();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to issue book');
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (confirm('Are you sure you want to delete this book?')) {
      try {
        await bookService.deleteBook(bookId);
        loadBooks();
      } catch (err) {
        setError('Failed to delete book');
      }
    }
  };

  return (
    <div className="books-container">
      <h2>📖 Books Catalog</h2>

      {error && <div className="error-message">{error}</div>}

      {(user?.role === 'librarian' || user?.role === 'admin') && (
        <div className="librarian-actions">
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            {showCreateForm ? 'Cancel' : '➕ Add New Book'}
          </button>
        </div>
      )}

      {showCreateForm && (
        <form onSubmit={handleCreateBook} className="create-book-form">
          <h3>Create New Book</h3>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Author"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="ISBN"
              value={formData.isbn}
              onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Total Copies"
              value={formData.totalCopies}
              onChange={(e) => setFormData({ ...formData, totalCopies: parseInt(e.target.value) })}
              required
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Published Year"
              value={formData.publishedYear}
              onChange={(e) => setFormData({ ...formData, publishedYear: parseInt(e.target.value) })}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Create Book
          </button>
        </form>
      )}

      <div className="search-bar">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by title, author, or ISBN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="btn">
            🔍 Search
          </button>
        </form>
      </div>

      {loading ? (
        <p>Loading books...</p>
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <div key={book.id} className="book-card">
              <div className="book-header">
                <h3>{book.title}</h3>
                <span className="book-category">{book.category}</span>
              </div>
              <p className="book-author">by {book.author}</p>
              <p className="book-isbn">ISBN: {book.isbn}</p>
              <p className="book-year">Published: {book.publishedYear}</p>
              <div className="book-availability">
                <p>Available: {book.availableCopies} / {book.totalCopies}</p>
                <div className="availability-bar">
                  <div
                    className="availability-fill"
                    style={{ width: `${(book.availableCopies / book.totalCopies) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="book-actions">
                {book.availableCopies > 0 && user?.role === 'member' && (
                  <button
                    className="btn btn-success"
                    onClick={() => handleIssueBook(book.id)}
                  >
                    📤 Issue
                  </button>
                )}
                {(user?.role === 'librarian' || user?.role === 'admin') && (
                  <>
                    <button className="btn btn-secondary">✏️ Edit</button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeleteBook(book.id)}
                    >
                      🗑️ Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
