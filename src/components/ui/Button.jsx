import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    return (
        <button
            className={`custom-button ${variant} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
