import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { connectSocket } from './socket';

import Login from './components/Login';
import Register from './components/Register';
import TaskList from './components/TaskList';
import TaskDetail from './components/TaskDetail';
import NewTask from './components/NewTask';

import './App.css';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      // Connect socket
      connectSocket(token);
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <div className="app">
        {isAuthenticated && (
          <header className="app-header">
            <div className="header-content">
              <h1>Task Management System</h1>
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </div>
          </header>
        )}

        <main className="app-main">
          <Routes>
            <Route
              path="/login"
              element={isAuthenticated ? <Navigate to="/tasks" /> : <Login />}
            />
            <Route
              path="/register"
              element={isAuthenticated ? <Navigate to="/tasks" /> : <Register />}
            />
            <Route
              path="/tasks"
              element={isAuthenticated ? <TaskList /> : <Navigate to="/login" />}
            />
            <Route
              path="/tasks/new"
              element={isAuthenticated ? <NewTask /> : <Navigate to="/login" />}
            />
            <Route
              path="/tasks/:id"
              element={isAuthenticated ? <TaskDetail /> : <Navigate to="/login" />}
            />
            <Route path="/" element={<Navigate to="/tasks" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
