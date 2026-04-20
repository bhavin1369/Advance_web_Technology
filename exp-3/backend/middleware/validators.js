const { body, validationResult } = require('express-validator');
const AppError = require('../utils/AppError');

/**
 * REQUEST VALIDATION MIDDLEWARE
 * Uses express-validator to validate request bodies
 * before they reach the controller.
 */

// Helper: Check validation results and throw if invalid
const checkValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const formattedErrors = errors.array().map((err) => ({
            field: err.path,
            message: err.msg,
            value: err.value,
        }));

        const error = new AppError('Validation failed. Please check your input.', 422);
        error.validationErrors = formattedErrors;
        return next(error);
    }
    next();
};

// Validation rules for creating a task
const validateTask = [
    body('title')
        .notEmpty()
        .withMessage('Title is required')
        .isLength({ min: 3, max: 100 })
        .withMessage('Title must be between 3 and 100 characters')
        .trim(),

    body('description')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Description cannot exceed 500 characters')
        .trim(),

    body('status')
        .optional()
        .isIn(['pending', 'in-progress', 'completed'])
        .withMessage('Status must be: pending, in-progress, or completed'),

    body('priority')
        .optional()
        .isIn(['low', 'medium', 'high'])
        .withMessage('Priority must be: low, medium, or high'),

    body('dueDate')
        .optional()
        .isISO8601()
        .withMessage('Due date must be a valid date format (ISO 8601)'),

    checkValidation,
];

// Validation rules for updating a task (all fields optional)
const validateTaskUpdate = [
    body('title')
        .optional()
        .isLength({ min: 3, max: 100 })
        .withMessage('Title must be between 3 and 100 characters')
        .trim(),

    body('description')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Description cannot exceed 500 characters')
        .trim(),

    body('status')
        .optional()
        .isIn(['pending', 'in-progress', 'completed'])
        .withMessage('Status must be: pending, in-progress, or completed'),

    body('priority')
        .optional()
        .isIn(['low', 'medium', 'high'])
        .withMessage('Priority must be: low, medium, or high'),

    body('dueDate')
        .optional()
        .isISO8601()
        .withMessage('Due date must be a valid date format (ISO 8601)'),

    checkValidation,
];

module.exports = { validateTask, validateTaskUpdate };
