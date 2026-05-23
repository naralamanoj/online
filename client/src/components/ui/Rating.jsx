import React from 'react';
import { Star, StarHalf } from 'lucide-react';

export function Rating({ value = 0, count = 0, size = 16, className = '' }) {
  const stars = [];
  const roundedValue = Math.round(value * 2) / 2; // round to nearest 0.5

  for (let i = 1; i <= 5; i++) {
    if (i <= roundedValue) {
      stars.push(<Star key={i} size={size} className="fill-amber-400 stroke-amber-400 shrink-0" />);
    } else if (i - 0.5 === roundedValue) {
      stars.push(<StarHalf key={i} size={size} className="fill-amber-400 stroke-amber-400 shrink-0" />);
    } else {
      stars.push(<Star key={i} size={size} className="text-muted-foreground/30 stroke-current shrink-0" />);
    }
  }

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex items-center">{stars}</div>
      {count > 0 && (
        <span className="text-xs text-muted-foreground">({count})</span>
      )}
    </div>
  );
}

export default Rating;
