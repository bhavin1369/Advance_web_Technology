import React from 'react';
import '../styles/UserList.css';

const UserList = ({ users, onEdit, onDelete, loading, error }) => {
  if (loading) return <p className="loading">Loading users...</p>;
  if (error) return <p className="error">{error}</p>;
  if (users.length === 0) return <p className="no-users">No users found</p>;

  return (
    <div className="user-list">
      <h2>Users ({users.length})</h2>
      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Age</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone || '-'}</td>
              <td>{user.age || '-'}</td>
              <td>{user.city || '-'}</td>
              <td className="actions">
                <button 
                  className="btn-edit" 
                  onClick={() => onEdit(user)}
                  title="Edit user"
                >
                  Edit
                </button>
                <button 
                  className="btn-delete" 
                  onClick={() => onDelete(user._id)}
                  title="Delete user"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
