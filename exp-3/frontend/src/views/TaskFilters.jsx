/**
 * TaskFilters View Component
 * Filter bar with search, status filter, priority filter, and sort options.
 */
const TaskFilters = ({ filters, onFilterChange }) => {
    const handleChange = (field, value) => {
        onFilterChange({ ...filters, [field]: value, page: 1 });
    };

    return (
        <div className="filters-bar">
            <div className="filter-group search-group">
                <span className="filter-icon">🔍</span>
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={filters.search || ''}
                    onChange={(e) => handleChange('search', e.target.value)}
                    className="filter-search"
                />
            </div>

            <div className="filter-group">
                <select
                    value={filters.status || ''}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className="filter-select"
                >
                    <option value="">All Status</option>
                    <option value="pending">⏳ Pending</option>
                    <option value="in-progress">🔄 In Progress</option>
                    <option value="completed">✅ Completed</option>
                </select>
            </div>

            <div className="filter-group">
                <select
                    value={filters.priority || ''}
                    onChange={(e) => handleChange('priority', e.target.value)}
                    className="filter-select"
                >
                    <option value="">All Priorities</option>
                    <option value="low">🟢 Low</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="high">🔴 High</option>
                </select>
            </div>

            <div className="filter-group">
                <select
                    value={filters.sortBy || ''}
                    onChange={(e) => handleChange('sortBy', e.target.value)}
                    className="filter-select"
                >
                    <option value="">Newest First</option>
                    <option value="title">By Title</option>
                    <option value="priority">By Priority</option>
                    <option value="dueDate">By Due Date</option>
                    <option value="status">By Status</option>
                </select>
            </div>
        </div>
    );
};

export default TaskFilters;
