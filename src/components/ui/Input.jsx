import React from 'react';

const Input = React.forwardRef(({ label, error, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
        <div className="input-field-container">
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                </label>
            )}
            <input
                id={inputId}
                ref={ref}
                className={`custom-input ${error ? 'input-error' : ''}`}
                {...props}
            />
            {error && <span className="error-message">⚠ {error}</span>}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
