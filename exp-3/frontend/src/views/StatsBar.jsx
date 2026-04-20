/**
 * StatsBar View Component
 * Shows task statistics in a visually appealing dashboard bar.
 */
const StatsBar = ({ stats }) => {
    if (!stats) return null;

    const byStatus = stats.byStatus || {};
    const byPriority = stats.byPriority || {};

    return (
        <div className="stats-bar">
            <div className="stat-card stat-total">
                <span className="stat-number">{stats.total || 0}</span>
                <span className="stat-label">Total Tasks</span>
            </div>
            <div className="stat-card stat-pending">
                <span className="stat-number">{byStatus.pending || 0}</span>
                <span className="stat-label">⏳ Pending</span>
            </div>
            <div className="stat-card stat-in-progress">
                <span className="stat-number">{byStatus['in-progress'] || 0}</span>
                <span className="stat-label">🔄 In Progress</span>
            </div>
            <div className="stat-card stat-completed">
                <span className="stat-number">{byStatus.completed || 0}</span>
                <span className="stat-label">✅ Completed</span>
            </div>
            <div className="stats-divider" />
            <div className="stat-card stat-high">
                <span className="stat-number">{byPriority.high || 0}</span>
                <span className="stat-label">🔴 High Priority</span>
            </div>
        </div>
    );
};

export default StatsBar;
