import React, { useState, useEffect } from 'react';
import { commentAPI } from '../api';
import {
  onCommentCreated,
  onCommentUpdated,
  onCommentDeleted,
  joinTaskRoom,
  emitCommentUpdated,
  emitCommentDeleted
} from '../socket';
import '../styles/CommentList.css';

const CommentList = ({ taskId, userId }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    fetchComments();
    joinTaskRoom(taskId);

    // Real-time listeners
    const handleCommentCreated = (data) => {
      if (data.taskId === taskId) {
        setComments(prev => [data, ...prev]);
      }
    };

    const handleCommentUpdated = (data) => {
      if (data.taskId === taskId) {
        setComments(prev =>
          prev.map(c => c._id === data._id ? data : c)
        );
      }
    };

    const handleCommentDeleted = (data) => {
      if (data.taskId === taskId) {
        setComments(prev => prev.filter(c => c._id !== data._id));
      }
    };

    onCommentCreated(handleCommentCreated);
    onCommentUpdated(handleCommentUpdated);
    onCommentDeleted(handleCommentDeleted);

    return () => {
      // Cleanup listeners if needed
    };
  }, [taskId]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const response = await commentAPI.getByTaskId(taskId);
      setComments(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch comments');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (comment) => {
    setEditingId(comment._id);
    setEditText(comment.text);
  };

  const handleSaveEdit = async (commentId) => {
    if (!editText.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    try {
      const response = await commentAPI.update(commentId, { text: editText });
      const updatedComment = response.data.data;

      // Emit real-time event
      emitCommentUpdated({
        ...updatedComment,
        taskId
      });

      setComments(prev =>
        prev.map(c => c._id === commentId ? updatedComment : c)
      );
      setEditingId(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update comment');
    }
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await commentAPI.delete(commentId);

      // Emit real-time event
      emitCommentDeleted({ _id: commentId, taskId });

      setComments(prev => prev.filter(c => c._id !== commentId));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete comment');
    }
  };

  if (loading) return <div className="loading">Loading comments...</div>;

  return (
    <div className="comment-list">
      <h3 className="comments-title">Comments ({comments.length})</h3>

      {error && <div className="error-message">{error}</div>}

      {comments.length === 0 ? (
        <div className="no-comments">No comments yet. Be the first to comment!</div>
      ) : (
        <div className="comments-container">
          {comments.map(comment => (
            <div key={comment._id} className="comment-item">
              <div className="comment-header">
                <strong className="comment-author">{comment.userId.username}</strong>
                <span className="comment-date">
                  {new Date(comment.createdAt).toLocaleDateString()} {new Date(comment.createdAt).toLocaleTimeString()}
                </span>
              </div>

              {editingId === comment._id ? (
                <div className="comment-edit">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    rows="3"
                  />
                  <div className="edit-actions">
                    <button
                      onClick={() => handleSaveEdit(comment._id)}
                      className="btn-save"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="btn-cancel"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="comment-text">{comment.text}</p>
                  {comment.userId._id === userId && (
                    <div className="comment-actions">
                      <button
                        onClick={() => handleEdit(comment)}
                        className="btn-edit"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(comment._id)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentList;
