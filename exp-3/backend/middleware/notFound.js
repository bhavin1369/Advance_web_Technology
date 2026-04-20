const AppError = require('../utils/AppError');

/**
 * 404 Not Found Handler
 * Catches requests to undefined routes and creates an AppError.
 */
const notFoundHandler = (req, res, next) => {
    next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

module.exports = notFoundHandler;
