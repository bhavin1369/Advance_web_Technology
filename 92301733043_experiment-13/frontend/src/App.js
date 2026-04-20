import React, { useState, useEffect } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import * as userService from './services/userService';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingUser, setEditingUser] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await userService.getAllUsers();
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle add or update user
  const handleSaveUser = async (formData) => {
    try {
      if (editingUser) {
        // Update existing user
        const response = await userService.updateUser(editingUser._id, formData);
        setUsers(users.map(u => u._id === editingUser._id ? response.data : u));
        setEditingUser(null);
      } else {
        // Create new user
        const response = await userService.createUser(formData);
        setUsers([response.data, ...users]);
      }
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Error saving user');
      throw err;
    }
  };

  // Handle delete user
  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userService.deleteUser(id);
        setUsers(users.filter(u => u._id !== id));
        setError('');
      } catch (err) {
        setError('Failed to delete user');
        console.error(err);
      }
    }
  };

  // Handle edit user
  const handleEditUser = (user) => {
    setEditingUser(user);
    window.scrollTo(0, 0);
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingUser(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>User Management System</h1>
      </header>

      <main className="App-main">
        <div className="container">
          {error && <div className="alert alert-error">{error}</div>}
          
          <div className="content-wrapper">
            <div className="form-section">
              <UserForm 
                onSubmit={handleSaveUser}
                editingUser={editingUser}
                onCancel={handleCancelEdit}
              />
            </div>

            <div className="list-section">
              <UserList 
                users={users}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
                loading={loading}
                error={error}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="App-footer">
        <p>&copy; 2024 User Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
