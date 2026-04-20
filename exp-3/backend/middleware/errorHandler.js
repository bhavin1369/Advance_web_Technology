const AppError = require('../utils/AppError');

/**
 * GLOBAL ERROR HANDLING MIDDLEWARE
 * 
 * This is the centralized error handler for the entire Express app.
 * It handles different types of errors:
 *   1. Mongoose Validation Errors
 *   2. Mongoose Cast Errors (invalid ObjectId)
 *   3. Mongoose Duplicate Key Errors
 *   4. Custom AppError (operational errors)
 *   5. Unhandled/Unknown errors
 *
 * In development mode, full error details + stack trace are returned.
 * In production mode, only safe messages are exposed to the client.
 */

// Handle Mongoose CastError (invalid ObjectId)
const handleCastError = (err) => {
    const message = `Invalid ${err.path}: ${err.value}. Please provide a valid ID.`;
    return new AppError(message, 400);
};

// Handle Mongoose Duplicate Key Error
const handleDuplicateKeyError = (err) => {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    const message = `Duplicate value "${value}" for field "${field}". Please use a different value.`;
    return new AppError(message, 409);
};

// Handle Mongoose Validation Errors
const handleValidationError = (err) => {
    const errors = Object.values(err.errors).map((e) => ({
        field: e.path,
        message: e.message,
        value: e.value,
    }));
    const message = 'Validation failed. Please check your input.';
    const error = new AppError(message, 422);
    error.validationErrors = errors;
    return error;
};

// Handle JSON parse errors
const handleSyntaxError = () => {
    return new AppError('Invalid JSON in request body. Please check your input.', 400);
};

// ── Development Error Response ──
const sendErrorDev = (err, res) => {
    res.status(err.statusCode).json({
        success: false,
        message: err.message,
        error: err,
        errors: err.validationErrors || null,
        stack: err.stack,
        timestamp: new Date().toISOString(),
    });
};

// ── Production Error Response ──
const sendErrorProd = (err, res) => {
    // Operational (trusted) errors: send to client
    if (err.isOperational) {
        const response = {
            success: false,
            message: err.message,
            timestamp: new Date().toISOString(),
        };
        if (err.validationErrors) {
            response.errors = err.validationErrors;
        }
        return res.status(err.statusCode).json(response);
    }

    // Programming or unknown errors: don't leak details
    console.error('💥 UNEXPECTED ERROR:', err);
    res.status(500).json({
        success: false,
        message: 'Something went wrong. Please try again later.',
        timestamp: new Date().toISOString(),
    });
};

// ── Main Error Middleware ──
const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || 'Internal Server Error';

    console.error(`❌ [${req.method}] ${req.originalUrl} — ${err.message}`);

    if (process.env.NODE_ENV === 'development') {
        // In dev, also transform known error types for clarity
        let error = { ...err, message: err.message, stack: err.stack };

        if (err.name === 'CastError') error = handleCastError(err);
        if (err.code === 11000) error = handleDuplicateKeyError(err);
        if (err.name === 'ValidationError') error = handleValidationError(err);
        if (err.type === 'entity.parse.failed') error = handleSyntaxError();

        sendErrorDev(error, res);
    } else {
        let error = { ...err, message: err.message };

        if (err.name === 'CastError') error = handleCastError(err);
        if (err.code === 11000) error = handleDuplicateKeyError(err);
        if (err.name === 'ValidationError') error = handleValidationError(err);
        if (err.type === 'entity.parse.failed') error = handleSyntaxError();

        sendErrorProd(error, res);
    }
};

module.exports = errorHandler;
