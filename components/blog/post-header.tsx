import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import type { BlogPost } from '@/lib/blog-types';

type Props = {
  title: string;
  coverImage: string;
  date: string;
  author: BlogPost['author'];
  category?: string;
  readingTime?: string;
  summary?: string;
};

export function PostHeader({
  title,
  coverImage,
  date,
  author,
  category = 'Screen Playbooks',
  readingTime = '5 min read',
  summary,
}: Props) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="mb-10">
      <div className="flex items-center gap-2 mb-5 text-xs text-neutral-500 font-medium">
        <Link
          href="/blog"
          className="hover:text-neutral-900 transition-colors inline-flex items-center gap-1 text-neutral-500"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Blog</span>
        </Link>
        <span className="text-neutral-300">/</span>
        <span className="px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700 font-medium text-[11px]">
          {category}
        </span>
      </div>

      <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-neutral-950 leading-[1.2] mb-5">
        {title}
      </h1>

      {summary && (
        <p className="text-lg sm:text-xl text-neutral-600 leading-relaxed font-normal mb-7">
          {summary}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-neutral-100 mb-8 text-sm">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-neutral-200 bg-neutral-100 shrink-0">
            <Image
              src={author?.picture || '/author/editorial.png'}
              alt={author?.name || 'Author'}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <div className="font-semibold text-neutral-900 text-sm">
              {author?.name || 'Variable Screens Editorial'}
            </div>
            <div className="text-xs text-neutral-500">
              {author?.role || 'Display Strategy & Operations'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs sm:text-sm text-neutral-500">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
            <time dateTime={date}>{formattedDate}</time>
          </div>
          <span className="text-neutral-300">•</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
            <span>{readingTime}</span>
          </div>
        </div>
      </div>

      {coverImage && (
        <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200/80 shadow-sm bg-neutral-100">
          <Image
            src={coverImage}
            alt={title}
            fill
            priority
            fetchPriority="high"
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 850px"
          />
        </div>
      )}
    </header>
  );
}
