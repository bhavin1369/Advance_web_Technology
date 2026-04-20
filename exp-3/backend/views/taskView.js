/**
 * VIEW Layer — Response Formatter
 * In an API-based MVC, the "View" is responsible for
 * shaping the JSON response sent back to the client.
 * This keeps response structure consistent across all endpoints.
 */

class TaskView {
    /**
     * Format a success response
     */
    static success(res, data, statusCode = 200, message = 'Success') {
        return res.status(statusCode).json({
            success: true,
            message,
            data,
            timestamp: new Date().toISOString(),
        });
    }

    /**
     * Format a paginated list response
     */
    static list(res, data, total, page, limit) {
        return res.status(200).json({
            success: true,
            message: 'Tasks retrieved successfully',
            data,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
            timestamp: new Date().toISOString(),
        });
    }

    /**
     * Format an error response
     */
    static error(res, message, statusCode = 500, errors = null) {
        const response = {
            success: false,
            message,
            timestamp: new Date().toISOString(),
        };
        if (errors) {
            response.errors = errors;
        }
        return res.status(statusCode).json(response);
    }

    /**
     * Format a deletion response
     */
    static deleted(res, message = 'Task deleted successfully') {
        return res.status(200).json({
            success: true,
            message,
            data: null,
            timestamp: new Date().toISOString(),
        });
    }
}

module.exports = TaskView;
