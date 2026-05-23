import React from 'react';

export function Card({ children, className = '', ...props }) {
    return (
        <div
            className={`bg-card border border-border-custom rounded-3xl shadow-xs overflow-hidden ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ title, subtitle, className = '' }) {
    return (
        <div className={`p-6 pb-2 ${className}`}>
            <h3 className="text-xl font-bold text-foreground">{title}</h3>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>
    );
}

export function CardContent({ children, className = '' }) {
    return <div className={`p-6 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
    return <div className={`p-6 pt-2 bg-muted/30 border-t border-border-custom ${className}`}>{children}</div>;
}

export default Card;
