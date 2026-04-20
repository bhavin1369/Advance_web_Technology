import React, { useState } from 'react';
import { commentAPI } from '../api';
import { emitCommentCreated } from '../socket';
import '../styles/CommentForm.css';

const AddCommentForm = ({ taskId, onCommentAdded }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    if (text.length > 1000) {
      setError('Comment cannot exceed 1000 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await commentAPI.create({ text, taskId });
      const newComment = response.data.data;

      // Emit real-time event
      emitCommentCreated({
        ...newComment,
        taskId
      });

      setText('');
      if (onCommentAdded) {
        onCommentAdded(newComment);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="add-comment-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="comment-text">Add a Comment:</label>
        <textarea
          id="comment-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your comment here..."
          rows="4"
          disabled={loading}
        />
        <div className="char-count">
          {text.length}/1000
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Post Comment'}
      </button>
    </form>
  );
};

export default AddCommentForm;
