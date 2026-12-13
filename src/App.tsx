import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { CategoryId, ProjectArticle } from './types/portfolio';
import { ARTICLES } from './data/articles';
import { COMPETENCES } from './data/competences';
import { ProjectList } from './components/ProjectList';
import { ArticleReader } from './components/ArticleReader';
import { FormationView } from './components/FormationView';
import { PresentationView, CvView } from './components/StaticSections';
import { ProjectSearchBar } from './components/ProjectSearchBar';

const TABS: { id: CategoryId; label: string }[] = [
  { id: 'presentation', label: 'Présentation' },
  { id: 'cv', label: 'CV' },
  { id: 'formation', label: 'Formation' },
  { id: 'stage', label: 'Stage' },
  { id: 'projets-tech', label: 'Projets techniques' },
  { id: 'projets-comm', label: 'Communication' },
  { id: 'projets-perso', label: 'Projets personnels' },
  { id: 'chant-choral', label: 'Chant choral' },
];

const CATEGORY_META: Record<
  Extract<
    CategoryId,
    'projets-tech' | 'projets-comm' | 'projets-perso' | 'chant-choral'
  >,
  { title: string; description: string }
> = {
  'projets-tech': {
    title: 'Projets techniques',
    description:
      'Situations d’Apprentissage et d’Évaluation (SAÉ) et réalisations logicielles menées durant le BUT Informatique.',
  },
  'projets-comm': {
    title: 'Communication',
    description:
      'Travaux d’expression écrite, orale, synthèse réflexive et culture professionnelle.',
  },
  'projets-perso': {
    title: 'Projets personnels',
    description:
      'Applications web, jeux mobiles, bots IA et créations audiovisuelles développés sur mon temps libre.',
  },
  'chant-choral': {
    title: 'Chant choral',
    description:
      'Concerts, stages vocaux et projets polyphoniques réalisés en ensemble.',
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<CategoryId>('presentation');
  const [selectedArticle, setSelectedArticle] =
    useState<ProjectArticle | null>(null);

  const handleTabChange = (tabId: CategoryId) => {
    setActiveTab(tabId);
    setSelectedArticle(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticleById = (articleId: string) => {
    const found = ARTICLES.find((article) => article.id === articleId);
    if (!found) return;

    setActiveTab(found.category);
    setSelectedArticle(found.inProgress ? null : found);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSelect = (article: ProjectArticle) => {
    setActiveTab(article.category);
    setSelectedArticle(article.inProgress ? null : article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stageArticle = ARTICLES.find((article) => article.category === 'stage');

  const renderContent = () => {
    if (selectedArticle) {
      return (
        <ArticleReader
          key={`article-${selectedArticle.id}`}
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      );
    }

    if (activeTab === 'presentation') {
      return (
        <motion.div
          key="view-presentation"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
        >
          <PresentationView />
        </motion.div>
      );
    }

    if (activeTab === 'cv') {
      return (
        <motion.div
          key="view-cv"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
        >
          <CvView />
        </motion.div>
      );
    }

    if (activeTab === 'formation') {
      return (
        <motion.div
          key="view-formation"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
        >
          <FormationView
            competences={COMPETENCES}
            onSelectArticle={handleOpenArticleById}
          />
        </motion.div>
      );
    }

    if (activeTab === 'stage') {
      if (!stageArticle) return null;
      return (
        <ArticleReader
          key="view-stage"
          article={stageArticle}
          hideBackButton
        />
      );
    }

    const meta = CATEGORY_META[activeTab];
    const filteredArticles = ARTICLES.filter(
      (article) => article.category === activeTab
    );

    return (
      <motion.div
        key={`view-list-${activeTab}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18 }}
      >
        <ProjectList
          title={meta.title}
          description={meta.description}
          articles={filteredArticles}
          onSelect={(article) => {
            setSelectedArticle(article);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </motion.div>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0D1117] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0D1117]/90 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Rangée supérieure : identité + barre de recherche */}
          <div className="flex flex-col gap-3 border-b border-slate-800/60 py-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => handleTabChange('presentation')}
              className="w-fit text-left font-mono text-sm font-semibold tracking-tight text-slate-100 transition-colors hover:text-sky-400"
            >
              Tom Gaudin
            </button>

            <ProjectSearchBar onSelectProject={handleSearchSelect} />
          </div>

          {/* Barre de navigation principale */}
          <nav
            aria-label="Navigation principale"
            className="flex items-center gap-1 overflow-x-auto py-2"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-slate-100'
                      : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeTabUnderline"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-x-2 -bottom-2 h-0.5 rounded-full bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
      </main>

      <footer className="border-t border-slate-800/80 py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 font-mono text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>Tom Gaudin · Portfolio BUT Informatique</span>
          <span>2026</span>
        </div>
      </footer>
    </div>
  );
}