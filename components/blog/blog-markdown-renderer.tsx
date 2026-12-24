'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import Image from 'next/image';
import { slugify } from '@/lib/blog-types';

interface BlogMarkdownRendererProps {
  content: string;
}

function getNodeText(node: React.ReactNode): string {
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (!node) return '';
  if (Array.isArray(node)) return node.map(getNodeText).join('');
  if (
    React.isValidElement(node) &&
    node.props &&
    (node.props as { children?: React.ReactNode }).children
  ) {
    return getNodeText((node.props as { children?: React.ReactNode }).children);
  }
  return '';
}

export function BlogMarkdownRenderer({ content }: BlogMarkdownRendererProps) {
  return (
    <article className="blog-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          h1: () => null,
          h2: ({ children }) => {
            const text = React.Children.toArray(children)
              .map((c) => (typeof c === 'string' ? c : getNodeText(c)))
              .join('');
            const id = slugify(text);
            return (
              <h2 id={id} className="blog-h2 group">
                <span>{children}</span>
                <a
                  href={`#${id}`}
                  className="blog-anchor-link"
                  aria-label={`Section link for ${text}`}
                >
                  #
                </a>
              </h2>
            );
          },
          h3: ({ children }) => {
            const text = React.Children.toArray(children)
              .map((c) => (typeof c === 'string' ? c : getNodeText(c)))
              .join('');
            const id = slugify(text);
            return (
              <h3 id={id} className="blog-h3 group">
                <span>{children}</span>
                <a
                  href={`#${id}`}
                  className="blog-anchor-link"
                  aria-label={`Section link for ${text}`}
                >
                  #
                </a>
              </h3>
            );
          },
          p: ({ children }) => <p className="blog-p">{children}</p>,
          blockquote: ({ children }) => (
            <div className="blog-callout">
              <div className="blog-callout-icon" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
              </div>
              <div className="blog-callout-content">{children}</div>
            </div>
          ),
          ul: ({ children }) => <ul className="blog-ul">{children}</ul>,
          ol: ({ children }) => <ol className="blog-ol">{children}</ol>,
          li: ({ children }) => <li className="blog-li">{children}</li>,
          hr: () => <hr className="blog-hr" />,
          a: ({ href, children, className }) => {
            const isExternal =
              href?.startsWith('http') && !href?.includes('variablscreens.com');
            const isHashLink = href?.startsWith('#');
            const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
              if (!isHashLink || !href) return;
              const targetId = href.slice(1);
              const element = document.getElementById(targetId);
              if (!element) return;
              e.preventDefault();
              element.classList.remove('heading-highlight-pulse');
              void element.offsetWidth;
              element.classList.add('heading-highlight-pulse');
              const y = element.getBoundingClientRect().top + window.pageYOffset - 96;
              window.scrollTo({ top: y, behavior: 'smooth' });
              if (window.history?.pushState) {
                window.history.pushState(null, '', href);
              }
              setTimeout(() => {
                element.classList.remove('heading-highlight-pulse');
              }, 2000);
            };
            return (
              <a
                href={href}
                className={className || 'blog-link'}
                onClick={isHashLink ? handleHashClick : undefined}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
              >
                {children}
                {isExternal && (
                  <svg
                    width="12"
                    height="12"
                    className="blog-external-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                )}
              </a>
            );
          },
          img: ({ src, alt }) => {
            if (!src || typeof src !== 'string') return null;
            const isExternal = src.startsWith('http');
            return (
              <figure className="blog-figure">
                <div className="blog-img-wrap">
                  <Image
                    src={src}
                    alt={alt || 'Variable Screens guide illustration'}
                    width={1600}
                    height={1034}
                    className="blog-img"
                    loading="lazy"
                    unoptimized={isExternal}
                  />
                </div>
                {alt && <figcaption className="blog-figcaption">{alt}</figcaption>}
              </figure>
            );
          },
          table: ({ children }) => (
            <div className="blog-table-wrap">
              <table className="blog-table">{children}</table>
            </div>
          ),
          code: ({ children, className }) => {
            const isInline = !className;
            if (isInline) {
              return <code className="blog-inline-code">{children}</code>;
            }
            return <code className="blog-block-code">{children}</code>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
