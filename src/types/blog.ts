export interface BlogSectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
  imageSrc: string;
  heroIntro: string;
  heroBullets: string[];
  excerpt: string;
  sections: BlogSectionBlock[];
}
