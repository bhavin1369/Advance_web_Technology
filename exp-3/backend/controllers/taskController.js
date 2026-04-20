const Task = require('../models/Task');
const TaskView = require('../views/taskView');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

/**
 * CONTROLLER Layer — Business Logic
 * Each method uses asyncHandler to auto-catch async errors.
 * Errors are thrown using AppError with proper HTTP codes.
 * Responses are formatted via the TaskView (View layer).
 */

// @desc    Get all tasks (with filtering, sorting, pagination)
// @route   GET /api/tasks
exports.getTasks = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Build filter object
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.search) {
        filter.title = { $regex: req.query.search, $options: 'i' };
    }

    // Build sort object
    let sort = { createdAt: -1 }; // default: newest first
    if (req.query.sortBy) {
        const order = req.query.order === 'asc' ? 1 : -1;
        sort = { [req.query.sortBy]: order };
    }

    const [tasks, total] = await Promise.all([
        Task.find(filter).sort(sort).skip(skip).limit(limit),
        Task.countDocuments(filter),
    ]);

    TaskView.list(res, tasks, total, page, limit);
});

// @desc    Get single task by ID
// @route   GET /api/tasks/:id
exports.getTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        throw new AppError(`Task not found with ID: ${req.params.id}`, 404);
    }

    TaskView.success(res, task, 200, 'Task retrieved successfully');
});

// @desc    Create a new task
// @route   POST /api/tasks
exports.createTask = asyncHandler(async (req, res) => {
    const { title, description, status, priority, dueDate } = req.body;

    const task = await Task.create({
        title,
        description,
        status,
        priority,
        dueDate,
    });

    TaskView.success(res, task, 201, 'Task created successfully');
});

// @desc    Update a task
// @route   PUT /api/tasks/:id
exports.updateTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        throw new AppError(`Task not found with ID: ${req.params.id}`, 404);
    }

    // Only update provided fields
    const allowedFields = ['title', 'description', 'status', 'priority', 'dueDate'];
    allowedFields.forEach((field) => {
        if (req.body[field] !== undefined) {
            task[field] = req.body[field];
        }
    });

    const updatedTask = await task.save({ runValidators: true });

    TaskView.success(res, updatedTask, 200, 'Task updated successfully');
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
exports.deleteTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        throw new AppError(`Task not found with ID: ${req.params.id}`, 404);
    }

    await task.deleteOne();

    TaskView.deleted(res);
});

// @desc    Get task statistics
// @route   GET /api/tasks/stats
exports.getTaskStats = asyncHandler(async (req, res) => {
    const stats = await Task.aggregate([
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 },
            },
        },
    ]);

    const priorityStats = await Task.aggregate([
        {
            $group: {
                _id: '$priority',
                count: { $sum: 1 },
            },
        },
    ]);

    const totalTasks = await Task.countDocuments();

    const formattedStats = {
        total: totalTasks,
        byStatus: stats.reduce((acc, s) => ({ ...acc, [s._id]: s.count }), {}),
        byPriority: priorityStats.reduce((acc, p) => ({ ...acc, [p._id]: p.count }), {}),
    };

    TaskView.success(res, formattedStats, 200, 'Task statistics retrieved');
});
