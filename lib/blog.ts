import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { TocItem, BlogPost, FAQItem, slugify } from '@/lib/blog-types';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export type { TocItem, BlogPost, FAQItem };
export { slugify };
export const slugifyHeading = slugify;

export function extractToc(content: string): TocItem[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const items: TocItem[] = [];
  let match;
  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length as 2 | 3;
    const rawText = match[2].trim();
    const cleanText = rawText
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .trim();
    const id = slugifyHeading(cleanText);
    if (id && cleanText) {
      items.push({ id, text: cleanText, level });
    }
  }
  return items;
}

function calculateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 225));
  return `${minutes} min read`;
}

function inferCategory(slug: string, rawCategory?: string): string {
  if (rawCategory && rawCategory.trim()) return rawCategory;
  if (slug.includes('manufacturing')) return 'Operations';
  if (slug.includes('windows') || slug.includes('android')) return 'Devices & Setup';
  if (slug.includes('dashboard') || slug.includes('power-bi')) return 'Dashboards';
  return 'Screen Playbooks';
}

function inferCoverImage(rawCoverImage?: string): string {
  if (rawCoverImage && rawCoverImage.trim()) {
    return rawCoverImage;
  }
  return '/integrations-ecosystem.webp';
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const matterResult = matter(fileContents);
      const content = matterResult.content;

      return {
        slug,
        title: matterResult.data.title || 'Untitled Article',
        date: matterResult.data.date || new Date().toISOString(),
        dateModified:
          matterResult.data.dateModified ||
          matterResult.data.date ||
          new Date().toISOString(),
        summary: matterResult.data.summary || '',
        content,
        coverImage: inferCoverImage(matterResult.data.coverImage),
        category: inferCategory(slug, matterResult.data.category),
        readingTime: calculateReadingTime(content),
        author: {
          name: matterResult.data.author?.name || 'Variable Screens Editorial',
          picture: matterResult.data.author?.picture || '/author/editorial.png',
          role: matterResult.data.author?.role || 'Display Strategy & Operations',
        },
        excerpt: matterResult.data.excerpt || matterResult.data.summary || '',
        toc: extractToc(content),
        tags: matterResult.data.tags || [],
        faqs: matterResult.data.faqs || [],
      };
    });

  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    if (!fs.existsSync(fullPath)) return null;
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);
    const content = matterResult.content;

    return {
      slug,
      title: matterResult.data.title || 'Untitled Article',
      date: matterResult.data.date || new Date().toISOString(),
      dateModified:
        matterResult.data.dateModified ||
        matterResult.data.date ||
        new Date().toISOString(),
      summary: matterResult.data.summary || '',
      content,
      coverImage: inferCoverImage(matterResult.data.coverImage),
      category: inferCategory(slug, matterResult.data.category),
      readingTime: calculateReadingTime(content),
      author: {
        name: matterResult.data.author?.name || 'Variable Screens Editorial',
        picture: matterResult.data.author?.picture || '/author/editorial.png',
        role: matterResult.data.author?.role || 'Display Strategy & Operations',
      },
      excerpt: matterResult.data.excerpt || matterResult.data.summary || '',
      toc: extractToc(content),
      tags: matterResult.data.tags || [],
      faqs: matterResult.data.faqs || [],
    };
  } catch {
    return null;
  }
}
