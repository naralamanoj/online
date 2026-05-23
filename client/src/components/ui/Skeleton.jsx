import React from 'react';

export function Skeleton({ className = '', variant = 'rect' }) {
  const baseClass = 'shimmer bg-muted rounded-lg';
  
  const variants = {
    rect: '',
    circle: 'rounded-full',
    text: 'h-4 w-full rounded-sm'
  };

  return (
    <div className={`${baseClass} ${variants[variant]} ${className}`} />
  );
}

/**
 * Composite Product Card Skeleton
 */
export function ProductCardSkeleton() {
  return (
    <div className="border border-border-custom rounded-2xl bg-card p-4 space-y-4 shadow-xs">
      <Skeleton className="w-full aspect-square rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-2/3" variant="text" />
        <Skeleton className="h-5 w-1/3" variant="text" />
        <Skeleton className="h-3 w-1/2" variant="text" />
      </div>
      <Skeleton className="h-9 w-full rounded-full" />
    </div>
  );
}

export default Skeleton;
