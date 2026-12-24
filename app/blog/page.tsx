import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { getAllPosts } from '@/lib/blog';
import { BlogListing } from '@/components/blog/blog-listing';
import Footer from '@/components/Footer';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Blog & Screen Playbooks',
  description:
    'Setup guides, dashboard architecture notes, and digital signage playbooks for offices, control rooms, and shared TV walls from Variable Screens.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/blog`,
  },
  openGraph: {
    title: `Blog & Screen Playbooks | ${SITE_CONFIG.name}`,
    description:
      'Setup guides, dashboard architecture notes, and digital signage playbooks from Variable Screens.',
    url: `${SITE_CONFIG.url}/blog`,
    siteName: SITE_CONFIG.name,
    type: 'website',
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: 'Variable Screens Blog and Screen Playbooks',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Blog & Screen Playbooks | ${SITE_CONFIG.name}`,
    description:
      'Setup guides, dashboard architecture notes, and digital signage playbooks from Variable Screens.',
    images: [SITE_CONFIG.ogImage],
  },
};

export default function BlogIndexPage() {
  const allPosts = getAllPosts();

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${SITE_CONFIG.name} Blog`,
    description:
      'Setup guides, dashboard architecture notes, and digital signage playbooks from Variable Screens.',
    url: `${SITE_CONFIG.url}/blog`,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: {
        '@type': 'ImageObject',
        url: SITE_CONFIG.logo,
      },
    },
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#DAFA51]/50 selection:text-neutral-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full px-6 md:px-12 py-3.5 bg-white/80 backdrop-blur-md border-b border-neutral-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <Image
                src="/logo.svg"
                alt="Variable Screens brand mark"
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
              href="/"
              className="px-3.5 py-1.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Homepage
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

      {/* Hero Header */}
      <section className="pt-14 pb-10 sm:pt-20 sm:pb-14 px-6 sm:px-8 border-b border-neutral-100 bg-gradient-to-b from-[#FAFAF8] to-white">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-800 border border-neutral-200/80">
            <Sparkles className="w-3.5 h-3.5 text-neutral-800" aria-hidden="true" />
            <span>Variable Screens Journal</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-950 leading-[1.12]">
            Guides, playbooks &amp; notes for live wallboards.
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Actionable walkthroughs for Android TV dashboards, multi-monitor Windows displays, and reliable 24/7 screen operations.
          </p>
        </div>
      </section>

      {/* Main Listing Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-8 py-10 sm:py-14">
        <BlogListing posts={allPosts} />
      </main>

      <Footer recentPosts={allPosts.map((p) => ({ slug: p.slug, title: p.title }))} />
    </div>
  );
}
