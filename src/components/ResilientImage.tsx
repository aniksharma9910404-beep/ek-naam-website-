import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  zoomScale?: number;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  zoomScale = 1,
  loading = 'lazy',
  fallbackTitle = 'EK NAAM',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F1ECE1] via-[#E5DDD0] to-[#D8CEBE] text-[#141413] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="w-10 h-10 mb-3 text-[#8C6B2E]"
          aria-hidden="true"
        >
          <path
            d="M32 12C32 12 27 19 27 24C27 26.8 29.2 29 32 29C34.8 29 37 26.8 37 24C37 19 32 12 32 12Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M18 37C22 37 26.5 35 32 32C37.5 35 42 37 46 37C44 42.5 38.5 46 32 46C25.5 46 20 42.5 18 37Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <span className="font-display text-lg tracking-wide text-[#141413]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{
        objectPosition,
        transform: zoomScale !== 1 ? `scale(${zoomScale})` : undefined,
      }}
      className={className}
    />
  );
};
