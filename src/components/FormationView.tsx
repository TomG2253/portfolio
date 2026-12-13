import { assetUrl } from '../utils/assetUrl';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  Clock,
  FileText,
  X,
} from 'lucide-react';
import type {
  AcquisitionStatus,
  CompetenceLevel,
  CompetenceUnit,
} from '../types/portfolio';
import { ARTICLES } from '../data/articles';
import { FORMATION_STACK } from '../data/competences';
import { TechBadge } from './TechBadge';

interface FormationViewProps {
  competences: CompetenceUnit[];
  onSelectArticle: (articleId: string) => void;
}

interface SelectedCell {
  unit: CompetenceUnit;
  level: CompetenceLevel;
}

const COMPETENCE_STYLES: Record<
  CompetenceUnit['id'],
  {
    headerBg: string;
    headerText: string;
    accentBorder: string;
    badgeBg: string;
    levels: Record<1 | 2 | 3, string>;
  }
> = {
  C1: {
    headerBg: 'bg-[#B91C1C]',
    headerText: 'text-white',
    accentBorder: 'border-[#B91C1C]/60',
    badgeBg: 'bg-[#B91C1C] text-white',
    levels: {
      1: 'bg-[#B91C1C]/15 border-[#B91C1C]/35 hover:bg-[#B91C1C]/25 hover:border-[#B91C1C]/60',
      2: 'bg-[#B91C1C]/30 border-[#B91C1C]/50 hover:bg-[#B91C1C]/40 hover:border-[#B91C1C]/75',
      3: 'bg-[#B91C1C]/50 border-[#B91C1C]/70 hover:bg-[#B91C1C]/60 hover:border-[#B91C1C]/90',
    },
  },
  C2: {
    headerBg: 'bg-[#EA580C]',
    headerText: 'text-white',
    accentBorder: 'border-[#EA580C]/60',
    badgeBg: 'bg-[#EA580C] text-white',
    levels: {
      1: 'bg-[#EA580C]/15 border-[#EA580C]/35 hover:bg-[#EA580C]/25 hover:border-[#EA580C]/60',
      2: 'bg-[#EA580C]/30 border-[#EA580C]/50 hover:bg-[#EA580C]/40 hover:border-[#EA580C]/75',
      3: 'bg-[#EA580C]/50 border-[#EA580C]/70 hover:bg-[#EA580C]/60 hover:border-[#EA580C]/90',
    },
  },
  C3: {
    headerBg: 'bg-[#EAB308]',
    headerText: 'text-slate-950',
    accentBorder: 'border-[#EAB308]/60',
    badgeBg: 'bg-[#EAB308] text-slate-950',
    levels: {
      1: 'bg-[#EAB308]/12 border-[#EAB308]/30 hover:bg-[#EAB308]/22 hover:border-[#EAB308]/55',
      2: 'bg-[#EAB308]/26 border-[#EAB308]/45 hover:bg-[#EAB308]/36 hover:border-[#EAB308]/70',
      3: 'bg-[#EAB308]/40 border-[#EAB308]/60',
    },
  },
  C4: {
    headerBg: 'bg-[#65A30D]',
    headerText: 'text-white',
    accentBorder: 'border-[#65A30D]/60',
    badgeBg: 'bg-[#65A30D] text-white',
    levels: {
      1: 'bg-[#65A30D]/15 border-[#65A30D]/35 hover:bg-[#65A30D]/25 hover:border-[#65A30D]/60',
      2: 'bg-[#65A30D]/30 border-[#65A30D]/50 hover:bg-[#65A30D]/40 hover:border-[#65A30D]/75',
      3: 'bg-[#65A30D]/45 border-[#65A30D]/65',
    },
  },
  C5: {
    headerBg: 'bg-[#1E3A8A]',
    headerText: 'text-white',
    accentBorder: 'border-[#3B82F6]/50',
    badgeBg: 'bg-[#1E3A8A] text-white',
    levels: {
      1: 'bg-[#1E3A8A]/25 border-[#3B82F6]/30 hover:bg-[#1E3A8A]/40 hover:border-[#3B82F6]/55',
      2: 'bg-[#1E3A8A]/45 border-[#3B82F6]/45 hover:bg-[#1E3A8A]/60 hover:border-[#3B82F6]/70',
      3: 'bg-[#1E3A8A]/65 border-[#3B82F6]/60',
    },
  },
  C6: {
    headerBg: 'bg-[#27272A] border border-zinc-700',
    headerText: 'text-zinc-100',
    accentBorder: 'border-zinc-600',
    badgeBg: 'bg-zinc-800 text-zinc-100 border border-zinc-700',
    levels: {
      1: 'bg-zinc-800/30 border-zinc-700/60 hover:bg-zinc-800/50 hover:border-zinc-500',
      2: 'bg-zinc-800/55 border-zinc-700/80 hover:bg-zinc-800/75 hover:border-zinc-500',
      3: 'bg-zinc-800/85 border-zinc-600 hover:bg-zinc-800 hover:border-zinc-400',
    },
  },
};

const STATUS_META: Record<
  AcquisitionStatus,
  {
    label: string;
    badgeClass: string;
    Icon: typeof CheckCircle2;
  }
> = {
  acquis: {
    label: 'Acquis',
    badgeClass:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    Icon: CheckCircle2,
  },
  'en-cours': {
    label: 'En cours',
    badgeClass: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    Icon: Clock,
  },
  'non-acquis': {
    label: 'Non acquis',
    badgeClass: 'border-slate-700 bg-slate-800/70 text-slate-400',
    Icon: CircleDashed,
  },
};

const CATEGORY_LABELS: Record<string, string> = {
  stage: 'Stage',
  'projets-tech': 'Technique',
  'projets-comm': 'Communication',
};

export function FormationView({
  competences,
  onSelectArticle,
}: FormationViewProps) {
  const [selectedCell, setSelectedCell] = useState<SelectedCell | null>(null);

  useEffect(() => {
    if (!selectedCell) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCell(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCell]);

  useEffect(() => {
    if (!selectedCell) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedCell]);

  const years: Array<1 | 2 | 3> = [1, 2, 3];

  const handleOpenProject = (articleId: string) => {
    setSelectedCell(null);
    onSelectArticle(articleId);
  };

  return (
    <div className="space-y-14">
      {/* Section 1 : Matrice des niveaux de développement des compétences */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
              Auto-évaluation des compétences du B.U.T. Informatique
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Cliquez sur une case (par exemple{' '}
              <span className="text-slate-200">Administrer — Niveau 2</span>)
              pour afficher le tableau détaillé des apprentissages critiques.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end md:text-right">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                B.U.T. Informatique
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                Parcours A : Réalisation d’applications : conception,
                développement, validation
              </p>
            </div>
            <a
              href={assetUrl('/formation/presentation-but-2026-2027.pdf')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400 underline underline-offset-4 transition-colors hover:text-sky-300"
            >
              <FileText className="h-3.5 w-3.5" />
              Présentation du B.U.T Informatique (PDF)
            </a>
          </div>
        </div>

        {/* Section 2 : Socle technique conservé */}
      <section className="space-y-6 border-t border-slate-800/80 pt-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FORMATION_STACK.map((domain) => (
            <div
              key={domain.domain}
              className="flex flex-col justify-between rounded-lg border border-slate-800 bg-[#161B22] p-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <h3 className="text-sm font-medium text-slate-100">
                    {domain.domain}
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {domain.items.map((tech) => (
                    <TechBadge
                      key={tech.name}
                      name={tech.name}
                      iconSlug={tech.iconSlug}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

        {/* Grille 6 colonnes x 3 niveaux */}
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[880px] space-y-3">
            {/* En-têtes des 6 compétences */}
            <div className="grid grid-cols-6 gap-3">
              {competences.map((unit) => {
                const style = COMPETENCE_STYLES[unit.id];
                return (
                  <div
                    key={unit.id}
                    className={`flex flex-col items-center justify-center rounded-md px-3 py-3 text-center shadow-sm ${style.headerBg} ${style.headerText}`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-80">
                      {unit.id}
                    </span>
                    <span className="text-sm font-semibold tracking-tight">
                      {unit.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Lignes par niveau (Années 1, 2 et 3 de haut en bas) */}
            {years.map((year) => (
              <div key={year} className="grid grid-cols-6 gap-3">
                {competences.map((unit) => {
                  const level = unit.levels.find((lvl) => lvl.year === year);
                  const style = COMPETENCE_STYLES[unit.id];

                  if (!level) {
                    return (
                      <div
                        key={`${unit.id}-${year}`}
                        aria-hidden="true"
                        className="min-h-[148px] rounded-md border border-dashed border-slate-800/50 bg-[#0D1117]/40"
                      />
                    );
                  }

                  const acquiredCount = level.items.filter(
                    (ac) => ac.selectedStatus === 'acquis'
                  ).length;
                  const inProgressCount = level.items.filter(
                    (ac) => ac.selectedStatus === 'en-cours'
                  ).length;

                  return (
                    <button
                      key={`${unit.id}-${year}`}
                      type="button"
                      onClick={() => setSelectedCell({ unit, level })}
                      className={`group flex min-h-[148px] flex-col justify-between rounded-md border p-3.5 text-left transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-sky-400/60 ${style.levels[year]}`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-xs font-semibold text-slate-100">
                            Niveau {level.year}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        </div>
                        <p className="text-xs leading-snug text-slate-200">
                          {level.levelTitle}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-300">
                        <span>
                          {acquiredCount > 0
                            ? `${acquiredCount}/${level.items.length} acquis`
                            : inProgressCount > 0
                              ? `${inProgressCount}/${level.items.length} en cours`
                              : `${level.items.length} AC`}
                        </span>
                        <span className="opacity-75">Année {level.year}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Modale en avant-plan au clic sur une cellule */}
      <AnimatePresence>
        {selectedCell && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setSelectedCell(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 8 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className={`flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border bg-[#161B22] shadow-2xl ${
                COMPETENCE_STYLES[selectedCell.unit.id].accentBorder
              }`}
            >
              {/* En-tête de la modale */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0D1117] px-6 py-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-2.5 py-0.5 font-mono text-xs font-semibold ${
                        COMPETENCE_STYLES[selectedCell.unit.id].badgeBg
                      }`}
                    >
                      {selectedCell.unit.id} · {selectedCell.unit.title}
                    </span>
                    <span className="rounded border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 font-mono text-xs text-slate-200">
                      Niveau {selectedCell.level.year} (Année{' '}
                      {selectedCell.level.year})
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {selectedCell.level.ues}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold text-slate-100">
                    {selectedCell.level.levelTitle}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCell(null)}
                  aria-label="Fermer le tableau"
                  className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Corps scrollable : tableau en lecture seule */}
              <div className="overflow-y-auto p-6">
                <div className="overflow-x-auto rounded-lg border border-slate-800">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-800 bg-[#0D1117] font-mono text-xs uppercase tracking-wider text-slate-400">
                        <th className="px-4 py-3 font-medium">
                          Apprentissage critique
                        </th>
                        <th className="px-4 py-3 font-medium">
                          Niveau d’acquisition
                        </th>
                        <th className="px-4 py-3 font-medium">
                          Projet associé
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {selectedCell.level.items.map((ac) => {
                        const statusMeta = STATUS_META[ac.selectedStatus];
                        const StatusIcon = statusMeta.Icon;

                        const linkedArticle = ac.articleId
                          ? ARTICLES.find(
                              (art) =>
                                art.id === ac.articleId &&
                                (art.category === 'projets-tech' ||
                                  art.category === 'projets-comm' ||
                                  art.category === 'stage')
                            )
                          : undefined;

                        return (
                          <tr
                            key={ac.code}
                            className="align-top transition-colors hover:bg-slate-800/25"
                          >
                            {/* Code + Libellé AC */}
                            <td className="px-4 py-4">
                              <span className="font-mono text-xs font-semibold text-sky-400">
                                {ac.code}
                              </span>
                              <p className="mt-1 font-medium leading-snug text-slate-100">
                                {ac.label}
                              </p>
                            </td>

                            {/* Statut en lecture seule + Descripteur */}
                            <td className="px-4 py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${statusMeta.badgeClass}`}
                              >
                                <StatusIcon className="h-3.5 w-3.5" />
                                {statusMeta.label}
                              </span>
                              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                                {ac.descriptors[ac.selectedStatus]}
                              </p>
                            </td>

                            {/* Lien vers projet technique / comm / stage (si présent) */}
                            <td className="px-4 py-4">
                              {linkedArticle ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleOpenProject(linkedArticle.id)
                                  }
                                  className="group inline-flex flex-col items-start gap-1 rounded-md border border-slate-700/80 bg-[#0D1117] px-3 py-2 text-left transition-colors hover:border-sky-500/60 hover:bg-sky-500/10"
                                >
                                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 group-hover:text-sky-300">
                                    {CATEGORY_LABELS[linkedArticle.category] ??
                                      'Projet'}
                                  </span>
                                  <span className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 group-hover:text-sky-300">
                                    <span>
                                      {linkedArticle.title.split(' — ')[0]}
                                    </span>
                                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                                  </span>
                                </button>
                              ) : (
                                <span className="font-mono text-xs text-slate-600">
                                  —
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}