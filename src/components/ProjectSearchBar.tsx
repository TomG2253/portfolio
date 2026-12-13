import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import type { ProjectArticle } from '../types/portfolio';

interface ProjectSearchBarProps {
  onSelectProject: (article: ProjectArticle) => void;
}

const CATEGORY_LABELS: Record<ProjectArticle['category'], string> = {
  stage: 'Stage',
  'projets-tech': 'Technique',
  'projets-comm': 'Communication',
  'projets-perso': 'Projet perso',
  'chant-choral': 'Chant choral',
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function ProjectSearchBar({ onSelectProject }: ProjectSearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      } else if (event.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const results = useMemo(() => {
    const terms = normalizeText(query.trim()).split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];

    return ARTICLES.filter((article) => {
      const searchableContent = normalizeText(
        [
          article.title,
          article.subtitle,
          article.date,
          ...article.tags,
          ...article.sections.flatMap((section) => [
            section.heading,
            ...section.paragraphs,
            ...(section.bullets ?? []),
          ]),
        ].join(' ')
      );

      return terms.every((term) => searchableContent.includes(term));
    }).slice(0, 8);
  }, [query]);

  const handleChoose = (article: ProjectArticle) => {
    setQuery('');
    setIsOpen(false);
    onSelectProject(article);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          placeholder="Rechercher un projet, une techno (React, Kotlin, GANTT...)"
          aria-label="Rechercher un projet par mots-clés"
          className="w-full rounded-lg border border-slate-800 bg-[#161B22] py-1.5 pl-9 pr-16 text-xs text-slate-100 placeholder-slate-500 transition-colors focus:border-sky-500/60 focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Effacer la recherche"
            className="absolute right-2.5 rounded p-0.5 text-slate-400 hover:text-slate-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute right-2.5 hidden rounded border border-slate-700/80 bg-[#0D1117] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-block">
            Ctrl K
          </kbd>
        )}
      </div>

      {isOpen && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-lg border border-slate-800 bg-[#161B22] shadow-2xl">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-xs text-slate-400">
              Aucun projet trouvé pour « {query.trim()} ».
            </p>
          ) : (
            <ul className="max-h-80 divide-y divide-slate-800/80 overflow-y-auto">
              {results.map((article) => (
                <li key={article.id}>
                  <button
                    type="button"
                    onClick={() => handleChoose(article)}
                    className="group flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-800/60"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded border border-slate-700/80 bg-[#0D1117] px-1.5 py-0.5 font-mono text-[10px] text-sky-400">
                          {CATEGORY_LABELS[article.category]}
                        </span>
                        {article.inProgress && (
                          <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                            En cours
                          </span>
                        )}
                      </div>
                      <p className="truncate text-xs font-medium text-slate-100 group-hover:text-sky-300">
                        {article.title}
                      </p>
                      <p className="truncate font-mono text-[11px] text-slate-400">
                        {article.tags.join(' · ')}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}