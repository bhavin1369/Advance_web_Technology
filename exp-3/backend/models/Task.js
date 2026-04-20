const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Task title is required'],
            trim: true,
            maxlength: [100, 'Title cannot exceed 100 characters'],
            minlength: [3, 'Title must be at least 3 characters'],
        },
        description: {
            type: String,
            trim: true,
            maxlength: [500, 'Description cannot exceed 500 characters'],
            default: '',
        },
        status: {
            type: String,
            enum: {
                values: ['pending', 'in-progress', 'completed'],
                message: 'Status must be: pending, in-progress, or completed',
            },
            default: 'pending',
        },
        priority: {
            type: String,
            enum: {
                values: ['low', 'medium', 'high'],
                message: 'Priority must be: low, medium, or high',
            },
            default: 'medium',
        },
        dueDate: {
            type: Date,
            validate: {
                validator: function (value) {
                    // Only validate on new documents, not updates
                    if (this.isNew && value) {
                        return value >= new Date();
                    }
                    return true;
                },
                message: 'Due date must be in the future',
            },
        },
    },
    {
        timestamps: true,
    }
);

// Index for efficient querying
taskSchema.index({ status: 1, priority: 1, createdAt: -1 });

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
