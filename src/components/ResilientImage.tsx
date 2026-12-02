import { useState } from 'react';
import { Eye } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-surface to-secondary-container/40 text-on-surface p-8 text-center ${className}`}
      >
        <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary-container inline-flex items-center justify-center mb-4">
          <Eye className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="font-headline text-xl font-semibold text-on-surface">
          {fallbackTitle}
        </span>
        {fallbackSubtitle && (
          <span className="mt-1 type-body-sm text-on-surface-variant max-w-xs">
            {fallbackSubtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
