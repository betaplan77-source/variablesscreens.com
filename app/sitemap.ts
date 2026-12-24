import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { SITE_CONFIG } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  // Dynamically include every published markdown article in content/blog
  const posts = getAllPosts();
  const blogPostEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const parsedDate = post.dateModified
      ? new Date(post.dateModified)
      : post.date
        ? new Date(post.date)
        : now;
    const lastModified = isNaN(parsedDate.getTime()) ? now : parsedDate;
    const isRecent = lastModified >= thirtyDaysAgo;

    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified,
      changeFrequency: isRecent ? 'daily' : 'weekly',
      priority: isRecent ? 0.85 : 0.8,
    };
  });

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ];

  return [...coreRoutes, ...blogPostEntries];
}
