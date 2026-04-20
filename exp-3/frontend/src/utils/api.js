import axios from 'axios';
import toast from 'react-hot-toast';

/**
 * Axios API Client with Interceptors for Error Handling
 * 
 * ── Request Interceptor: Attaches headers, logs outgoing requests
 * ── Response Interceptor: Extracts data on success, shows toasts on error
 */
const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    timeout: 10000, // 10 second timeout
    headers: {
        'Content-Type': 'application/json',
    },
});

// ── Request Interceptor ──
api.interceptors.request.use(
    (config) => {
        // Could add auth tokens here
        return config;
    },
    (error) => {
        toast.error('Failed to send request. Please check your connection.');
        return Promise.reject(error);
    }
);

// ── Response Interceptor ──
api.interceptors.response.use(
    (response) => {
        return response.data; // Unwrap data for cleaner usage
    },
    (error) => {
        // Network error (no response from server)
        if (!error.response) {
            toast.error('🔌 Network error — server may be offline');
            return Promise.reject({
                success: false,
                message: 'Network error. Please check if the server is running.',
                errors: null,
            });
        }

        const { data, status } = error.response;

        // Handle different HTTP error codes
        switch (status) {
            case 400:
                toast.error(data.message || 'Bad request. Please check your input.');
                break;
            case 404:
                toast.error(data.message || 'Resource not found.');
                break;
            case 409:
                toast.error(data.message || 'A conflict occurred.');
                break;
            case 422:
                // Validation errors — show individual field errors
                if (data.errors && data.errors.length > 0) {
                    data.errors.forEach((err) => {
                        toast.error(`${err.field}: ${err.message}`);
                    });
                } else {
                    toast.error(data.message || 'Validation failed.');
                }
                break;
            case 429:
                toast.error('Too many requests. Please slow down.');
                break;
            case 500:
                toast.error('Server error. Our team has been notified.');
                break;
            default:
                toast.error(data.message || 'An unexpected error occurred.');
        }

        return Promise.reject(data);
    }
);

export default api;
