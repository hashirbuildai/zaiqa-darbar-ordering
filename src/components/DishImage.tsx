import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
  imagePosition?: string;
}

export function DishImage({ src, alt, className = '', imagePosition = '' }: DishImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#1f1d1a] via-[#18181c] to-[#121215] text-[#A3A09A] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-[#E69B2E]/25 bg-[#E69B2E]/10 text-[#E69B2E]">
          <UtensilsCrossed className="h-5 w-5" />
        </div>
        <span className="max-w-[80%] truncate text-center text-xs font-medium tracking-wide text-[#F5F3EF]/80">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#18181c] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imagePosition}`}
      />
    </div>
  );
}
