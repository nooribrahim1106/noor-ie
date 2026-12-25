export type MediaItem = {
  type: 'image' | 'video';
  label: string;
  caption: string;
  source?: string;
  src?: string;
  url?: string;
};

export type Metric = { label: string; value: string };

export type ProjectContent = {
  slug: string;
  path: string;
  title: string;
  date: string;
  // Cover image path/URL once uploaded; empty = placeholder on cards
  coverSrc?: string;
  course?: string;
  tagline: string;
  technologies: string[];
  skills: string[];
  team: {
    context: string;
    mine: string[];
    team: string[];
  };
  problem: string[];
  design: string[];
  designMedia: MediaItem[];
  resultsSummary: string;
  discussion?: {
    observations: { value: string; label: string }[];
    explanation: string;
    question: string;
  };
  metrics: Metric[];
  resultsMedia: MediaItem[];
  techStack: {
    languages: string[];
    hardware: string[];
    software: string[];
    techniques: string[];
  };
  gallery: MediaItem[];
  links: { label: string; url: string }[];
  learning: string;
};

export type Publication = {
  title: string;
  journal: string;
  year: number;
  firstAuthor: string;
  url: string;
  note: string;
};

export type ResearchContent = {
  title: string;
  institution: string;
  university: string;
  supervisor: string;
  website: string;
  path: string;
  date: string;
  overview: string;
  areas: string[];
  myContribution: string;
  contributionList: string[];
  labDisclaimer: string;
  publications: Publication[];
  exposure: { label: string; mine: boolean }[];
  media: {
    ultrasound: MediaItem[];
    setup: MediaItem[];
    cryogen: MediaItem[];
  };
};
