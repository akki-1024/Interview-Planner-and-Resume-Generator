import "./ErrorBanner.scss";

const ErrorBanner = ({ message, onDismiss, className = "" }) => {
    if (!message) return null;

    return (
        <div
            className={`error-banner ${className}`.trim()}
            role="alert"
            aria-live="assertive"
        >
            <svg
                className="error-banner__icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>

            <p className="error-banner__message">{message}</p>

            {onDismiss && (
                <button
                    type="button"
                    className="error-banner__dismiss"
                    onClick={onDismiss}
                    aria-label="Dismiss error"
                >
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>
            )}
        </div>
    );
};

export default ErrorBanner;
