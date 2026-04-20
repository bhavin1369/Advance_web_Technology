/**
 * EmptyState View Component
 * Shown when no tasks match the current filters.
 */
const EmptyState = ({ hasFilters, onClearFilters, onCreateTask }) => {
    return (
        <div className="empty-state">
            <div className="empty-icon">
                {hasFilters ? '🔍' : '📋'}
            </div>
            <h3>{hasFilters ? 'No matching tasks' : 'No tasks yet'}</h3>
            <p>
                {hasFilters
                    ? 'Try adjusting your filters or search query.'
                    : 'Create your first task to get started!'}
            </p>
            <div className="empty-actions">
                {hasFilters && (
                    <button className="btn btn-secondary" onClick={onClearFilters}>
                        Clear Filters
                    </button>
                )}
                <button className="btn btn-primary" onClick={onCreateTask}>
                    ➕ Create Task
                </button>
            </div>
        </div>
    );
};

export default EmptyState;
