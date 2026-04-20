import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { taskAPI } from '../api';
import { onTaskUpdated, emitTaskUpdated } from '../socket';
import CommentList from './CommentList';
import AddCommentForm from './AddCommentForm';
import '../styles/TaskDetail.css';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [userId] = useState(JSON.parse(localStorage.getItem('user'))?._id || '');

  useEffect(() => {
    fetchTask();

    // Real-time listener for task updates
    const handleTaskUpdated = (data) => {
      if (data.taskId === id || data._id === id) {
        setTask(data);
      }
    };

    onTaskUpdated(handleTaskUpdated);

    return () => {
      // Cleanup if needed
    };
  }, [id]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const response = await taskAPI.getOne(id);
      setTask(response.data.data);
      setEditData(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch task');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      const response = await taskAPI.update(id, editData);
      const updatedTask = response.data.data;

      // Emit real-time event
      emitTaskUpdated(updatedTask);

      setTask(updatedTask);
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await taskAPI.delete(id);
      navigate('/tasks');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
    }
  };

  if (loading) return <div className="loading">Loading task...</div>;
  if (!task) return <div className="error">Task not found</div>;

  return (
    <div className="task-detail">
      <div className="task-header">
        <button onClick={() => navigate('/tasks')} className="btn-back">
          ← Back to Tasks
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="task-content">
        {isEditing ? (
          <div className="task-edit-form">
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Description:</label>
              <textarea
                value={editData.description}
                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                rows="4"
              />
            </div>

            <div className="form-group">
              <label>Status:</label>
              <select
                value={editData.status}
                onChange={(e) => setEditData({ ...editData, status: e.target.value })}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="form-group">
              <label>Priority:</label>
              <select
                value={editData.priority}
                onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="edit-actions">
              <button onClick={handleUpdate} className="btn-save">Save</button>
              <button onClick={() => setIsEditing(false)} className="btn-cancel">Cancel</button>
            </div>
          </div>
        ) : (
          <div className="task-info">
            <h1>{task.title}</h1>
            <p className="task-description">{task.description}</p>

            <div className="task-meta">
              <div className="meta-item">
                <strong>Status:</strong>
                <span className={`status-badge status-${task.status}`}>
                  {task.status}
                </span>
              </div>
              <div className="meta-item">
                <strong>Priority:</strong>
                <span className={`priority-badge priority-${task.priority}`}>
                  {task.priority}
                </span>
              </div>
              <div className="meta-item">
                <strong>Created:</strong>
                <span>{new Date(task.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="task-actions">
              <button onClick={() => setIsEditing(true)} className="btn-edit">
                Edit Task
              </button>
              <button onClick={handleDelete} className="btn-delete">
                Delete Task
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="comments-section">
        <AddCommentForm taskId={id} />
        <CommentList taskId={id} userId={userId} />
      </div>
    </div>
  );
};

export default TaskDetail;
