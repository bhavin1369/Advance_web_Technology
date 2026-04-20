import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { bookService, transactionService, reportService, userService } from '../services/api';
import BooksList from '../components/BooksList';
import MyTransactions from '../components/MyTransactions';
import UserManagement from '../components/UserManagement';
import Reports from '../components/Reports';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [currentView, setCurrentView] = useState('books');

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>📚 Library Management System</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <span className="role-badge">{user?.role.toUpperCase()}</span>
            <button onClick={logout} className="btn btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <nav className="dashboard-nav">
        <button
          className={`nav-btn ${currentView === 'books' ? 'active' : ''}`}
          onClick={() => setCurrentView('books')}
        >
          📖 Books
        </button>
        <button
          className={`nav-btn ${currentView === 'transactions' ? 'active' : ''}`}
          onClick={() => setCurrentView('transactions')}
        >
          📋 My Transactions
        </button>
        {(user?.role === 'librarian' || user?.role === 'admin') && (
          <>
            <button
              className={`nav-btn ${currentView === 'users' ? 'active' : ''}`}
              onClick={() => setCurrentView('users')}
            >
              👥 Users
            </button>
            <button
              className={`nav-btn ${currentView === 'reports' ? 'active' : ''}`}
              onClick={() => setCurrentView('reports')}
            >
              📊 Reports
            </button>
          </>
        )}
      </nav>

      <main className="dashboard-content">
        {currentView === 'books' && <BooksList />}
        {currentView === 'transactions' && <MyTransactions />}
        {(user?.role === 'librarian' || user?.role === 'admin') && currentView === 'users' && (
          <UserManagement />
        )}
        {(user?.role === 'librarian' || user?.role === 'admin') && currentView === 'reports' && (
          <Reports />
        )}
      </main>
    </div>
  );
}
