'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HOME_COPY } from '@/lib/home-copy';
import { SITE_CONFIG } from '@/lib/site-config';

interface FooterProps {
  recentPosts?: Array<{ slug: string; title: string }>;
}

export default function Footer({ recentPosts = [] }: FooterProps) {
  const pathname = usePathname();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname !== '/') {
      return;
    }
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="resources" className="border-t border-black/5 py-20 pb-0 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-12 md:gap-8 mb-16">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5 group" aria-label="Variable Screens home">
            <Image
              src="/logo.svg"
              alt="Variable Screens brand mark"
              width={32}
              height={32}
              loading="lazy"
              className="w-10 h-10 transition-transform duration-1000 group-hover:rotate-180"
            />
          </Link>
          <p className="mt-4 text-[12px] text-gray-500 leading-relaxed max-w-[200px]">
            Cloud digital signage and live dashboard displays at variablesscreens.com.
          </p>
        </div>

        <div>
          <h4 className="font-medium text-gray-500 mb-5 text-[14px]">Platform</h4>
          <ul className="space-y-4">
            <li>
              <Link
                href="/#why"
                onClick={(e) => handleScroll(e, 'why')}
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Cloud Control
              </Link>
            </li>
            <li>
              <Link
                href="/#why"
                onClick={(e) => handleScroll(e, 'why')}
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Smart Playlists
              </Link>
            </li>
            <li>
              <Link
                href="/#integrations"
                onClick={(e) => handleScroll(e, 'integrations')}
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Integrations
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium text-gray-500 mb-5 text-[14px]">Players</h4>
          <ul className="space-y-4">
            <li>
              <a
                href={SITE_CONFIG.links.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Android TV App
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.links.microsoftStore}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Windows Player
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.links.bookDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Schedule Walkthrough
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium text-gray-500 mb-5 text-[14px]">Browser Extension</h4>
          <ul className="space-y-4">
            <li>
              <a
                href={SITE_CONFIG.links.chromeExtension}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Tab Revolver for Chrome
              </a>
            </li>
            <li>
              <a
                href={SITE_CONFIG.links.edgeExtension}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Tab Revolver for Edge
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-medium text-gray-500 mb-5 text-[14px]">Explore</h4>
          <ul className="space-y-4">
            <li>
              <Link href="/blog" className="text-[14px] text-gray-800 hover:text-black transition-colors">
                Blog &amp; Playbooks
              </Link>
            </li>
            <li>
              <Link
                href="/#watch-demo"
                onClick={(e) => handleScroll(e, 'watch-demo')}
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Live Demo
              </Link>
            </li>
            <li>
              <Link
                href="/#faq"
                onClick={(e) => handleScroll(e, 'faq')}
                className="text-[14px] text-gray-800 hover:text-black transition-colors"
              >
                Common Questions
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Blog Links Footer (automatically populates when posts exist) */}
      {recentPosts.length > 0 && (
        <div className="max-w-6xl mx-auto px-6 mb-12 pt-8 grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="hidden md:block col-span-1" />
          <div className="col-span-1 md:col-span-4">
            <h4 className="font-medium text-gray-500 mb-5 text-[14px]">
              <Link href="/blog" className="hover:text-gray-800 transition-colors">
                Latest from the Blog
              </Link>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {recentPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="text-[12px] text-gray-500 hover:text-gray-800 transition-colors"
                >
                  {post.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Use Cases Directory */}
      <div className="max-w-6xl mx-auto px-6 mb-16 pt-8 grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="hidden md:block col-span-1" />
        <div className="col-span-1 md:col-span-4">
          <h4 className="font-medium text-gray-500 mb-5 text-[14px]">Where teams deploy screens</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {HOME_COPY.useCases.items.map((uc) => (
              <Link
                key={uc.title}
                href="/#use-cases"
                onClick={(e) => handleScroll(e, 'use-cases')}
                className="text-[12px] text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
              >
                {uc.title}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between py-12 border-t border-black/5">
        <p className="text-[12px] text-gray-400" suppressHydrationWarning>
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name} ({SITE_CONFIG.domain}). All rights reserved.
        </p>
        <div className="mt-4 md:mt-0 opacity-80 mix-blend-multiply">
          <Image
            src="/ssl-badge.png"
            alt="SSL encrypted connection badge"
            width={120}
            height={40}
            loading="lazy"
            className="h-10 w-auto"
          />
        </div>
      </div>
    </footer>
  );
}
