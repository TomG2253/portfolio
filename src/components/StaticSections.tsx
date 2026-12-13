import { Download, FileText } from 'lucide-react';
import { Video } from 'lucide-react';
import { VideoEmbed } from './VideoEmbed';

export function PresentationView() {
  return (
    <div className="max-w-3xl space-y-8">
      <div className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
          Étudiant en informatique
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
          Tom Gaudin
        </h1>
        <p className="text-[15px] leading-relaxed text-zinc-400">
          Étudiant en 3e année de BUT Informatique à l’IUT de Laval, passionné par le développement logiciel, les architectures web et l’intelligence artificielle. Ce portfolio présente mon parcours, mon stage de deuxième année ainsi que mes projets académiques, personnels et musicaux.
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
          Présentation vidéo
        </h2>

        {/* Emplacement neutre en attendant le tournage */}
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-500">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950/60">
            <Video className="h-5 w-5 text-zinc-400" />
          </div>
          <p className="font-mono text-xs text-zinc-400">
            Vidéo de présentation en cours de réalisation
          </p>
        </div>

        {/* À décommenter une fois la vidéo publiée sur YouTube :
        <VideoEmbed
          youtubeId="TON_ID_YOUTUBE"
          title="Présentation et fonctionnement du portfolio"
        />
        */}
      </div>
    </div>
  );
}

export function CvView() {
  const pdfPath = '/cv.pdf';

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