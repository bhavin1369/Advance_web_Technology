import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { taskAPI } from '../api';
import { onTaskCreated, onTaskUpdated } from '../socket';
import '../styles/TaskList.css';

const TaskList = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTasks();

    // Real-time listeners
    const handleTaskCreated = (data) => {
      setTasks(prev => [data, ...prev]);
    };

    const handleTaskUpdated = (data) => {
      setTasks(prev =>
        prev.map(t => t._id === data._id ? data : t)
      );
    };

    onTaskCreated(handleTaskCreated);
    onTaskUpdated(handleTaskUpdated);

    return () => {
      // Cleanup if needed
    };
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await taskAPI.getAll();
      setTasks(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = filter === 'all'
    ? tasks
    : tasks.filter(t => t.status === filter);

  const getStatusColor = (status) => {
    const colors = {
      'pending': '#ff9800',
      'in-progress': '#2196f3',
      'completed': '#4caf50'
    };
    return colors[status] || '#999';
  };

  if (loading) return <div className="loading">Loading tasks...</div>;

  return (
    <div className="task-list">
      <div className="list-header">
        <h1>My Tasks</h1>
        <button onClick={() => navigate('/tasks/new')} className="btn-new-task">
          + New Task
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({tasks.length})
        </button>
        <button
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button
          className={`filter-btn ${filter === 'in-progress' ? 'active' : ''}`}
          onClick={() => setFilter('in-progress')}
        >
          In Progress
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="no-tasks">No tasks found</div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map(task => (
            <div
              key={task._id}
              className="task-card"
              onClick={() => navigate(`/tasks/${task._id}`)}
            >
              <div
                className="status-indicator"
                style={{ backgroundColor: getStatusColor(task.status) }}
              />
              <h3 className="task-title">{task.title}</h3>
              <p className="task-description">{task.description}</p>

              <div className="task-footer">
                <span className={`badge status-${task.status}`}>
                  {task.status}
                </span>
                <span className={`badge priority-${task.priority}`}>
                  {task.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
