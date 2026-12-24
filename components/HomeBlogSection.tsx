'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { HOME_COPY } from '@/lib/home-copy';
import type { BlogPost } from '@/lib/blog-types';

interface HomeBlogSectionProps {
  posts: BlogPost[];
}

export default function HomeBlogSection({ posts }: HomeBlogSectionProps) {
  const { blogSection } = HOME_COPY;
  const featuredPosts = posts.slice(0, 3);

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] as const },
    },
  };

  return (
    <section id="blog" className="py-24 bg-white border-b border-black/5 scroll-mt-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeUpVariant}
        className="max-w-5xl mx-auto px-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[12px] font-semibold tracking-wider text-[#00A3FF] uppercase mb-1">
              {blogSection.eyebrow}
            </p>
            <h2 className="text-[24px] md:text-[24px] font-semibold text-gray-800 tracking-tight">
              {blogSection.heading}
            </h2>
            <p className="text-[13px] md:text-[14px] text-gray-500 mt-1 max-w-xl">
              {blogSection.subtitle}
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-800 hover:text-black transition-colors shrink-0 group"
          >
            <span>{blogSection.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {featuredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-gray-200/80 bg-white p-5 transition-all duration-300 hover:border-gray-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1"
              >
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-gray-100">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    loading="lazy"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-2">
                  <span className="font-medium text-gray-600">{post.category}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readingTime}
                  </span>
                </div>
                <h3 className="text-[16px] font-semibold text-gray-900 leading-snug mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-[12.5px] text-gray-500 leading-relaxed line-clamp-3 flex-1">
                  {post.summary || post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[24px] border border-gray-200/80 bg-[#FAFCF5] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DAFA51]/45 text-[#25313E] text-[11px] font-semibold">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Coming Soon</span>
              </div>
              <h3 className="text-[19px] font-semibold text-gray-900 tracking-tight">
                {blogSection.emptyTitle}
              </h3>
              <p className="text-[13px] md:text-[14px] text-gray-600 leading-relaxed">
                {blogSection.emptyDescription}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {blogSection.upcomingTopics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 rounded-full bg-white border border-black/5 text-[11.5px] font-medium text-gray-600"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#333333] hover:bg-black text-white text-[13px] font-medium rounded-xl transition-colors shrink-0"
            >
              <span>{blogSection.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </motion.div>
    </section>
  );
}
