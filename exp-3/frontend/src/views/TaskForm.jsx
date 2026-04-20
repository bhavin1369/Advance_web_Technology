import { useState, useEffect } from 'react';

/**
 * TaskForm View Component
 * Handles both creating and editing tasks.
 * Includes client-side validation with inline error messages.
 */
const TaskForm = ({ task, onSubmit, onCancel, loading }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
        dueDate: '',
    });

    const [errors, setErrors] = useState({});

    // Pre-fill form when editing
    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || '',
                description: task.description || '',
                status: task.status || 'pending',
                priority: task.priority || 'medium',
                dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
            });
        }
    }, [task]);

    // Client-side validation
    const validate = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        } else if (formData.title.trim().length < 3) {
            newErrors.title = 'Title must be at least 3 characters';
        } else if (formData.title.trim().length > 100) {
            newErrors.title = 'Title cannot exceed 100 characters';
        }

        if (formData.description.length > 500) {
            newErrors.description = 'Description cannot exceed 500 characters';
        }

        if (formData.dueDate) {
            const selectedDate = new Date(formData.dueDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (!task && selectedDate < today) {
                newErrors.dueDate = 'Due date must be in the future';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear field error on change
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            const submitData = { ...formData };
            // Remove empty optional fields
            if (!submitData.dueDate) delete submitData.dueDate;
            if (!submitData.description) delete submitData.description;
            onSubmit(submitData);
        }
    };

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{task ? '✏️ Edit Task' : '➕ New Task'}</h2>
                    <button className="modal-close" onClick={onCancel} aria-label="Close">
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="task-form" noValidate>
                    {/* Title Field */}
                    <div className={`form-group ${errors.title ? 'has-error' : ''}`}>
                        <label htmlFor="title">Title *</label>
                        <input
                            id="title"
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="What needs to be done?"
                            autoFocus
                            className={errors.title ? 'input-error' : ''}
                        />
                        {errors.title && <span className="field-error">{errors.title}</span>}
                    </div>

                    {/* Description Field */}
                    <div className={`form-group ${errors.description ? 'has-error' : ''}`}>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Add some details..."
                            rows="3"
                            className={errors.description ? 'input-error' : ''}
                        />
                        <span className="char-count">
                            {formData.description.length}/500
                        </span>
                        {errors.description && (
                            <span className="field-error">{errors.description}</span>
                        )}
                    </div>

                    {/* Status & Priority Row */}
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="status">Status</label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="pending">⏳ Pending</option>
                                <option value="in-progress">🔄 In Progress</option>
                                <option value="completed">✅ Completed</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="priority">Priority</label>
                            <select
                                id="priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                            >
                                <option value="low">🟢 Low</option>
                                <option value="medium">🟡 Medium</option>
                                <option value="high">🔴 High</option>
                            </select>
                        </div>
                    </div>

                    {/* Due Date */}
                    <div className={`form-group ${errors.dueDate ? 'has-error' : ''}`}>
                        <label htmlFor="dueDate">Due Date</label>
                        <input
                            id="dueDate"
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            className={errors.dueDate ? 'input-error' : ''}
                        />
                        {errors.dueDate && (
                            <span className="field-error">{errors.dueDate}</span>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="form-actions">
                        <button type="button" className="btn btn-secondary" onClick={onCancel}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? (
                                <span className="btn-loading">
                                    <span className="spinner"></span> Saving...
                                </span>
                            ) : task ? (
                                'Update Task'
                            ) : (
                                'Create Task'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskForm;
