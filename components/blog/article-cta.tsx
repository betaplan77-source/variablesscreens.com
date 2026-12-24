import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export function ArticleCta() {
  return (
    <div className="my-16 rounded-3xl border border-neutral-200/90 bg-gradient-to-b from-[#FAFAF8] to-[#F3F6E8]/50 p-8 sm:p-10 shadow-sm relative overflow-hidden">
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#DAFA51]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#DAFA51]/30 text-neutral-900 border border-[#DAFA51]/60">
          <Sparkles className="w-3.5 h-3.5 text-neutral-900" aria-hidden="true" />
          <span>Cloud Dashboard Signage</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
          Upgrade your wall TVs into dependable live dashboards
        </h3>

        <p className="text-[15px] sm:text-base text-neutral-600 leading-relaxed">
          Stream Power BI, Looker, Grafana, spreadsheets, and team notices across Android TV and Windows with centralized playlists and activity-aware pausing.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/#players"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#09090b] text-white text-sm font-semibold rounded-full hover:bg-black transition-all hover:shadow-lg hover:shadow-black/10 active:scale-95"
          >
            <span>Explore Players</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <a
            href={SITE_CONFIG.links.bookDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-white text-neutral-800 text-sm font-medium rounded-full border border-neutral-200 hover:bg-neutral-50 transition-colors"
          >
            Schedule a Walkthrough
          </a>
        </div>
      </div>
    </div>
  );
}
