import React, { useState } from 'react';
import '../styles/UserForm.css';

const UserForm = ({ onSubmit, editingUser, onCancel }) => {
  const [formData, setFormData] = useState(
    editingUser || {
      name: '',
      email: '',
      phone: '',
      age: '',
      city: ''
    }
  );
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Name and email are required');
      return;
    }

    try {
      await onSubmit(formData);
      setFormData({
        name: '',
        email: '',
        phone: '',
        age: '',
        city: ''
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Error saving user');
    }
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2>{editingUser ? 'Edit User' : 'Add New User'}</h2>
      
      {error && <p className="error-message">{error}</p>}

      <div className="form-group">
        <label htmlFor="name">Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter phone"
        />
      </div>

      <div className="form-group">
        <label htmlFor="age">Age</label>
        <input
          type="number"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter age"
        />
      </div>

      <div className="form-group">
        <label htmlFor="city">City</label>
        <input
          type="text"
          id="city"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="Enter city"
        />
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-submit">
          {editingUser ? 'Update' : 'Add'} User
        </button>
        {editingUser && (
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default UserForm;
