import { assetUrl } from '../utils/assetUrl';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Expand, ExternalLink, FileText, X } from 'lucide-react';
import type { ArticleImage, ProjectArticle } from '../types/portfolio';

function FigureImage({
  image,
  onZoom,
  compact = true,
}: {
  image: ArticleImage;
  onZoom: (image: ArticleImage) => void;
  compact?: boolean;
}) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;

  return (
    <figure className="overflow-hidden rounded-lg border border-slate-800 bg-[#161B22]">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onZoom(image)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onZoom(image);
          }
        }}
        aria-label={`Agrandir l'image : ${image.caption}`}
        className="group relative cursor-zoom-in overflow-hidden bg-[#0D1117]"
      >
        <img
          src={assetUrl(image.src)}
          alt={image.caption}
          onError={() => setMissing(true)}
          loading="lazy"
          className={`mx-auto block w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.01] ${
            compact ? 'max-h-[520px]' : 'h-auto w-full'
          }`}
        />
        <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center justify-center rounded-md border border-slate-700/80 bg-slate-950/80 p-2 text-slate-200 opacity-75 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Expand className="h-4 w-4" />
        </span>
      </div>
      <figcaption className="border-t border-slate-800/80 px-4 py-2.5 font-mono text-xs text-slate-400">
        {image.caption}
      </figcaption>
    </figure>
  );
}

export function ArticleReader({
  article,
  onClose,
  hideBackButton,
}: {
  article: ProjectArticle;
  onClose?: () => void;
  hideBackButton?: boolean;
}) {
  const [zoomedImage, setZoomedImage] = useState<ArticleImage | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (zoomedImage) {
        setZoomedImage(null);
        return;
      }
      if (!hideBackButton && onClose) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomedImage, hideBackButton, onClose]);

  useEffect(() => {
    if (!zoomedImage) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [zoomedImage]);

  const pdfList =
    article.pdfs ??
    (article.pdfUrl ? [{ label: 'Document PDF', url: article.pdfUrl }] : []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mx-auto max-w-3xl py-4"
      >
        {!hideBackButton && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux projets
          </button>
        )}

        <header className="space-y-4 border-b border-slate-800 pb-8">
          <p className="font-mono text-xs text-slate-400">{article.date}</p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
            {article.title}
          </h1>
          <p className="text-[15px] leading-relaxed text-slate-400">
            {article.subtitle}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-slate-800 bg-[#161B22] px-2.5 py-0.5 font-mono text-xs text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {(pdfList.length > 0 || article.repoUrl || article.liveUrl) && (
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono">
              {pdfList.map((pdf, index) => (
                <a
                  key={index}
                  href={assetUrl(pdf.url)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-400 underline underline-offset-4 hover:text-sky-300"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {pdf.label}
                </a>
              ))}

              {article.repoUrl && (
                <a
                  href={article.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-400 underline underline-offset-4 hover:text-sky-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Code source (GitHub)
                </a>
              )}

              {article.liveUrl && (
                <a
                  href={article.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-400 underline underline-offset-4 hover:text-sky-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {article.liveLabel ?? 'Accéder à l’application'}
                </a>
              )}
            </div>
          )}
        </header>

        {article.featuredImage && (
          <div className="my-8">
            <FigureImage
              image={article.featuredImage}
              onZoom={setZoomedImage}
              compact={false}
            />
          </div>
        )}

        {article.youtubeId && (
          <div className="my-8 aspect-video overflow-hidden rounded-lg border border-slate-800 bg-[#0D1117]">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${article.youtubeId}`}
              title={article.title}
              className="h-full w-full"
              allowFullScreen
            />
          </div>
        )}

        <div className="mt-8 space-y-10">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-lg font-medium text-slate-100">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-[15px] leading-relaxed text-slate-300"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-300 marker:text-sky-400">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.codeSnippet && (
                <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-[#0D1117] p-4 font-mono text-xs leading-relaxed text-slate-300">
                  <code>{section.codeSnippet}</code>
                </pre>
              )}

              {section.images && section.images.length > 0 && (
                <div className="space-y-4 pt-2">
                  {section.images.map((img, iIdx) => (
                    <FigureImage
                      key={iIdx}
                      image={img}
                      onZoom={setZoomedImage}
                    />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label="Fermer l'aperçu"
              className="fixed right-4 top-4 z-50 inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 p-2 text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.figure
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] max-w-[94vw] flex-col overflow-hidden rounded-lg border border-slate-800 bg-[#161B22] shadow-2xl"
            >
              <div className="flex items-center justify-center overflow-auto bg-[#0D1117]">
                <img
                  src={assetUrl(zoomedImage.src)}
                  alt={zoomedImage.caption}
                  className="max-h-[80vh] w-auto max-w-[92vw] object-contain"
                />
              </div>
              <figcaption className="border-t border-slate-800 px-4 py-3 font-mono text-xs text-slate-300">
                {zoomedImage.caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}