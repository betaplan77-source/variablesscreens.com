export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  dateModified?: string;
  summary: string;
  content: string;
  coverImage: string;
  category: string;
  readingTime: string;
  author: {
    name: string;
    picture: string;
    role?: string;
  };
  excerpt: string;
  toc: TocItem[];
  tags?: string[];
  faqs?: FAQItem[];
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}
