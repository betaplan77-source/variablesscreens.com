import type { Metadata } from 'next';
import HomePageContent from '@/components/HomePageContent';
import { getAllPosts } from '@/lib/blog';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function HomePage() {
  const posts = getAllPosts();
  return <HomePageContent posts={posts} />;
}
