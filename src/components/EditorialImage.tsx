import { useState } from 'react';
import { Hand } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  darkSurface?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  priority = false,
  darkSurface = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden ${aspectClassName} ${
          darkSurface
            ? 'bg-[#19202B] border border-white/10'
            : 'bg-[#ECEEEB] border border-[#E2E5EA]'
        }`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center p-6 text-center ${
              darkSurface
                ? 'bg-gradient-to-br from-[#1B365D]/40 via-[#10141A] to-[#1C2430] text-white/80'
                : 'bg-gradient-to-br from-[#EEF1F5] via-[#F7F8FA] to-[#E5E9F0] text-[#1B365D]'
            }`}
          >
            <Hand className="mb-3 h-8 w-8 opacity-60" strokeWidth={1.5} aria-hidden="true" />
            <p className="font-editorial text-sm font-medium max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`mt-2.5 font-editorial text-xs italic leading-relaxed ${
            darkSurface ? 'text-slate-400' : 'text-[#525866]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
