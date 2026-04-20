/**
 * TaskCard View Component
 * Renders a single task with status badge, priority indicator,
 * and action buttons (edit, delete, toggle status).
 */
const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
    const statusConfig = {
        pending: { label: 'Pending', icon: '⏳', className: 'status-pending' },
        'in-progress': { label: 'In Progress', icon: '🔄', className: 'status-progress' },
        completed: { label: 'Completed', icon: '✅', className: 'status-completed' },
    };

    const priorityConfig = {
        low: { label: 'Low', className: 'priority-low' },
        medium: { label: 'Medium', className: 'priority-medium' },
        high: { label: 'High', className: 'priority-high' },
    };

    const status = statusConfig[task.status] || statusConfig.pending;
    const priority = priorityConfig[task.priority] || priorityConfig.medium;

    const formatDate = (dateStr) => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const isOverdue = () => {
        if (!task.dueDate || task.status === 'completed') return false;
        return new Date(task.dueDate) < new Date();
    };

    const getNextStatus = () => {
        const flow = { pending: 'in-progress', 'in-progress': 'completed', completed: 'pending' };
        return flow[task.status];
    };

    return (
        <div className={`task-card ${status.className} ${isOverdue() ? 'overdue' : ''}`}>
            <div className="task-card-header">
                <span className={`status-badge ${status.className}`}>
                    {status.icon} {status.label}
                </span>
                <span className={`priority-badge ${priority.className}`}>
                    {priority.label}
                </span>
            </div>

            <h3 className="task-title">{task.title}</h3>

            {task.description && (
                <p className="task-description">{task.description}</p>
            )}

            <div className="task-meta">
                {task.dueDate && (
                    <span className={`task-date ${isOverdue() ? 'date-overdue' : ''}`}>
                        📅 {formatDate(task.dueDate)}
                        {isOverdue() && <span className="overdue-label"> (Overdue)</span>}
                    </span>
                )}
                <span className="task-created">
                    Created {formatDate(task.createdAt)}
                </span>
            </div>

            <div className="task-actions">
                <button
                    className="btn btn-sm btn-status"
                    onClick={() => onStatusChange(task._id, { status: getNextStatus() })}
                    title={`Move to ${getNextStatus()}`}
                >
                    → {statusConfig[getNextStatus()]?.icon} {statusConfig[getNextStatus()]?.label}
                </button>
                <button
                    className="btn btn-sm btn-edit"
                    onClick={() => onEdit(task)}
                    title="Edit task"
                >
                    ✏️
                </button>
                <button
                    className="btn btn-sm btn-delete"
                    onClick={() => onDelete(task._id)}
                    title="Delete task"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
