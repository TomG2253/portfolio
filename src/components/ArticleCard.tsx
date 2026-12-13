import { ArrowUpRight } from 'lucide-react';
import type { ProjectArticle } from '../types/portfolio';

interface ArticleCardProps {
  article: ProjectArticle;
  onSelect: (article: ProjectArticle) => void;
}

export function ArticleCard({ article, onSelect }: ArticleCardProps) {
  return (
    <article
      onClick={() => onSelect(article)}
      className="group cursor-pointer py-6 border-b border-zinc-800/80 transition-colors hover:border-zinc-700"
    >
      <div className="flex items-baseline justify-between gap-4 text-xs font-mono text-zinc-500 mb-2">
        <span>{article.date}</span>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-medium text-zinc-100 group-hover:text-white transition-colors">
            {article.title}
          </h3>
          <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed max-w-2xl">
            {article.subtitle}
          </p>
        </div>

        <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}