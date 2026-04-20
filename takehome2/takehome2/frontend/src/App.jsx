import './App.css';
import React, { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { useState } from 'react';

function App() {
  const { user } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState('login');

  if (!user) {
    return (
      <div className="app">
        {currentPage === 'login' ? (
          <Login onSwitchPage={() => setCurrentPage('register')} />
        ) : (
          <Register onSwitchPage={() => setCurrentPage('login')} />
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <Dashboard />
    </div>
  );
}

export default App;
