// In-Memory Database (can be replaced with MongoDB, PostgreSQL, etc.)

class Database {
  constructor() {
    this.users = [];
    this.books = [];
    this.transactions = [];
    this.idCounters = {
      user: 1,
      book: 1,
      transaction: 1
    };
  }

  generateId(type) {
    return `${type}_${this.idCounters[type]++}`;
  }

  // User operations
  createUser(user) {
    user.id = this.generateId('user');
    this.users.push(user);
    return user;
  }

  findUserById(id) {
    return this.users.find(u => u.id === id);
  }

  findUserByEmail(email) {
    return this.users.find(u => u.email === email);
  }

  updateUser(id, updates) {
    const user = this.findUserById(id);
    if (user) {
      Object.assign(user, updates, { updatedAt: new Date() });
      return user;
    }
    return null;
  }

  deleteUser(id) {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      return this.users.splice(index, 1)[0];
    }
    return null;
  }

  getAllUsers() {
    return this.users;
  }

  // Book operations
  createBook(book) {
    book.id = this.generateId('book');
    this.books.push(book);
    return book;
  }

  findBookById(id) {
    return this.books.find(b => b.id === id);
  }

  findBookByIsbn(isbn) {
    return this.books.find(b => b.isbn === isbn);
  }

  updateBook(id, updates) {
    const book = this.findBookById(id);
    if (book) {
      Object.assign(book, updates, { updatedAt: new Date() });
      return book;
    }
    return null;
  }

  deleteBook(id) {
    const index = this.books.findIndex(b => b.id === id);
    if (index !== -1) {
      return this.books.splice(index, 1)[0];
    }
    return null;
  }

  getAllBooks() {
    return this.books;
  }

  searchBooks(query) {
    return this.books.filter(
      b =>
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.author.toLowerCase().includes(query.toLowerCase()) ||
        b.isbn.includes(query)
    );
  }

  // Transaction operations
  createTransaction(transaction) {
    transaction.id = this.generateId('transaction');
    this.transactions.push(transaction);
    return transaction;
  }

  findTransactionById(id) {
    return this.transactions.find(t => t.id === id);
  }

  findUserTransactions(userId) {
    return this.transactions.filter(t => t.userId === userId);
  }

  findActiveTransactionByUserAndBook(userId, bookId) {
    return this.transactions.find(
      t => t.userId === userId && t.bookId === bookId && t.status === 'active'
    );
  }

  updateTransaction(id, updates) {
    const transaction = this.findTransactionById(id);
    if (transaction) {
      Object.assign(transaction, updates, { updatedAt: new Date() });
      return transaction;
    }
    return null;
  }

  getAllTransactions() {
    return this.transactions;
  }

  getOverdueTransactions() {
    return this.transactions.filter(t => t.isOverdue && t.status === 'active');
  }

  getPopularBooks(limit = 10) {
    const bookIssueCount = {};
    this.transactions.forEach(t => {
      bookIssueCount[t.bookId] = (bookIssueCount[t.bookId] || 0) + 1;
    });

    return Object.entries(bookIssueCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([bookId, count]) => ({
        book: this.findBookById(bookId),
        issueCount: count
      }));
  }
}

export const db = new Database();
export default db;
