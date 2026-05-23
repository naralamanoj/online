import React from 'react';

export function Button({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-brand hover:bg-brand/90 text-brand-foreground shadow-sm hover:shadow-md active:scale-98',
    secondary: 'bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-sm',
    outline: 'border border-border-custom bg-transparent hover:bg-muted text-foreground',
    ghost: 'bg-transparent hover:bg-muted text-muted-foreground hover:text-foreground',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-sm'
  };

  const sizes = {
    sm: 'px-4 h-8 text-xs',
    md: 'px-5 h-10 text-sm',
    lg: 'px-6 h-12 text-base'
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
}

export default Button;
