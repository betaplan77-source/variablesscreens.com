import Image from 'next/image';
import type { BlogPost } from '@/lib/blog-types';

interface Props {
  author: BlogPost['author'];
  date: string;
}

export function AuthorBio({ author, date }: Props) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="my-12 p-6 sm:p-8 rounded-2xl bg-neutral-50/70 border border-neutral-200/80 flex flex-col sm:flex-row items-start sm:items-center gap-5">
      <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border border-neutral-200 bg-neutral-200 shadow-sm">
        <Image
          src={author.picture || '/author/editorial.png'}
          alt={author.name}
          fill
          loading="lazy"
          className="object-cover"
        />
      </div>

      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-neutral-400">
            Written by
          </span>
          <span className="text-xs text-neutral-300">•</span>
          <span className="text-xs text-neutral-500">{formattedDate}</span>
        </div>
        <h4 className="text-base font-bold text-neutral-900">{author.name}</h4>
        <p className="text-[13.5px] text-neutral-600 leading-relaxed">
          {author.role || 'Editorial Team at Variable Screens'}. Publishing field guides on cloud display networks, live dashboard walls, and workplace communication.
        </p>
      </div>
    </div>
  );
}
