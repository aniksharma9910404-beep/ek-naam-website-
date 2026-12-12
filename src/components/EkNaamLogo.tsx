import React from 'react';

interface EkNaamLogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const EkNaamLogo: React.FC<EkNaamLogoProps> = ({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-[#FAF7F2]' : 'text-[#141413]';
  const strokeGold = variant === 'light' ? '#D4B475' : '#9E7B3B';
  const fillGold = variant === 'light' ? '#B8924A' : '#B8924A';
  const borderAccent = variant === 'light' ? 'rgba(212, 180, 117, 0.4)' : 'rgba(158, 123, 59, 0.45)';

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  }[size];

  const wordmarkSizes = {
    sm: 'text-lg tracking-[0.22em]',
    md: 'text-xl sm:text-[22px] tracking-[0.24em]',
    lg: 'text-2xl sm:text-3xl tracking-[0.26em]',
  }[size];

  return (
    <span className={`inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="12"
          stroke={borderAccent}
          strokeWidth="1.25"
        />
        {/* Rising Aromatic Flame / Sacred Drop */}
        <path
          d="M32 11.5C32 11.5 26.8 19.2 26.8 24.3C26.8 27.3 29.1 29.6 32 29.6C34.9 29.6 37.2 27.3 37.2 24.3C37.2 19.2 32 11.5 32 11.5Z"
          stroke={strokeGold}
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 18.8C30.4 21.4 29.7 23.2 29.7 24.7C29.7 26 30.7 27.1 32 27.1C33.3 27.1 34.3 26 34.3 24.7C34.3 23.2 33.6 21.4 32 18.8Z"
          fill={fillGold}
        />
        {/* Architectural Lotus Burner Vessel */}
        <path
          d="M17.5 37.5C21.8 37.5 26.3 35.4 32 32C37.7 35.4 42.2 37.5 46.5 37.5C44.4 43 38.7 46.5 32 46.5C25.3 46.5 19.6 43 17.5 37.5Z"
          stroke={strokeGold}
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 50.5H41.5"
          stroke={fillGold}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <circle cx="32" cy="39.5" r="2" fill={strokeGold} />
      </svg>

      {showWordmark && (
        <span className={`font-display font-semibold uppercase leading-none ${wordmarkSizes} ${textColor}`}>
          EK NAAM
        </span>
      )}
    </span>
  );
};
