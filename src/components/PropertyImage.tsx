import { useEffect, useState } from 'react';
import { cn } from '../utils/cn';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right';
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

const POSITION_CLASS: Record<NonNullable<PropertyImageProps['objectPosition']>, string> = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
  left: 'object-left',
  right: 'object-right',
};

export function PropertyImage({
  src,
  alt,
  className,
  objectPosition = 'center',
  loading = 'lazy',
  fallbackLabel,
}: PropertyImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B2722] via-[#1E1C19] to-[#151515] p-6 text-center text-ivory',
          className
        )}
      >
        <div className="flex h-10 w-10 items-center justify-center border border-gold/60 font-serif text-lg text-gold-light">
          E
        </div>
        <span className="mt-3 font-serif text-lg font-light tracking-wide text-ivory/90">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={cn('h-full w-full object-cover', POSITION_CLASS[objectPosition], className)}
    />
  );
}
