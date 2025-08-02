import React from 'react'

function Button({
    children,
    type = 'button',
    bgColor = 'bg-indigo-600',
    hoverBgColor = 'hover:bg-indigo-700',
    textColor = 'text-white',
    className = '',
    size = 'medium',
    fullWidth = false,
    ...props
}) {
    const sizeClasses = {
        small: 'px-3 py-1.5 text-sm',
        medium: 'px-4 py-2 text-base',
        large: 'px-6 py-3 text-lg'
    }

    return (
        <button
            className={`
                rounded-lg
                font-medium
                transition-colors
                duration-200
                focus:outline-none
                focus:ring-2
                focus:ring-indigo-500
                focus:ring-offset-2
                disabled:opacity-50
                disabled:cursor-not-allowed
                ${sizeClasses[size]}
                ${bgColor}
                ${hoverBgColor}
                ${textColor}
                ${fullWidth ? 'w-full' : ''}
                ${className}
            `}
            type={type}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button
