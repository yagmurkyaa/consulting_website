import { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
}

export default function MediaFrame({
  src,
  alt,
  fallbackTitle = 'MERİDYEN Danışmanlık',
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-obsidian-800 via-obsidian-900 to-pine-900 text-white ${className}`}
      >
        <Compass className="mb-3 h-7 w-7 text-pine-100" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-wide text-slate-100">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-obsidian-900 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
