import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { getPostBySlug, getAllPosts } from '@/lib/blog';
import { PostHeader } from '@/components/blog/post-header';
import { BlogMarkdownRenderer } from '@/components/blog/blog-markdown-renderer';
import { TableOfContents } from '@/components/blog/table-of-contents';
import { ReadingProgressBar } from '@/components/blog/reading-progress-bar';
import { AuthorBio } from '@/components/blog/author-bio';
import { ArticleCta } from '@/components/blog/article-cta';
import Footer from '@/components/Footer';
import { SITE_CONFIG } from '@/lib/site-config';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);
  if (!post) return { title: 'Article Not Found' };

  const siteUrl = SITE_CONFIG.url;
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  const imageUrl = post.coverImage.startsWith('http')
    ? post.coverImage
    : `${siteUrl}${post.coverImage}`;

  const keywords =
    post.tags && post.tags.length > 0
      ? post.tags
      : [post.category, 'digital signage', 'dashboard displays', 'wallboard tv', 'variabl screens'];

  return {
    title: post.title,
    description: post.summary || post.excerpt,
    keywords,
    authors: [{ name: post.author?.name || `${SITE_CONFIG.name} Editorial` }],
    creator: post.author?.name || `${SITE_CONFIG.name} Editorial`,
    publisher: SITE_CONFIG.name,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: `${post.title} | ${SITE_CONFIG.name}`,
      description: post.summary || post.excerpt,
      url: postUrl,
      siteName: SITE_CONFIG.name,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.dateModified || post.date,
      authors: post.author?.name ? [post.author.name] : [`${SITE_CONFIG.name} Editorial`],
      section: post.category,
      tags: post.tags,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | ${SITE_CONFIG.name}`,
      description: post.summary || post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const siteUrl = SITE_CONFIG.url;
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  const imageUrl = post.coverImage.startsWith('http')
    ? post.coverImage
    : `${siteUrl}${post.coverImage}`;

  const schemas: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${postUrl}#article`,
      headline: post.title,
      description: post.summary || post.excerpt,
      image: imageUrl,
      datePublished: post.date,
      dateModified: post.dateModified || post.date,
      inLanguage: 'en-US',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': postUrl,
      },
      author: {
        '@type': 'Person',
        name: post.author?.name || `${SITE_CONFIG.name} Editorial`,
        jobTitle: post.author?.role || 'Author',
        image: post.author?.picture?.startsWith('http')
          ? post.author.picture
          : `${siteUrl}${post.author?.picture || '/author/editorial.png'}`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: SITE_CONFIG.logo,
        },
      },
      articleSection: post.category,
      wordCount: post.content.trim().split(/\s+/).filter(Boolean).length,
      keywords: post.tags ? post.tags.join(', ') : undefined,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${postUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
      ],
    },
  ];

  if (post.faqs && post.faqs.length > 0) {
    schemas.push({
      '@type': 'FAQPage',
      '@id': `${postUrl}#faq`,
      mainEntity: post.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': schemas,
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#DAFA51]/50 selection:text-neutral-900">
      <ReadingProgressBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full px-6 md:px-12 py-3.5 bg-white/80 backdrop-blur-md border-b border-neutral-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <Image
                src="/logo.svg"
                alt="Variabl Screens brand mark"
                width={26}
                height={26}
                className="w-6.5 h-6.5 transition-transform duration-500 group-hover:rotate-180"
              />
            </div>
            <span className="text-[15px] font-semibold text-[#09090b] tracking-tight">
              {SITE_CONFIG.name}
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/blog"
              className="px-3.5 py-1.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              All Articles
            </Link>
            <Link
              href="/#players"
              className="px-4 py-2 bg-[#09090b] text-white text-xs font-semibold rounded-full hover:bg-black transition-all hover:shadow-lg hover:shadow-black/10 active:scale-95"
            >
              Start Free
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 sm:px-8 py-8 sm:py-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-neutral-500 overflow-x-auto whitespace-nowrap"
        >
          <Link href="/" className="hover:text-neutral-900 transition-colors">
            Home
          </Link>
          <span className="text-neutral-300">/</span>
          <Link href="/blog" className="hover:text-neutral-900 transition-colors">
            Blog
          </Link>
          <span className="text-neutral-300">/</span>
          <span className="text-neutral-700 font-medium truncate max-w-[200px] sm:max-w-md">
            {post.title}
          </span>
        </nav>

        <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start">
          <aside className="hidden lg:block lg:col-span-3 xl:col-span-3 sticky top-24 self-start">
            <TableOfContents items={post.toc} variant="desktop" />
          </aside>

          <div className="lg:col-span-9 xl:col-span-9 max-w-3xl">
            <PostHeader
              title={post.title}
              coverImage={post.coverImage}
              date={post.date}
              author={post.author}
              category={post.category}
              readingTime={post.readingTime}
              summary={post.summary}
            />

            <TableOfContents items={post.toc} variant="mobile" />

            <BlogMarkdownRenderer content={post.content} />

            {post.tags && post.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-neutral-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mr-1">
                  Topics:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700 hover:bg-neutral-200/80 transition-colors cursor-default"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <AuthorBio author={post.author} date={post.date} />
            <ArticleCta />
          </div>
        </div>

        {relatedPosts.length > 0 && (
          <section className="mt-20 pt-14 border-t border-neutral-100 max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-neutral-400">
                  Continue Reading
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-neutral-900 mt-1">
                  More from the journal
                </h3>
              </div>
              <Link
                href="/blog"
                className="text-xs font-semibold text-neutral-600 hover:text-neutral-900 inline-flex items-center gap-1 group"
              >
                <span>View all posts</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group block rounded-2xl border border-neutral-200/80 p-5 bg-white hover:border-neutral-300 hover:shadow-md transition-all duration-200"
                >
                  {related.coverImage && (
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-neutral-100 border border-neutral-100">
                      <Image
                        src={related.coverImage}
                        alt={related.title}
                        fill
                        loading="lazy"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
                    <span className="font-medium text-neutral-600">{related.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {related.readingTime}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-neutral-900 group-hover:text-black leading-snug tracking-tight mb-2">
                    {related.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                    {related.summary || related.excerpt}
                  </p>

                  <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                    <span>{related.author.name}</span>
                    <span className="font-semibold text-neutral-900 group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
                      Read <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer recentPosts={allPosts.map((p) => ({ slug: p.slug, title: p.title }))} />
    </div>
  );
}
