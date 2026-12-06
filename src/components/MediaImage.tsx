import { useState } from 'react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export function MediaImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  eager = false,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#16161B] text-[#71717A] p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#52525B]">
          AURORA ARCHIVE
        </span>
        <span className="mt-2 text-xs text-[#A1A1AA] line-clamp-2 max-w-[220px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
