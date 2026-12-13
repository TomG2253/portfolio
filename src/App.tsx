import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { CategoryId, ProjectArticle } from './types/portfolio';
import { ARTICLES } from './data/articles';
import { COMPETENCES } from './data/competences';
import { ProjectList } from './components/ProjectList';
import { ArticleReader } from './components/ArticleReader';
import { FormationView } from './components/FormationView';
import { PresentationView, CvView } from './components/StaticSections';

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
  'projets-tech' | 'projets-comm' | 'projets-perso' | 'chant-choral',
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
      'Applications web, bots IA et créations audiovisuelles développés sur mon temps libre.',
  },
  'chant-choral': {
    title: 'Chant choral',
    description:
      'Concerts, stages vocaux et projets polyphoniques réalisés en ensemble.',
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<CategoryId>('presentation');
  const [selectedArticle, setSelectedArticle] = useState<ProjectArticle | null>(
    null
  );

  const handleTabChange = (id: CategoryId) => {
    setActiveTab(id);
    setSelectedArticle(null);
  };

  const handleOpenArticleById = (articleId: string) => {
    const found = ARTICLES.find((a) => a.id === articleId);
    if (found && !found.inProgress) {
      setActiveTab(found.category);
      if (found.category !== 'stage') {
        setSelectedArticle(found);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const stageArticle = ARTICLES.find((a) => a.category === 'stage');
  const filteredArticles = ARTICLES.filter((a) => a.category === activeTab);

  return (
    <div className="min-h-screen bg-[#0D1117] text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800/90 bg-[#0D1117]/90 backdrop-blur">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex items-center justify-between py-5">
            <button
              onClick={() => handleTabChange('presentation')}
              className="text-lg font-semibold tracking-tight text-slate-100 transition-colors hover:text-white"
            >
              Tom Gaudin
            </button>
          </div>

          <nav className="flex gap-6 overflow-x-auto">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative whitespace-nowrap pb-3 text-sm transition-colors ${
                    isActive
                      ? 'font-medium text-slate-100'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 35 }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <AnimatePresence mode="wait">
          {selectedArticle ? (
            <ArticleReader
              key={selectedArticle.id}
              article={selectedArticle}
              onClose={() => setSelectedArticle(null)}
            />
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {activeTab === 'presentation' && <PresentationView />}
              {activeTab === 'cv' && <CvView />}
              {activeTab === 'formation' && (
                <FormationView
                  competences={COMPETENCES}
                  onOpenArticle={handleOpenArticleById}
                />
              )}
              {activeTab === 'stage' && stageArticle && (
                <ArticleReader article={stageArticle} hideBackButton />
              )}
              {(activeTab === 'projets-tech' ||
                activeTab === 'projets-comm' ||
                activeTab === 'projets-perso' ||
                activeTab === 'chant-choral') && (
                <ProjectList
                  title={CATEGORY_META[activeTab].title}
                  description={CATEGORY_META[activeTab].description}
                  articles={filteredArticles}
                  onSelect={setSelectedArticle}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}