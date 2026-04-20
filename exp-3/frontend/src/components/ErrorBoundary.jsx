import React from 'react';

/**
 * REACT ERROR BOUNDARY
 * 
 * Catches JavaScript errors anywhere in the component tree below it,
 * logs the errors, and renders a fallback UI instead of crashing the app.
 * 
 * This is a CLASS component because React Error Boundaries
 * can only be implemented with class components (as of React 18).
 */
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null,
        };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        // Log error to console (in production, send to error reporting service)
        console.error('🔥 ErrorBoundary caught an error:', error, errorInfo);

        this.setState({ errorInfo });
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null, errorInfo: null });
    };

    render() {
        if (this.state.hasError) {
            // Check if a custom fallback was provided
            if (this.props.fallback) {
                return this.props.fallback({
                    error: this.state.error,
                    resetError: this.handleReset,
                });
            }

            // Default fallback UI
            return (
                <div className="error-boundary">
                    <div className="error-boundary-content">
                        <div className="error-icon">⚠️</div>
                        <h2>Something went wrong</h2>
                        <p className="error-message">
                            {this.state.error?.message || 'An unexpected error occurred in this component.'}
                        </p>
                        {this.state.errorInfo && (
                            <details className="error-details">
                                <summary>Technical Details</summary>
                                <pre>{this.state.errorInfo.componentStack}</pre>
                            </details>
                        )}
                        <div className="error-actions">
                            <button className="btn btn-primary" onClick={this.handleReset}>
                                Try Again
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => window.location.reload()}
                            >
                                Reload Page
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
