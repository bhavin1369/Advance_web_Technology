import { useState, useEffect, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSpinner from './components/LoadingSpinner';
import EmptyState from './components/EmptyState';
import TaskCard from './views/TaskCard';
import TaskForm from './views/TaskForm';
import TaskFilters from './views/TaskFilters';
import StatsBar from './views/StatsBar';
import useTaskController from './controllers/useTaskController';
import './App.css';

/**
 * Main App Component
 * Wrapped in ErrorBoundary for render-level error catching.
 * Uses useTaskController (controller) for all business logic.
 */
function AppContent() {
  const {
    tasks,
    stats,
    loading,
    error,
    pagination,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    fetchStats,
    clearError,
  } = useTaskController();

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    sortBy: '',
    page: 1,
    limit: 12,
  });
  const [confirmDelete, setConfirmDelete] = useState(null);

  // Fetch tasks when filters change
  useEffect(() => {
    const debounce = setTimeout(() => {
      fetchTasks(filters);
    }, 300);
    return () => clearTimeout(debounce);
  }, [filters, fetchTasks]);

  // Fetch stats on mount
  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // ── Handlers ──
  const handleCreate = async (data) => {
    const result = await createTask(data);
    if (result) {
      setShowForm(false);
      fetchTasks(filters);
      fetchStats();
    }
  };

  const handleUpdate = async (data) => {
    if (!editingTask) return;
    const result = await updateTask(editingTask._id, data);
    if (result) {
      setEditingTask(null);
      setShowForm(false);
      fetchStats();
    }
  };

  const handleStatusChange = async (id, data) => {
    const result = await updateTask(id, data);
    if (result) {
      fetchStats();
    }
  };

  const handleDelete = async (id) => {
    setConfirmDelete(id);
  };

  const confirmDeletion = async () => {
    if (confirmDelete) {
      const result = await deleteTask(confirmDelete);
      if (result) {
        setConfirmDelete(null);
        fetchStats();
      }
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      status: '',
      priority: '',
      sortBy: '',
      page: 1,
      limit: 12,
    });
  };

  const hasActiveFilters = filters.search || filters.status || filters.priority || filters.sortBy;

  return (
    <div className="app">
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1e1e2e',
            color: '#cdd6f4',
            border: '1px solid rgba(137, 180, 250, 0.2)',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#a6e3a1', secondary: '#1e1e2e' },
          },
          error: {
            iconTheme: { primary: '#f38ba8', secondary: '#1e1e2e' },
            duration: 5000,
          },
        }}
      />

      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="app-title">
              <span className="title-icon">✨</span>
              TaskFlow
            </h1>
            <p className="app-subtitle">Organize. Prioritize. Accomplish.</p>
          </div>
          <button
            className="btn btn-primary btn-create"
            onClick={() => {
              setEditingTask(null);
              setShowForm(true);
            }}
          >
            <span>➕</span> New Task
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Stats */}
        <ErrorBoundary
          fallback={({ resetError }) => (
            <div className="inline-error">
              <p>Could not load statistics</p>
              <button className="btn btn-sm btn-secondary" onClick={resetError}>
                Retry
              </button>
            </div>
          )}
        >
          <StatsBar stats={stats} />
        </ErrorBoundary>

        {/* Filters */}
        <TaskFilters filters={filters} onFilterChange={setFilters} />

        {/* Error Banner */}
        {error && (
          <div className="error-banner">
            <span className="error-banner-icon">⚠️</span>
            <span className="error-banner-text">{error}</span>
            <button className="error-banner-close" onClick={clearError}>
              ✕
            </button>
          </div>
        )}

        {/* Task List */}
        {loading ? (
          <LoadingSpinner message="Loading tasks..." />
        ) : tasks.length === 0 ? (
          <EmptyState
            hasFilters={!!hasActiveFilters}
            onClearFilters={handleClearFilters}
            onCreateTask={() => setShowForm(true)}
          />
        ) : (
          <>
            <div className="task-grid">
              {tasks.map((task) => (
                <ErrorBoundary key={task._id}>
                  <TaskCard
                    task={task}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onStatusChange={handleStatusChange}
                  />
                </ErrorBoundary>
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="pagination">
                <button
                  className="btn btn-sm btn-secondary"
                  disabled={pagination.page <= 1}
                  onClick={() =>
                    setFilters((f) => ({ ...f, page: f.page - 1 }))
                  }
                >
                  ← Previous
                </button>
                <span className="pagination-info">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <button
                  className="btn btn-sm btn-secondary"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() =>
                    setFilters((f) => ({ ...f, page: f.page + 1 }))
                  }
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onCancel={handleCloseForm}
          loading={loading}
        />
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-icon">🗑️</div>
            <h3>Delete Task?</h3>
            <p>This action cannot be undone.</p>
            <div className="confirm-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setConfirmDelete(null)}
              >
                Cancel
              </button>
              <button className="btn btn-danger" onClick={confirmDeletion}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>
          TaskFlow — Built with React + Node.js (MVC) • Comprehensive Error Handling Demo
        </p>
      </footer>
    </div>
  );
}

// ── Wrap entire app in Error Boundary ──
function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

export default App;
