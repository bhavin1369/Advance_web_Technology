import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
apiClient.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Auth Service
export const authService = {
  register: (name, email, password) =>
    apiClient.post('/auth/register', { name, email, password }),
  login: (email, password) =>
    apiClient.post('/auth/login', { email, password })
};

// Book Service
export const bookService = {
  getAllBooks: () => apiClient.get('/books'),
  getBook: (bookId) => apiClient.get(`/books/${bookId}`),
  searchBooks: (query) => apiClient.get('/books/search', { params: { query } }),
  createBook: (bookData) => apiClient.post('/books', bookData),
  updateBook: (bookId, updates) => apiClient.put(`/books/${bookId}`, updates),
  deleteBook: (bookId) => apiClient.delete(`/books/${bookId}`)
};

// User Service
export const userService = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (updates) => apiClient.put('/users/profile', updates),
  getAllUsers: () => apiClient.get('/users'),
  deleteUser: (userId) => apiClient.delete(`/users/${userId}`),
  updateUserRole: (userId, role) => apiClient.put(`/users/${userId}/role`, { role })
};

// Transaction Service
export const transactionService = {
  issueBook: (bookId) => apiClient.post('/transactions/issue', { bookId }),
  renewBook: (transactionId, days = 7) =>
    apiClient.put(`/transactions/${transactionId}/renew`, { days }),
  returnBook: (transactionId) =>
    apiClient.put(`/transactions/${transactionId}/return`),
  getUserTransactions: () => apiClient.get('/transactions/my-transactions'),
  getAllTransactions: () => apiClient.get('/transactions')
};

// Report Service
export const reportService = {
  getOverdueBooks: () => apiClient.get('/reports/overdue-books'),
  getPopularBooks: (limit = 10) =>
    apiClient.get('/reports/popular-books', { params: { limit } }),
  getUserHistory: (userId) => apiClient.get(`/reports/user-history/${userId}`),
  getInventorySummary: () => apiClient.get('/reports/inventory-summary')
};

export default apiClient;
