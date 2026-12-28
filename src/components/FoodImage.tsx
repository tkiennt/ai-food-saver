import React, { useState } from 'react';
import { LeafBrandIcon } from './Icons';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const FoodImage: React.FC<FoodImageProps> = ({
  src,
  alt,
  className = 'w-16 h-16 rounded-xl',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`${className} bg-[#E8F3EB] text-[#166534] flex items-center justify-center shrink-0`}
        role="img"
        aria-label={alt}
      >
        <LeafBrandIcon className="w-6 h-6 opacity-80" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={400}
      height={400}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={`${className} object-cover bg-[#EFECE3] shrink-0`}
    />
  );
};
