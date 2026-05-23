import React from 'react';

export function Input({
  label,
  error,
  type = 'text',
  className = '',
  id,
  ...props
}) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-semibold text-muted-foreground ml-1"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={type}
          className={`
            w-full h-11 px-4 rounded-xl border bg-background text-sm
            transition-all duration-200 outline-none
            placeholder:text-muted-foreground/50
            focus:ring-2 focus:ring-brand/20
            ${error 
              ? 'border-red-500 focus:border-red-500' 
              : 'border-border-custom focus:border-brand'
            }
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-[11px] text-red-500 font-medium ml-1 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
