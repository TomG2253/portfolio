export type CategoryId =
  | 'presentation'
  | 'cv'
  | 'formation'
  | 'stage'
  | 'projets-tech'
  | 'projets-comm'
  | 'projets-perso'
  | 'chant-choral';

export interface ArticleImage {
  src: string;
  caption: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeSnippet?: string;
  images?: ArticleImage[];
}

export interface ArticlePdf {
  label: string;
  url: string;
}

export interface ProjectArticle {
  id: string;
  category: Extract<
    CategoryId,
    'stage' | 'projets-tech' | 'projets-comm' | 'projets-perso' | 'chant-choral'
  >;
  title: string;
  subtitle: string;
  date: string;
  tags: string[];
  coverImage?: string;
  featuredImage?: ArticleImage;
  inProgress?: boolean;
  youtubeId?: string;
  repoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  pdfUrl?: string;
  pdfs?: ArticlePdf[];
  sections: ArticleSection[];
}

export type AcquisitionStatus = 'non-acquis' | 'en-cours' | 'acquis';

export interface ApprentissageCritique {
  code: string;
  label: string;
  descriptors: {
    'non-acquis': string;
    'en-cours': string;
    acquis: string;
  };
  selectedStatus: AcquisitionStatus;
  articleId?: string;
}

export interface CompetenceLevel {
  year: 1 | 2 | 3;
  levelTitle: string;
  ues: string;
  items: ApprentissageCritique[];
}

export interface CompetenceUnit {
  id: 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6';
  title: string;
  stopsAtYear2?: boolean;
  levels: CompetenceLevel[];
}

export interface ChoralItem {
  id: string;
  title: string;
  composer: string;
  year: string;
  context: string;
  voicePart: string;
  youtubeId: string;
}

export interface TechItem {
  name: string;
  iconSlug?: string; // Slug Simple Icons (ex: 'react', 'typescript', 'docker')
}

export interface TechDomain {
  category: string;
  hours?: string;
  items: TechItem[];
}