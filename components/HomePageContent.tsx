'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';
import Footer from '@/components/Footer';
import Faq from '@/components/Faq';
import HomeBlogSection from '@/components/HomeBlogSection';
import { HERO_SLIDES, HOME_COPY } from '@/lib/home-copy';
import { SITE_CONFIG } from '@/lib/site-config';
import type { BlogPost } from '@/lib/blog-types';

interface HomePageContentProps {
  posts: BlogPost[];
}

export default function HomePageContent({ posts }: HomePageContentProps) {
  const t = HOME_COPY;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPreloading, setIsPreloading] = useState(true);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPreloading(false);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('watchdemo') === 'true') {
      const timer = setTimeout(() => {
        setIsPlayingDemo(true);
        const element = document.getElementById('watch-demo');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] as const },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
      },
    },
  };

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        logo: {
          '@type': 'ImageObject',
          url: SITE_CONFIG.logo,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.url}/#website`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        inLanguage: 'en-US',
        description: SITE_CONFIG.description,
        publisher: {
          '@id': `${SITE_CONFIG.url}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_CONFIG.url}/blog?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_CONFIG.url}/#software`,
        name: `${SITE_CONFIG.name} Player`,
        operatingSystem: 'Android TV, Google TV, Windows 10, Windows 11',
        applicationCategory: 'BusinessApplication',
        description: SITE_CONFIG.description,
        url: SITE_CONFIG.url,
        offers: {
          '@type': 'Offer',
          price: '5.00',
          priceCurrency: 'USD',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.5',
          reviewCount: '120',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_CONFIG.url}/#faq`,
        mainEntity: t.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'VideoObject',
        '@id': `${SITE_CONFIG.url}/#demo-video`,
        name: 'Variable Screens Live Walkthrough',
        description: t.demo.heading,
        thumbnailUrl: [`${SITE_CONFIG.url}/demo-video-poster.png`],
        uploadDate: '2026-01-15T09:00:00+00:00',
        contentUrl: `${SITE_CONFIG.url}/demo-walkthrough.mp4`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white selection:bg-[#C3E046] selection:text-black font-sans flex flex-col text-[#1A1A1A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <AnimatePresence>
        {isPreloading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
            aria-hidden="true"
          >
            <Image
              src="/logo.svg"
              alt=""
              width={25}
              height={25}
              className="w-8 h-8 animate-spin"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Glass Header Navigation */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/30 backdrop-blur-lg rounded-full px-2 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300 w-auto gap-5 max-w-3xl flex items-center justify-between border border-white/60">
        <Link href="/" className="flex items-center group pl-2" aria-label="Variable Screens homepage">
          <div className="relative">
            <Image
              src="/logo.svg"
              alt="Variable Screens brand mark"
              width={24}
              height={24}
              className="w-6 h-6 transition-transform duration-1000 group-hover:rotate-180"
            />
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-4">
          <a
            href="#why"
            onClick={(e) => handleScroll(e, 'why')}
            className="text-[12px] font-normal text-[#09090b] hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap"
          >
            {t.nav.why}
          </a>
          <a
            href="#players"
            onClick={(e) => handleScroll(e, 'players')}
            className="text-[12px] font-normal text-[#09090b] hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap"
          >
            {t.nav.players}
          </a>
          <Link
            href="/blog"
            className="text-[12px] font-normal text-[#09090b] hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap"
          >
            {t.nav.blog}
          </Link>
          <a
            href="#faq"
            onClick={(e) => handleScroll(e, 'faq')}
            className="text-[12px] font-normal text-[#09090b] hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap"
          >
            {t.nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE_CONFIG.links.bookDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 bg-transparent text-black border border-black/20 text-[12px] font-medium rounded-full hover:bg-black/5 hover:border-black/40 transition-all duration-300 whitespace-nowrap"
          >
            {t.nav.bookDemo}
          </a>
          <a
            href="#players"
            onClick={(e) => handleScroll(e, 'players')}
            className="px-5 py-2 bg-[#2a2a2a] text-white border border-[#2a2a2a] text-[12px] font-medium rounded-full hover:bg-black hover:border-black transition-all duration-300 whitespace-nowrap"
          >
            {t.nav.tryFree}
          </a>
        </div>
      </header>

      <main className="flex-1 w-full">
        {/* Hero Section */}
        <section
          className="relative w-full h-[100dvh] pt-24 md:pb-8 lg:pb-10 px-6 md:px-12 flex flex-col items-center overflow-hidden"
          style={{ background: 'linear-gradient(to bottom, #A6EEFF 0px, #ffffff 350px)' }}
        >
          {/* Wood wall stage container */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: !isPreloading ? 1 : 0 }}
            transition={{ duration: 1.0 }}
            className="relative w-full h-full flex-1 rounded-[20px] overflow-hidden flex flex-col items-center md:pt-8 lg:pt-8 shadow-xs"
          >
            {/* Background image for wood texture */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/hero-wall-backdrop.webp"
                alt="Warm wooden wall framing an office smart television running Variable Screens"
                fill
                className="object-cover"
                priority
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
            </div>

            <motion.div
              initial="hidden"
              animate={!isPreloading ? 'visible' : 'hidden'}
              variants={staggerContainer}
              className="relative z-10 flex flex-col items-center w-full h-full pt-8 md:pt-2"
            >
              <div className="flex flex-col items-center text-center max-w-3xl mx-auto px-4">
                <motion.h1
                  variants={fadeUpVariant}
                  className="text-2xl md:text-[32px] lg:text-[36px] font-semibold tracking-tighter leading-[1.1] text-white mb-2 lg:mb-4"
                >
                  {t.hero.headline}
                </motion.h1>

                <motion.p
                  variants={fadeUpVariant}
                  className="text-[14px] md:text-[14px] text-white/75 tracking-tight lg:mb-5 mb-2 max-w-2xl"
                >
                  {t.hero.subtitle}
                </motion.p>

                <motion.div
                  variants={fadeUpVariant}
                  className="flex flex-row items-center justify-center gap-3.5 mb-3 mt-3 w-full"
                >
                  <a
                    href="#players"
                    onClick={(e) => handleScroll(e, 'players')}
                    className="group flex items-center justify-center px-5 py-3 bg-white text-gray-900 text-[14px] font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-sm w-auto"
                  >
                    {t.hero.primaryCta}
                  </a>
                  <a
                    href={SITE_CONFIG.links.bookDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center gap-2 px-4 py-3 bg-transparent text-white text-[14px] font-semibold rounded-xl border border-white/30 hover:bg-white/10 cursor-pointer transition-all duration-300 w-auto"
                  >
                    <Calendar className="w-4 h-4 text-white" aria-hidden="true" />
                    {t.hero.secondaryCta}
                  </a>
                </motion.div>

                <motion.div
                  variants={fadeUpVariant}
                  className="flex items-center justify-center text-[11px] font-medium text-white/55 w-full mb-1"
                >
                  {t.hero.footnote}
                </motion.div>
              </div>

              {/* Rotating TV Showcase */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.95 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { delay: 0.35, duration: 1.5, ease: [0.23, 1, 0.32, 1] as const },
                  },
                }}
                className="relative w-full flex-1 min-h-0 z-20 px-4 md:px-8 mt-auto flex justify-center"
              >
                <div className="relative w-full h-full">
                  {HERO_SLIDES.map((slide, idx) => (
                    <Image
                      key={slide.src}
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      className={`object-contain object-center transition-opacity duration-1000 ease-in-out ${
                        currentSlide === idx ? 'opacity-100' : 'opacity-0'
                      }`}
                      priority={idx === 0}
                      fetchPriority={idx === 0 ? 'high' : 'low'}
                      loading={idx === 0 ? undefined : 'lazy'}
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Screen Players Section */}
        <section id="players" className="bg-white border-b border-black/5 scroll-mt-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariant}
            className="max-w-6xl mx-auto py-20 px-6"
          >
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <p className="text-[12px] font-semibold tracking-wider text-[#00A3FF] uppercase mb-1">
                  {t.products.eyebrow}
                </p>
                <h2 className="text-[24px] md:text-[24px] font-semibold text-gray-800 tracking-tight">
                  {t.products.heading}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                {/* 1. Android TV Player Card */}
                <article className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="relative w-full aspect-[672/372] rounded-2xl overflow-hidden mb-7 bg-[#EFF1F5]">
                      <Image
                        src="/platforms/android-tv-display.png"
                        alt={t.products.android.imageAlt}
                        width={672}
                        height={372}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-3 left-3 h-7 flex items-center text-gray-500">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M17.523 15.341a1.003 1.003 0 0 1-1.002-1.002c0-.554.448-1.002 1.002-1.002.554 0 1.002.448 1.002 1.002 0 .554-.448 1.002-1.002 1.002m-11.046 0a1.003 1.003 0 0 1-1.002-1.002c0-.554.448-1.002 1.002-1.002.554 0 1.002.448 1.002 1.002 0 .554-.448 1.002-1.002 1.002m11.404-6.02l1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.136 8.95C15.616 8.257 13.868 7.868 12 7.868s-3.616.389-5.136 1.082L4.842 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.343-4.103-2.688-7.575-6.119-9.44" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="text-[19px] font-semibold text-gray-900 tracking-tight">
                        {t.products.android.title}
                      </h3>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[11px] font-medium rounded-md">
                        {t.products.android.badge}
                      </span>
                    </div>

                    <p className="text-[13px] text-gray-800 leading-relaxed pb-3 mb-4">
                      {t.products.android.description}
                    </p>

                    <ul className="space-y-2.5 text-[12.5px] text-gray-500">
                      {t.products.android.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1 h-1 rounded-full bg-gray-400 mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <a
                      href={SITE_CONFIG.links.googlePlay}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-3 bg-[#333333] hover:bg-black text-white text-[13px] font-medium tracking-tight rounded-xl transition-colors mb-3"
                    >
                      {t.products.android.cta}
                    </a>
                    <p className="text-[11px] text-gray-400 tracking-tight">
                      {t.products.android.footnote}
                    </p>
                  </div>
                </article>

                {/* 2. Windows Player Card */}
                <article className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="relative w-full aspect-[672/372] rounded-2xl overflow-hidden mb-7 bg-[#EFF1F5]">
                      <Image
                        src="/platforms/windows-player-display.png"
                        alt={t.products.windows.imageAlt}
                        width={672}
                        height={372}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-3 left-3 h-7 flex items-center text-gray-500">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 88 88" aria-hidden="true">
                          <path d="M0 12.402l35.687-4.86.016 34.423-35.67.143L0 12.402zm42.778-5.998L87.973 0v41.527H42.778V6.404zm0 39.034h45.195v42.548L42.778 81.33V45.438zM0 45.438h35.703v33.414l-35.703-4.88V45.438z" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="text-[19px] font-semibold text-gray-900 tracking-tight">
                        {t.products.windows.title}
                      </h3>
                    </div>

                    <p className="text-[13px] text-gray-800 leading-relaxed pb-3 mb-4">
                      {t.products.windows.description}
                    </p>

                    <ul className="space-y-2.5 text-[12.5px] text-gray-500">
                      {t.products.windows.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1 h-1 rounded-full bg-gray-400 mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <a
                      href={SITE_CONFIG.links.microsoftStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-3 bg-[#333333] hover:bg-black text-white text-[13px] font-medium tracking-tight rounded-xl transition-colors mb-3"
                    >
                      {t.products.windows.cta}
                    </a>
                    <p className="text-[11px] text-gray-400 tracking-tight">
                      {t.products.windows.footnote}
                    </p>
                  </div>
                </article>
              </div>

              {/* 3. Browser Extension Card */}
              <div className="max-w-5xl mx-auto mt-6">
                <article className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <div className="mb-3">
                      <Image
                        src="/platforms/browser-extension-icon.png"
                        alt={t.products.tabRevolver.imageAlt}
                        width={32}
                        height={32}
                        loading="lazy"
                        className="w-7 h-7 rounded"
                      />
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-[19px] font-semibold text-gray-900 tracking-tight">
                        {t.products.tabRevolver.title}
                      </h3>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[11px] font-medium rounded-md">
                        {t.products.tabRevolver.badge}
                      </span>
                    </div>
                    <p className="text-[13px] text-gray-600 leading-relaxed max-w-md">
                      {t.products.tabRevolver.description}
                    </p>
                  </div>
                  <div className="flex flex-col md:items-end shrink-0">
                    <a
                      href={SITE_CONFIG.links.chromeExtension}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-fit px-5 py-3 bg-[#333333] hover:bg-black text-white text-[13px] font-medium rounded-xl transition-colors mb-2 tracking-tight"
                    >
                      {t.products.tabRevolver.cta}
                    </a>
                    <p className="text-[11px] text-gray-400 tracking-tight">
                      {t.products.tabRevolver.footnote}
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Demo Video Section */}
        <section id="watch-demo" className="py-24 px-6 md:px-12 border-b border-black/5 scroll-mt-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariant}
            className="max-w-5xl mx-auto flex flex-col items-center"
          >
            <div className="text-center mb-8">
              <p className="text-[12px] font-semibold tracking-wider text-[#00A3FF] uppercase mb-1">
                {t.demo.eyebrow}
              </p>
              <h2 className="text-[24px] md:text-[24px] font-semibold text-gray-800 tracking-tight">
                {t.demo.heading}
              </h2>
            </div>

            <div className="relative w-full max-w-4xl aspect-video bg-gray-50 rounded-[24px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-black/10 group">
              {!isPlayingDemo ? (
                <button
                  type="button"
                  aria-label="Play Variable Screens live walkthrough video"
                  className="absolute inset-0 w-full h-full flex flex-col items-center justify-center cursor-pointer"
                  onClick={() => setIsPlayingDemo(true)}
                >
                  <Image
                    src="/demo-video-poster.png"
                    alt={t.demo.posterAlt}
                    fill
                    loading="lazy"
                    className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20 group-hover:bg-black/40 transition-colors duration-500" />

                  <div className="relative z-10 w-16 h-16 bg-[#00A3FF] text-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,163,255,0.4)] group-hover:scale-110 group-hover:shadow-[0_0_50px_rgba(0,163,255,0.6)] transition-all duration-300">
                    <svg
                      className="w-7 h-7 ml-1"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polygon points="7 6 18 12 7 18 7 6" />
                    </svg>
                  </div>
                </button>
              ) : (
                <video
                  src="/demo-walkthrough.mp4"
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </motion.div>
        </section>

        {/* Social Proof Section */}
        <section className="bg-white">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariant}
            className="max-w-6xl mx-auto border-x border-black/5 pb-16"
          >
            <div className="bg-[#F7FDFF] py-36 px-6 flex flex-col items-center text-center border-b border-black/5">
              {/* Rating & Active Teams */}
              <div className="flex items-center gap-0.5 mb-6">
                <div className="flex items-center text-[#8ACC26]" aria-label="4.5 out of 5 stars">
                  {[...Array(5)].map((_, i) => {
                    if (i < 4) {
                      return (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      );
                    }
                    return (
                      <svg key={i} className="w-4 h-4" viewBox="0 0 20 20" aria-hidden="true">
                        <defs>
                          <linearGradient id="vs-star-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="50%" stopColor="#8ACC26" />
                            <stop offset="50%" stopColor="#D1D5DB" />
                          </linearGradient>
                        </defs>
                        <path
                          fill="url(#vs-star-grad)"
                          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                        />
                      </svg>
                    );
                  })}
                </div>
                <a
                  href={SITE_CONFIG.links.chromeExtension}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center hover:opacity-70 transition-opacity ml-1"
                >
                  <span className="text-[13px] font-semibold text-gray-900">
                    {t.socialProof.rating}
                  </span>
                  <span className="text-gray-300 mx-1.5">•</span>
                  <span className="text-[13px] text-gray-700 underline decoration-dotted underline-offset-4">
                    {t.socialProof.usersLabel}
                  </span>
                </a>
              </div>

              <p className="text-[18px] md:text-[22px] font-semibold text-gray-800 leading-snug tracking-tight mb-10 max-w-3xl">
                {t.socialProof.quote}
              </p>

              {/* Scrolling Partner Logos Marquee */}
              <div className="w-full overflow-hidden relative flex max-w-3xl">
                <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F7FDFF] to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F7FDFF] to-transparent z-10 pointer-events-none" />

                <div className="flex w-max shrink-0 animate-partner-marquee hover:[animation-play-state:paused] flex-nowrap">
                  <div className="flex items-center gap-12 pr-12 shrink-0">
                    {Array.from({ length: 13 }, (_, i) => (
                      <Image
                        key={i}
                        src={`/clients/partner-logo-${i + 1}.png`}
                        alt={`Organization displaying dashboards with Variable Screens ${i + 1}`}
                        width={120}
                        height={40}
                        loading="lazy"
                        className="h-8 w-auto object-contain shrink-0 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-12 pr-12 shrink-0" aria-hidden="true">
                    {Array.from({ length: 13 }, (_, i) => (
                      <Image
                        key={`dup-${i}`}
                        src={`/clients/partner-logo-${i + 1}.png`}
                        alt=""
                        width={120}
                        height={40}
                        loading="lazy"
                        className="h-8 w-auto object-contain shrink-0 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Capabilities / Features Section */}
        <section id="why" className="bg-white relative border-b border-black/5 scroll-mt-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-6xl mx-auto border-x border-black/5 py-12 px-6 md:px-8"
          >
            <motion.div variants={fadeUpVariant} className="text-center max-w-5xl mx-auto mb-20">
              <p className="text-[40px] md:text-[56px] font-semibold text-gray-200/60 tracking-tighter leading-tight mb-16">
                {t.features.bigHeadline}
              </p>

              <div className="flex flex-col items-center justify-center mb-6">
                <Image
                  src="/logo.svg"
                  alt="Variable Screens emblem"
                  width={40}
                  height={40}
                  loading="lazy"
                  className="w-10 h-10 mb-4 transition-transform duration-1000 hover:rotate-180 ease-in-out"
                />
                <h2 className="text-[18px] md:text-[24px] font-semibold text-gray-800 tracking-tight mb-3">
                  {t.features.heading}
                </h2>
                <p className="text-[13px] md:text-[14px] text-gray-600 leading-relaxed max-w-2xl mx-auto">
                  {t.features.subtitle}
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="grid md:grid-cols-3 gap-x-8 gap-y-16 max-w-7xl mx-auto"
            >
              {t.features.items.map((feature) => (
                <motion.article variants={fadeUpVariant} key={feature.title} className="flex flex-col">
                  <div className="relative w-full aspect-[6/5] mb-4 rounded-[20px] overflow-hidden bg-gray-50">
                    <Image
                      src={feature.image}
                      alt={feature.alt}
                      fill
                      loading="lazy"
                      className="object-contain"
                    />
                  </div>
                  <p className="text-[12px] md:text-[12px] leading-relaxed">
                    <strong className="font-medium text-gray-800">{feature.title}.</strong>{' '}
                    <span className="text-gray-500">{feature.description}</span>
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Integrations Section */}
        <section id="integrations" className="bg-white border-b border-black/5 py-24 px-6 md:px-12 scroll-mt-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariant}
            className="max-w-5xl mx-auto text-center"
          >
            <h2 className="text-[18px] md:text-[24px] font-semibold text-gray-800 tracking-tight mb-3">
              {t.integrations.heading}
            </h2>
            <p className="text-[13px] md:text-[14px] text-gray-600 leading-relaxed max-w-2xl mx-auto mb-2">
              {t.integrations.subtitle}
            </p>
            <div className="relative w-full max-w-5xl mx-auto flex justify-center">
              <Image
                src="/integrations-ecosystem.webp"
                alt={t.integrations.imageAlt}
                width={900}
                height={400}
                loading="lazy"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>
        </section>

        {/* Use Cases Section */}
        <section
          id="use-cases"
          className="py-24 border-black/5 scroll-mt-20"
          style={{ background: 'linear-gradient(to bottom, #F6f6f6 0%, #ffffff 100%)' }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-7xl mx-auto px-6"
          >
            <motion.div variants={fadeUpVariant} className="text-center mb-12">
              <p className="text-[12px] font-semibold tracking-wider text-[#00A3FF] uppercase">
                {t.useCases.eyebrow}
              </p>
              <h2 className="text-[24px] md:text-[24px] font-semibold text-gray-800 tracking-tight">
                {t.useCases.heading}
              </h2>
              <p className="text-[13px] md:text-[14px] text-gray-500 max-w-2xl mx-auto mt-1">
                {t.useCases.subtitle}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.useCases.items.map((useCase) => (
                <motion.article
                  variants={fadeUpVariant}
                  key={useCase.title}
                  className="group relative bg-white hover:border border-black/5 p-8 py-12 rounded-[12px] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center overflow-hidden"
                >
                  <div className="relative z-10">
                    <h3 className="text-[13px] font-medium text-gray-800 mb-4">{useCase.title}</h3>
                    <p className="text-[12px] text-gray-500 leading-relaxed">
                      {useCase.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Security & Transparency Banner */}
        <section className="px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariant}
            className="mt-10 max-w-4xl mx-auto p-12 rounded-[24px] bg-[#FAFCF5] hover:bg-[#F1F6E2] flex flex-col md:flex-row items-center gap-8 transition-all duration-300"
          >
            <div className="w-32 md:w-36 shrink-0 flex justify-center">
              <Image
                src="/security-shield-lock.png"
                alt={t.transparency.imageAlt}
                width={140}
                height={140}
                loading="lazy"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="flex-1 text-left flex flex-col gap-3">
              <h2 className="text-[18px] md:text-[18px] font-medium tracking-tight text-black/80">
                {t.transparency.heading}
              </h2>
              <p className="text-[13px] md:text-[14px] text-gray-500">
                {t.transparency.description}
              </p>
              <a
                href={SITE_CONFIG.links.sourceCodeRequest}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start text-[#60AF0B] cursor-pointer font-medium text-[13px] md:text-[14px] hover:text-[#76b020] transition-colors flex items-center gap-1"
              >
                {t.transparency.cta}{' '}
                <span className="text-[16px] leading-none mb-[2px]" aria-hidden="true">
                  &rsaquo;
                </span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* Blog Section (Ready for Future Articles) */}
        <HomeBlogSection posts={posts} />

        {/* FAQ Section */}
        <Faq
          heading={t.faq.heading}
          subheading={t.faq.subheading}
          items={t.faq.items}
        />

        {/* Bottom CTA */}
        <section className="bg-white">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariant}
            className="max-w-6xl mx-auto border-x border-black/5"
          >
            <div className="bg-[#F7FDFF] py-28 px-6 flex flex-col items-center text-center border-black/5">
              <div className="max-w-4xl mx-auto w-full">
                <h2 className="text-[20px] md:text-[24px] font-semibold text-gray-700 tracking-tighter mb-3">
                  {t.bottomCta.line1}
                  <br />
                  {t.bottomCta.line2}
                </h2>
                <p className="text-[12px] text-gray-600 mb-8">{t.bottomCta.subtitle}</p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href="#players"
                    onClick={(e) => handleScroll(e, 'players')}
                    className="group flex rounded-xl items-center justify-center gap-2 px-5 py-3 bg-[#333333] text-white text-[14px] font-medium hover:bg-black transition-all duration-300 shadow-sm w-full sm:w-auto"
                  >
                    {t.bottomCta.primaryCta}
                  </a>
                  <a
                    href={SITE_CONFIG.links.bookDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex rounded-xl items-center justify-center gap-2 px-4 py-3 bg-white text-[#333333] text-[14px] font-medium border border-black/5 hover:border-black/15 cursor-pointer transition-all duration-300 w-full sm:w-auto"
                  >
                    <Calendar
                      className="w-3.5 h-3.5 text-gray-600 group-hover:text-gray-900 transition-colors"
                      aria-hidden="true"
                    />
                    {t.bottomCta.secondaryCta}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer recentPosts={posts.map((p) => ({ slug: p.slug, title: p.title }))} />
    </div>
  );
}
