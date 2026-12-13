import { assetUrl } from '../utils/assetUrl';
import { useState } from 'react';
import { ArrowUpRight, Clock, Image as ImageIcon } from 'lucide-react';
import type { ProjectArticle } from '../types/portfolio';

interface ProjectListProps {
  title: string;
  description: string;
  articles: ProjectArticle[];
  onSelect: (article: ProjectArticle) => void;
}

function CardThumbnail({
  src,
  alt,
  disabled,
}: {
  src?: string;
  alt: string;
  disabled?: boolean;
}) {
  const [error, setError] = useState(false);

  return (
    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-slate-800 bg-[#0D1117] sm:h-28 sm:w-28">
      {src && !error ? (
        <img
          src={assetUrl(src)}
          alt={alt}
          onError={() => setError(true)}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-300 ${
            disabled ? 'grayscale opacity-40' : 'group-hover:scale-105'
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-slate-700">
          <ImageIcon className="h-6 w-6 stroke-[1.5]" />
        </div>
      )}
    </div>
  );
}

export function ProjectList({
  title,
  description,
  articles,
  onSelect,
}: ProjectListProps) {
  return (
    <div className="mx-auto max-w-5xl py-4">
      <header className="mb-8 border-b border-slate-800 pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
          {title}
        </h1>
        <p className="mt-2 text-sm text-slate-400">{description}</p>
      </header>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {articles.map((article) => {
          const disabled = Boolean(article.inProgress);

          return (
            <article
              key={article.id}
              onClick={() => {
                if (!disabled) onSelect(article);
              }}
              aria-disabled={disabled}
              className={`group flex items-start gap-4 rounded-xl border p-4 transition-all ${
                disabled
                  ? 'cursor-not-allowed border-slate-800/60 bg-[#11161D]/60 opacity-60'
                  : 'cursor-pointer border-slate-800 bg-[#161B22] hover:border-slate-700 hover:bg-[#192029]'
              }`}
            >
              <CardThumbnail
                src={article.coverImage}
                alt={article.title}
                disabled={disabled}
              />

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-xs text-slate-500">
                    <span className="truncate">{article.date}</span>
                    {disabled ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-700/80 bg-[#0D1117] px-2 py-0.5 text-[11px] text-slate-400">
                        <Clock className="h-3 w-3" />
                        En cours
                      </span>
                    ) : (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-200" />
                    )}
                  </div>

                  <h2
                    className={`text-base font-semibold leading-snug ${
                      disabled
                        ? 'text-slate-400'
                        : 'text-slate-100 group-hover:text-white'
                    }`}
                  >
                    {article.title}
                  </h2>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">
                    {article.subtitle}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-800 bg-[#0D1117] px-2 py-0.5 font-mono text-[11px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}