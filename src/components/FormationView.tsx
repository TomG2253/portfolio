import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { AcquisitionStatus, CompetenceUnit } from '../types/portfolio';
import { FORMATION_STACK } from '../data/competences';
import { TechBadge } from './TechBadge';

interface FormationViewProps {
  competences: CompetenceUnit[];
  onOpenArticle: (articleId: string) => void;
}

const COLUMNS: { key: AcquisitionStatus; label: string }[] = [
  { key: 'non-acquis', label: 'Non acquis' },
  { key: 'en-cours', label: 'En cours d’acquisition' },
  { key: 'acquis', label: 'Acquis' },
];

const HIGHLIGHT_STYLES: Record<AcquisitionStatus, string> = {
  acquis:
    'bg-emerald-950/55 text-emerald-200 ring-1 ring-inset ring-emerald-500/40 font-medium',
  'en-cours':
    'bg-amber-950/45 text-amber-200 ring-1 ring-inset ring-amber-500/40 font-medium',
  'non-acquis':
    'bg-rose-950/35 text-rose-200 ring-1 ring-inset ring-rose-500/35 font-medium',
};

export function FormationView({
  competences,
  onOpenArticle,
}: FormationViewProps) {
  const [selectedCompetenceId, setSelectedCompetenceId] =
    useState<CompetenceUnit['id']>('C1');
  const [yearFilter, setYearFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [overrides, setOverrides] = useState<Record<string, AcquisitionStatus>>(
    {}
  );

  const activeCompetence =
    competences.find((c) => c.id === selectedCompetenceId) ?? competences[0];

  const visibleLevels =
    yearFilter === 'all'
      ? activeCompetence.levels
      : activeCompetence.levels.filter((lvl) => lvl.year === yearFilter);

  const handleSelectCell = (code: string, status: AcquisitionStatus) => {
    setOverrides((prev) => ({ ...prev, [code]: status }));
  };

  return (
    <div className="space-y-10">
      <div className="border-b border-slate-800 pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h1 className="text-xl font-medium text-slate-100">
              BUT Informatique — Parcours A
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Réalisation d’applications : conception, développement, validation.
            </p>
          </div>
          <span className="rounded border border-slate-800 bg-[#161B22] px-2.5 py-1 font-mono text-xs text-slate-400">
            3e année en cours (Semestre 5)
          </span>
        </div>

      <section className="space-y-6 border-t border-slate-800 pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-base font-medium text-slate-100">
              Socle technique et adaptations locales — IUT de Laval
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Technologies, méthodes et outils abordés au cours des 3 années (tronc commun et Parcours A).
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500">
            Le Mans Université
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FORMATION_STACK.map((domain) => (
            <div
              key={domain.category}
              className="space-y-3 rounded-lg border border-slate-800 bg-[#161B22]/70 p-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-xs font-medium text-slate-200">
                  {domain.category}
                </h3>
                {domain.hours && (
                  <span className="shrink-0 font-mono text-[11px] text-slate-500">
                    {domain.hours}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {domain.items.map((tech) => (
                  <TechBadge
                    key={tech.name}
                    name={tech.name}
                    iconSlug={tech.iconSlug}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {competences.map((comp) => {
              const isSelected = comp.id === activeCompetence.id;
              return (
                <button
                  key={comp.id}
                  onClick={() => setSelectedCompetenceId(comp.id)}
                  className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                    isSelected
                      ? 'border-sky-400 bg-sky-400/10 text-sky-300 font-medium'
                      : 'border-slate-800 bg-[#161B22] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {comp.id}
                </button>
              );
            })}
          </div>

          <div className="flex gap-1.5">
            {(
              [
                { id: 'all', label: '3 ans' },
                { id: 1, label: 'BUT 1' },
                { id: 2, label: 'BUT 2' },
                { id: 3, label: 'BUT 3' },
              ] as const
            ).map((yr) => (
              <button
                key={yr.id}
                onClick={() => setYearFilter(yr.id)}
                className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                  yearFilter === yr.id
                    ? 'border-slate-600 bg-[#161B22] text-slate-100'
                    : 'border-slate-800/80 text-slate-500 hover:text-slate-300'
                }`}
              >
                {yr.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-medium text-slate-100">
            {activeCompetence.title}
          </h2>
          {activeCompetence.stopsAtYear2 && (
            <span className="rounded border border-slate-800 bg-[#161B22] px-2.5 py-1 font-mono text-xs text-slate-400">
              Compétence validée en fin de BUT 2 (non poursuivie en BUT 3)
            </span>
          )}
        </div>
        <p className="text-xs text-slate-500">
          Clique sur une case de description pour ajuster le surlignage de ton niveau actuel.
        </p>
      </div>

      {visibleLevels.length === 0 ? (
        <div className="rounded-lg border border-slate-800 bg-[#161B22]/60 p-8 text-center text-sm text-slate-400">
          Cette compétence n’est plus au programme en BUT 3 pour le Parcours A.
        </div>
      ) : (
        <div className="space-y-10">
          {visibleLevels.map((lvl) => (
            <section key={lvl.ues} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-medium text-slate-200">
                  {lvl.levelTitle}
                </h3>
                <span className="font-mono text-xs text-slate-500">
                  {lvl.ues}
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[#0D1117]">
                <table className="w-full min-w-[780px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 bg-[#161B22] text-slate-400">
                      <th className="w-[31%] border-r border-slate-800 px-4 py-3 font-medium">
                        Apprentissage critique
                      </th>
                      {COLUMNS.map((col, idx) => (
                        <th
                          key={col.key}
                          className={`w-[23%] px-4 py-3 font-medium ${
                            idx < COLUMNS.length - 1
                              ? 'border-r border-slate-800'
                              : ''
                          }`}
                        >
                          {col.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {lvl.items.map((ac) => {
                      const currentStatus =
                        overrides[ac.code] ?? ac.selectedStatus;

                      return (
                        <tr key={ac.code} className="align-top">
                          <td className="border-r border-slate-800 bg-[#161B22]/40 px-4 py-3.5 text-slate-200">
                            <div className="font-mono text-[11px] text-sky-400">
                              {ac.code}
                            </div>
                            <div className="mt-1 leading-relaxed">
                              {ac.label}
                            </div>
                            {ac.articleId && (
                              <button
                                onClick={() => onOpenArticle(ac.articleId!)}
                                className="mt-2 inline-flex items-center gap-1 text-[11px] text-slate-400 underline decoration-slate-700 underline-offset-4 hover:text-sky-300"
                              >
                                Voir le projet associé
                                <ArrowUpRight className="h-3 w-3" />
                              </button>
                            )}
                          </td>

                          {COLUMNS.map((col, idx) => {
                            const isHighlighted = currentStatus === col.key;
                            return (
                              <td
                                key={col.key}
                                onClick={() =>
                                  handleSelectCell(ac.code, col.key)
                                }
                                className={`cursor-pointer px-4 py-3.5 leading-relaxed transition-colors ${
                                  idx < COLUMNS.length - 1
                                    ? 'border-r border-slate-800'
                                    : ''
                                } ${
                                  isHighlighted
                                    ? HIGHLIGHT_STYLES[col.key]
                                    : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                                }`}
                              >
                                {ac.descriptors[col.key]}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}