import { assetUrl } from '../utils/assetUrl';
import { Download, FileText } from 'lucide-react';
import { VideoEmbed } from './VideoEmbed';

const PRESENTATION_YOUTUBE_ID = 'cPGpGN9VEk0'; // Renseigner l'ID YouTube une fois la vidéo publiée

export function PresentationView() {
  return (
    <div className="max-w-3xl space-y-8">
      <div className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
          Étudiant en informatique
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-100">
          Tom Gaudin
        </h1>
        <p className="text-[15px] leading-relaxed text-slate-400">
          Étudiant en 3e année de BUT Informatique à l’IUT de Laval. Ce portfolio présente mon parcours, mon stage ainsi que mes projets académiques, personnels et musicaux.
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500">
          Présentation vidéo
        </h2>

        {PRESENTATION_YOUTUBE_ID ? (
          <div className="aspect-video w-full overflow-hidden rounded-lg border border-slate-800 bg-[#0D1117]">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${PRESENTATION_YOUTUBE_ID}`}
              title="Présentation vidéo — Tom Gaudin"
              className="h-full w-full"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-slate-800 bg-[#0D1117]">
            <img
              src={assetUrl('/miniature-presentation.png')}
              alt="Miniature — Présentation Portfolio Tom Gaudin"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="absolute bottom-3 right-3 rounded-md border border-slate-700/80 bg-slate-950/85 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-sm">
              Vidéo bientôt disponible
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
export function CvView() {
  const pdfPath = assetUrl('/cv.pdf');

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div>
          <h1 className="text-xl font-medium text-zinc-100">
            Curriculum Vitae
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Version imprimable au format PDF et présentation vidéo.
          </p>
        </div>

        <a
          href={pdfPath}
          download
          className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-zinc-500"
        >
          <Download className="h-3.5 w-3.5" />
          Télécharger le PDF
        </a>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
            <FileText className="h-3.5 w-3.5" />
            <span>Document PDF</span>
          </div>
          <div className="aspect-[1/1.41] w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
            <iframe
              src={`${pdfPath}#toolbar=0&navpanes=0`}
              title="Aperçu du CV"
              className="h-full w-full"
            />
          </div>
        </div>

        <div className="space-y-3">
          <span className="block text-xs font-mono text-zinc-500">
            CV Vidéo
          </span>
          <VideoEmbed youtubeId="Q57XWsWtk2U" title="CV Vidéo" />
        </div>
      </div>
    </div>
  );
}