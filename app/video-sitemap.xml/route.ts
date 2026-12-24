import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

export async function GET() {
  const baseUrl = SITE_CONFIG.url;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>${baseUrl}/</loc>
    <video:video>
      <video:thumbnail_loc>${baseUrl}/demo-video-poster.png</video:thumbnail_loc>
      <video:title>Variable Screens Live Walkthrough — Cloud Dashboard Signage</video:title>
      <video:description>See how Variable Screens turns office TVs and wall monitors into crisp, unattended dashboard displays across Android TV and Windows.</video:description>
      <video:content_loc>${baseUrl}/demo-walkthrough.mp4</video:content_loc>
      <video:publication_date>2026-01-15T09:00:00+00:00</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
