import { useState, useCallback } from 'react';
import TaskModel from '../models/TaskModel';
import toast from 'react-hot-toast';

/**
 * FRONTEND CONTROLLER LAYER (Custom Hook)
 * 
 * In React's MVC pattern, the "controller" lives as a custom hook.
 * It manages state, calls the model, and exposes data + actions 
 * to the view (components).
 * 
 * Error handling is done at every level:
 *  - Model layer (API interceptors show toasts)
 *  - Controller layer (catches errors, updates loading/error state)
 *  - View layer (ErrorBoundary catches render errors)
 */
const useTaskController = () => {
    const [tasks, setTasks] = useState([]);
    const [currentTask, setCurrentTask] = useState(null);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: 10,
        totalPages: 0,
    });

    // ── Fetch all tasks ──
    const fetchTasks = useCallback(async (params = {}) => {
        setLoading(true);
        setError(null);
        try {
            const response = await TaskModel.getAll(params);
            setTasks(response.data);
            if (response.pagination) {
                setPagination(response.pagination);
            }
        } catch (err) {
            setError(err.message || 'Failed to fetch tasks');
            setTasks([]);
        } finally {
            setLoading(false);
        }
    }, []);

    // ── Fetch single task ──
    const fetchTask = useCallback(async (id) => {
        setLoading(true);
        setError(null);
        try {
            const response = await TaskModel.getById(id);
            setCurrentTask(response.data);
            return response.data;
        } catch (err) {
            setError(err.message || 'Failed to fetch task');
            setCurrentTask(null);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    // ── Create task ──
    const createTask = useCallback(async (taskData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await TaskModel.create(taskData);
            toast.success('✅ Task created successfully!');
            return response.data;
        } catch (err) {
            setError(err.message || 'Failed to create task');
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    // ── Update task ──
    const updateTask = useCallback(async (id, taskData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await TaskModel.update(id, taskData);
            toast.success('✅ Task updated successfully!');
            // Update in local state
            setTasks((prev) =>
                prev.map((t) => (t._id === id ? response.data : t))
            );
            return response.data;
        } catch (err) {
            setError(err.message || 'Failed to update task');
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    // ── Delete task ──
    const deleteTask = useCallback(async (id) => {
        setLoading(true);
        setError(null);
        try {
            await TaskModel.delete(id);
            toast.success('🗑️ Task deleted');
            // Remove from local state
            setTasks((prev) => prev.filter((t) => t._id !== id));
            return true;
        } catch (err) {
            setError(err.message || 'Failed to delete task');
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    // ── Fetch stats ──
    const fetchStats = useCallback(async () => {
        try {
            const response = await TaskModel.getStats();
            setStats(response.data);
        } catch (err) {
            // Stats are non-critical, don't show error state
            console.error('Could not fetch stats:', err);
        }
    }, []);

    // ── Clear error ──
    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        // State
        tasks,
        currentTask,
        stats,
        loading,
        error,
        pagination,
        // Actions
        fetchTasks,
        fetchTask,
        createTask,
        updateTask,
        deleteTask,
        fetchStats,
        clearError,
    };
};

export default useTaskController;
