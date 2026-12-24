'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { BlogPost } from '@/lib/blog-types';
import { Search, X, Clock, ArrowRight, Sparkles, BookOpen } from 'lucide-react';
import { ArticleCta } from '@/components/blog/article-cta';
import { HOME_COPY } from '@/lib/home-copy';

interface Props {
  posts: BlogPost[];
}

export function BlogListing({ posts }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    const cats = new Set<string>();
    posts.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return ['All', ...Array.from(cats)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  // Clean editorial placeholder when no markdown articles are published yet
  if (posts.length === 0) {
    return (
      <div className="space-y-12">
        <div className="rounded-3xl border border-neutral-200/80 bg-[#FAFCF5] p-10 sm:p-14 text-center max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-[#DAFA51]/45 border border-[#DAFA51]/70 flex items-center justify-center mx-auto mb-5 text-neutral-900">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-neutral-950 mb-3">
            {HOME_COPY.blogSection.emptyTitle}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl mx-auto mb-6">
            {HOME_COPY.blogSection.emptyDescription}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {HOME_COPY.blogSection.upcomingTopics.map((topic) => (
              <span
                key={topic}
                className="px-3.5 py-1.5 rounded-full bg-white border border-neutral-200/80 text-xs font-medium text-neutral-700"
              >
                {topic}
              </span>
            ))}
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#09090b] text-white text-xs font-semibold rounded-full hover:bg-black transition-all"
          >
            <span>Return to Homepage</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <ArticleCta />
      </div>
    );
  }

  const isDefaultView = selectedCategory === 'All' && !searchQuery.trim();
  const spotlightPost = isDefaultView && filteredPosts.length > 0 ? filteredPosts[0] : null;
  const gridPosts = isDefaultView ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="space-y-12">
      {/* Search and Category Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-6 border-b border-neutral-100">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count =
              cat === 'All'
                ? posts.length
                : posts.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#09090b] text-white shadow-sm'
                    : 'bg-neutral-100/80 text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900'
                }`}
              >
                {cat} <span className="opacity-60 ml-1">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72 shrink-0">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search playbooks..."
            aria-label="Search blog articles"
            className="w-full pl-9.5 pr-8 py-2 text-xs bg-neutral-50/80 border border-neutral-200/90 rounded-full focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:border-neutral-900 text-neutral-900 placeholder:text-neutral-400 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Empty State */}
      {filteredPosts.length === 0 && (
        <div className="py-20 text-center space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center mx-auto text-neutral-400">
            <BookOpen className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900">No matching guides</h3>
          <p className="text-sm text-neutral-500">
            Nothing matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-5 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-full hover:bg-black transition-colors"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Spotlight Post */}
      {spotlightPost && (
        <section className="mb-14">
          <Link
            href={`/blog/${spotlightPost.slug}`}
            className="group block rounded-3xl border border-neutral-200/90 bg-neutral-50/40 hover:bg-neutral-50/80 p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-neutral-300 hover:shadow-xl hover:shadow-neutral-200/50"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#DAFA51]/40 text-neutral-900 border border-[#DAFA51]/70">
                    <Sparkles className="w-3 h-3 text-neutral-900" aria-hidden="true" />
                    <span>Featured Guide</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-neutral-200/60 text-neutral-700 text-xs font-medium">
                    {spotlightPost.category}
                  </span>
                  <span className="text-xs text-neutral-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {spotlightPost.readingTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-neutral-950 leading-[1.2] group-hover:text-black">
                  {spotlightPost.title}
                </h2>

                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed line-clamp-3">
                  {spotlightPost.summary || spotlightPost.excerpt}
                </p>

                <div className="pt-2 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-9 h-9 rounded-full overflow-hidden border border-neutral-200 bg-neutral-100 shrink-0">
                      <Image
                        src={spotlightPost.author.picture || '/author/editorial.png'}
                        alt={spotlightPost.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-neutral-900">
                        {spotlightPost.author.name}
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        {new Date(spotlightPost.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 group-hover:translate-x-1 transition-transform">
                    Read article <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-neutral-200/80 bg-neutral-100 shadow-sm">
                  <Image
                    src={spotlightPost.coverImage}
                    alt={spotlightPost.title}
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 550px"
                  />
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Grid of Articles */}
      {gridPosts.length > 0 && (
        <section>
          {spotlightPost && (
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold tracking-tight text-neutral-900">
                All Playbooks &amp; Guides
              </h3>
              <span className="text-xs text-neutral-400">
                {gridPosts.length} {gridPosts.length === 1 ? 'article' : 'articles'}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {gridPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-3xl border border-neutral-200/80 bg-white p-5 sm:p-6 transition-all duration-300 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-200/40"
              >
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-5 bg-neutral-100 border border-neutral-100 shadow-xs">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    loading="lazy"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-neutral-800 shadow-xs border border-white/40">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2.5">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </time>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {post.readingTime}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-neutral-900 group-hover:text-black leading-snug tracking-tight mb-2.5 line-clamp-2">
                  {post.title}
                </h4>

                <p className="text-xs sm:text-[13.5px] text-neutral-600 line-clamp-3 leading-relaxed mb-6 flex-1">
                  {post.summary || post.excerpt}
                </p>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-6 h-6 rounded-full overflow-hidden border border-neutral-200 bg-neutral-100 shrink-0">
                      <Image
                        src={post.author.picture || '/author/editorial.png'}
                        alt={post.author.name}
                        fill
                        loading="lazy"
                        className="object-cover"
                      />
                    </div>
                    <span className="font-medium text-neutral-700">{post.author.name}</span>
                  </div>

                  <span className="font-semibold text-neutral-950 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Read <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <ArticleCta />
    </div>
  );
}
