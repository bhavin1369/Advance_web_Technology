/**
 * LoadingSpinner View Component
 */
const LoadingSpinner = ({ message = 'Loading...' }) => {
    return (
        <div className="loading-container">
            <div className="loading-spinner">
                <div className="spinner-ring">
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
                <p className="loading-text">{message}</p>
            </div>
        </div>
    );
};

export default LoadingSpinner;
