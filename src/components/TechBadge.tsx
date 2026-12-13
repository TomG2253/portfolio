import { useState } from 'react';
import type { TechItem } from '../types/portfolio';

export function TechBadge({ name, iconSlug }: TechItem) {
  const [hasError, setHasError] = useState(false);

  return (
    <span className="group inline-flex items-center gap-2 rounded-md border border-slate-800 bg-[#161B22] px-2.5 py-1 font-mono text-xs text-slate-300 transition-colors hover:border-slate-600 hover:bg-[#1C2128] hover:text-white">
      {iconSlug && !hasError && (
        <img
          src={`https://cdn.simpleicons.org/${iconSlug}`}
          alt=""
          aria-hidden="true"
          onError={() => setHasError(true)}
          className="h-3.5 w-3.5 shrink-0"
          loading="lazy"
        />
      )}
      <span>{name}</span>
    </span>
  );
}