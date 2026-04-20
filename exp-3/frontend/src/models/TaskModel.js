/**
 * FRONTEND MODEL LAYER
 * Encapsulates all API calls related to Tasks.
 * The controller (hooks) call these methods.
 * This keeps API logic separate from UI logic.
 */
import api from '../utils/api';

const TaskModel = {
    // Fetch all tasks with optional filters
    async getAll(params = {}) {
        return api.get('/tasks', { params });
    },

    // Fetch a single task by ID
    async getById(id) {
        return api.get(`/tasks/${id}`);
    },

    // Create a new task
    async create(taskData) {
        return api.post('/tasks', taskData);
    },

    // Update an existing task
    async update(id, taskData) {
        return api.put(`/tasks/${id}`, taskData);
    },

    // Delete a task
    async delete(id) {
        return api.delete(`/tasks/${id}`);
    },

    // Get task statistics
    async getStats() {
        return api.get('/tasks/stats');
    },
};

export default TaskModel;
