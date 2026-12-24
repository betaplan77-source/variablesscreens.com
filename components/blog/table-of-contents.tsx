'use client';

import { useState, useEffect } from 'react';
import type { TocItem } from '@/lib/blog-types';
import { List, Check, Copy, Share2 } from 'lucide-react';

interface Props {
  items: TocItem[];
  title?: string;
  variant?: 'desktop' | 'mobile';
}

export function TableOfContents({ items, title = 'On This Page', variant = 'desktop' }: Props) {
  const [activeId, setActiveId] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-80px 0% -65% 0%',
        threshold: 0,
      }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.classList.remove('heading-highlight-pulse');
      void element.offsetWidth;
      element.classList.add('heading-highlight-pulse');

      const yOffset = -96;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({
        top: y,
        behavior: 'smooth',
      });

      setActiveId(id);

      if (typeof window !== 'undefined' && window.history?.pushState) {
        window.history.pushState(null, '', `#${id}`);
      }

      setTimeout(() => {
        element.classList.remove('heading-highlight-pulse');
      }, 2000);
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareTwitter = () => {
    if (typeof window !== 'undefined') {
      const url = encodeURIComponent(window.location.href);
      const text = encodeURIComponent(document.title);
      window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
    }
  };

  const handleShareLinkedIn = () => {
    if (typeof window !== 'undefined') {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
    }
  };

  if (!items.length) {
    return null;
  }

  if (variant === 'mobile') {
    return (
      <div className="lg:hidden mb-10 p-4 bg-neutral-50/90 rounded-2xl border border-neutral-200/80 backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-full flex items-center justify-between text-left text-sm font-semibold text-neutral-800 focus:outline-none"
          aria-expanded={mobileOpen}
        >
          <span className="flex items-center gap-2">
            <List className="w-4 h-4 text-neutral-500" aria-hidden="true" />
            Table of contents
            <span className="text-xs font-normal text-neutral-400 bg-neutral-200/60 px-2 py-0.5 rounded-full">
              {items.length} sections
            </span>
          </span>
          <span className="text-xs text-neutral-500 font-medium">
            {mobileOpen ? 'Hide ↑' : 'Show ↓'}
          </span>
        </button>

        {mobileOpen && (
          <nav className="mt-4 pt-3 border-t border-neutral-200/60 space-y-2 max-h-72 overflow-y-auto text-sm">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  setMobileOpen(false);
                  handleScrollTo(e, item.id);
                }}
                className={`block py-1 transition-colors outline-none ${
                  item.level === 3 ? 'pl-4 text-[13px]' : 'text-sm font-medium'
                } ${
                  activeId === item.id
                    ? 'text-black font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {item.text}
              </a>
            ))}
          </nav>
        )}
      </div>
    );
  }

  return (
    <div className="hidden lg:block w-full sticky top-24 self-start max-h-[calc(100vh-7rem)] overflow-y-auto scrollbar-hide space-y-8 pr-4">
      <div>
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-neutral-400 uppercase mb-4">
          <List className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
          <span>{title}</span>
        </div>

        <nav className="space-y-1 relative before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-[1.5px] before:bg-neutral-200/70">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleScrollTo(e, item.id)}
                className={`group relative block text-left transition-all duration-200 rounded-lg outline-none focus-visible:ring-1 focus-visible:ring-neutral-400 ${
                  item.level === 3 ? 'pl-6 text-[13px]' : 'pl-4 text-[13.5px]'
                } py-1.5 leading-snug hover:bg-neutral-100/60 ${
                  isActive
                    ? 'text-neutral-950 font-semibold'
                    : 'text-neutral-500 hover:text-neutral-900 font-normal'
                }`}
              >
                <span
                  className={`absolute left-0 top-1 bottom-1 w-[2.5px] rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? 'bg-[#09090b] scale-y-100 opacity-100'
                      : 'bg-transparent scale-y-0 opacity-0'
                  }`}
                />
                <span className="line-clamp-2">{item.text}</span>
              </a>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-neutral-100">
        <div className="text-[11px] font-bold tracking-wider text-neutral-400 uppercase mb-3">
          Share Article
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200/80 rounded-lg transition-colors cursor-pointer"
            title="Copy link to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span className="text-emerald-700 font-semibold">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-neutral-500" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleShareTwitter}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
            title="Share on X"
          >
            <span className="font-bold text-xs px-1">𝕏</span>
          </button>

          <button
            type="button"
            onClick={handleShareLinkedIn}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
            title="Share on LinkedIn"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
