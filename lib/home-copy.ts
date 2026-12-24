export interface HomeFeature {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface HomeUseCase {
  title: string;
  description: string;
}

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HERO_SLIDES = [
  {
    src: '/slides/screen-dashboard-1.webp',
    alt: 'Variable Screens wallboard displaying live operational metrics across a widescreen TV',
  },
  {
    src: '/slides/screen-dashboard-2.webp',
    alt: 'Borderless Power BI business intelligence report running on an office display',
  },
  {
    src: '/slides/screen-dashboard-3.webp',
    alt: 'Mounted smart television cycling live revenue charts and team targets',
  },
  {
    src: '/slides/screen-dashboard-4.webp',
    alt: 'Real-time infrastructure monitoring view rendered cleanly without browser chrome',
  },
  {
    src: '/slides/screen-dashboard-5.webp',
    alt: 'Automated workplace noticeboard and daily schedule shown on a hallway TV',
  },
  {
    src: '/slides/screen-dashboard-6.webp',
    alt: 'Multi-screen analytics playlist managed remotely through Variable Screens',
  },
  {
    src: '/slides/screen-dashboard-7.webp',
    alt: 'Live cloud spreadsheets and calendar feeds synced to a conference room screen',
  },
] as const;

export const HOME_COPY = {
  nav: {
    why: 'Why Variable Screens',
    players: 'Screen Players',
    blog: 'Blog',
    faq: 'FAQ',
    bookDemo: 'Schedule Demo',
    tryFree: 'Start Free',
  },
  hero: {
    headline: 'Give your live dashboards a cleaner stage than cycling browser tabs',
    subtitle:
      'Purpose-built display software for modern offices, operations centers, retail spaces, and every shared TV in between',
    primaryCta: 'Launch Your First Screen',
    secondaryCta: 'Schedule a Walkthrough',
    footnote: 'Free to begin · Works on screens you already own',
  },
  products: {
    eyebrow: 'PLAYER OPTIONS',
    heading: 'Pick how you power your screens',
    android: {
      title: 'Android TV & Google TV',
      badge: 'Most Popular',
      description:
        'Convert any smart television or streaming stick into an unattended, always-on dashboard display.',
      bullets: [
        'Link a screen in moments using a simple 6-digit pairing code',
        'Showcase Power BI, Google Sheets, Excel workbooks, clips, and PDFs',
        'Built-in offline caching with automatic playback self-healing',
      ],
      cta: 'Install via Google Play',
      footnote: 'Ready for Android TV, Google TV & HDMI streaming sticks.',
      imageAlt: 'Variable Screens player running borderless dashboards on an Android TV display',
    },
    windows: {
      title: 'Windows Desktop Player',
      description:
        'Repurpose any Windows desktop, spare notebook, or compact mini PC into a dedicated display controller.',
      bullets: [
        'Edge-to-edge fullscreen playback across single or multi-monitor walls',
        'On-device session sign-in that keeps private logins inside your network',
        'Hands-off rotation that pauses automatically when someone grabs the mouse',
      ],
      cta: 'Get on Microsoft Store',
      footnote: 'Built for Windows 10 & Windows 11',
      imageAlt: 'Variable Screens Windows application driving multi-monitor dashboard walls',
    },
    tabRevolver: {
      title: 'Tab Revolver',
      badge: 'Lightweight Extension',
      description:
        'Fast, zero-friction automatic tab switching right inside Google Chrome and Microsoft Edge.',
      cta: 'Add Free Extension',
      footnote: 'Compatible with Chrome and Edge desktop browsers',
      imageAlt: 'Tab Revolver extension badge for lightweight browser tab cycling',
    },
  },
  demo: {
    eyebrow: 'LIVE WALKTHROUGH',
    heading: 'See Variable Screens bring wall displays to life',
    posterAlt: 'Play Variable Screens walkthrough showing live dashboard playlists on mounted TVs',
  },
  socialProof: {
    rating: '4.5',
    usersLabel: '5,000+ active teams',
    quote:
      'Trusted globally by IT departments, network operations desks, cybersecurity teams, production plants, storefronts, and mission-critical command rooms.',
  },
  features: {
    bigHeadline: 'Edge-to-Edge. Resilient. Built for Teams.',
    heading: 'Everything required for dependable wallboards',
    subtitle:
      'Complete cloud digital signage engineered around the live data tools your organization already relies on. Skip custom media boxes, clunky drag-and-drop editors, and IT bottlenecks — drop in your links and go live.',
    items: [
      {
        title: 'Centralized cloud screen control',
        description:
          'Update schedules, swap dashboards, and push announcements to every display from one browser tab without walking up to a TV.',
        image: '/cards/feature-card-1.webp',
        alt: 'Centralized cloud console managing multiple remote screens and playlists',
      },
      {
        title: 'Tailored playlists for each location',
        description:
          'Assign unique content lineups, slide durations, and hourly schedules per monitor, department, or branch office.',
        image: '/cards/feature-card-2.webp',
        alt: 'Custom playlist builder organizing different dashboard schedules per screen',
      },
      {
        title: 'Precision zoom, auto-scroll, and clean framing',
        description:
          'Focus on key chart regions, smoothly pan down tall reports, and scale any web page so zero metrics get clipped.',
        image: '/cards/feature-card-3.webp',
        alt: 'Dashboard framing controls with custom zoom level and automated page scrolling',
      },
      {
        title: 'Smart pause when someone steps in',
        description:
          'Instantly halts slide cycling the moment keyboard or mouse input is detected, keeping live meetings uninterrupted.',
        image: '/cards/feature-card-4.webp',
        alt: 'Activity-aware playback indicator pausing rotation during live interaction',
      },
      {
        title: 'Device-bound authentication for private tools',
        description:
          'Log in directly on the display machine and stay signed in locally — sensitive credentials stay on your own hardware.',
        image: '/cards/feature-card-5.webp',
        alt: 'Local authentication workflow keeping dashboard logins securely on the display device',
      },
      {
        title: 'Zero proprietary player hardware',
        description:
          'Deploy right away on existing smart TVs, unused laptops, or an affordable mini PC without buying locked-down boxes.',
        image: '/cards/feature-card-6.webp',
        alt: 'Standard smart TV and compact mini PC running Variable Screens signage software',
      },
    ] as HomeFeature[],
  },
  integrations: {
    heading: 'Connects seamlessly with your everyday stack',
    subtitle:
      'Keep your analytics where they already live. Stream Power BI reports, Looker dashboards, Grafana panels, Google Sheets, Microsoft 365 files, live web apps, and video feeds directly to any screen.',
    imageAlt:
      'Variable Screens integrations including Power BI, Grafana, Looker, Google Sheets, Microsoft Excel, Outlook Calendar, Weather, and YouTube',
  },
  useCases: {
    eyebrow: 'BUILT FOR REAL SPACES',
    heading: 'Spaces powered by Variable Screens',
    subtitle: 'Designed for shared displays that teams actually rely on throughout the day',
    items: [
      {
        title: 'Operations & Monitoring Centers',
        description:
          'Network operations desks, SOC analysts, and live monitoring walls displaying continuous telemetry across multi-screen arrays without address bars or frozen tabs.',
      },
      {
        title: 'Boardrooms & Leadership Suites',
        description:
          'Real-time revenue scorecards and executive KPIs ready whenever leadership walks in — eliminating last-minute slide exports and outdated screenshots.',
      },
      {
        title: 'Hybrid Offices & Team Hubs',
        description:
          'Sales leaderboards, sprint progress, internal notices, and milestone celebrations running effortlessly on shared hallway monitors.',
      },
      {
        title: 'Campuses & Learning Spaces',
        description:
          'Class timetables, campus alerts, and event calendars distributed to every hallway screen from a single administrative console.',
      },
      {
        title: 'Clinics & Care Environments',
        description:
          'Patient reception updates, queue information, and clinical staff metrics running silently and reliably with zero daily upkeep.',
      },
      {
        title: 'Stores, Cafes & Showrooms',
        description:
          'Digital menus, seasonal promos, and live pricing synced across every storefront display in seconds — no thumb drives or reprints.',
      },
      {
        title: 'Warehouses & Production Lines',
        description:
          'Shift output counters, safety reminders, and fulfillment metrics displayed clearly on shop-floor TVs built for nonstop shifts.',
      },
      {
        title: 'Hotels & Guest Lounges',
        description:
          'Guest greetings, conference room directions, dining menus, and local schedules orchestrated cleanly from one cloud workspace.',
      },
    ] as HomeUseCase[],
  },
  transparency: {
    heading: 'Engineered with Open Visibility',
    description:
      'Our desktop player runs on Electron for dependable cross-platform performance and clear architecture. Security-conscious organizations that require code inspection or internal review can request direct source access.',
    cta: 'Request source code review',
    imageAlt: 'Security padlock illustration representing Variable Screens local privacy and code transparency',
  },
  blogSection: {
    eyebrow: 'BLOG & PLAYBOOKS',
    heading: 'Fresh insights for better workplace screens',
    subtitle:
      'Practical guides on dashboard layouts, Android TV wallboards, and reliable 24/7 digital signage.',
    emptyTitle: 'Editorial guides are on the way',
    emptyDescription:
      'We are putting together hands-on playbooks covering Power BI TV setups, multi-monitor Windows walls, and zero-maintenance screen networks. Check back soon or browse the blog hub.',
    upcomingTopics: [
      'Android TV Dashboard Setup',
      'Power BI Wallboards',
      'Control Room Architecture',
      'Windows Multi-Display',
    ],
    ctaLabel: 'Open the blog',
  },
  faq: {
    heading: 'Frequently asked questions',
    subheading: 'Straight answers on supported TVs, private dashboards, offline caching, and rollout',
    items: [
      {
        question: 'How is Variable Screens different from a simple browser tab rotator?',
        answer:
          'A browser extension is handy for quick tests, but it keeps toolbars on screen, cannot be managed from another location, and stalls when a session times out. Variable Screens gives you true chrome-free fullscreen across Android TV and Windows, centralized playlist editing, and automatic recovery built for nonstop operation.',
      },
      {
        question: 'Can I run Variable Screens directly on Android TV or Google TV?',
        answer:
          'Yes. Download our player app from the Google Play Store on any Android TV, Google TV, or compatible streaming stick, then pair the display in seconds with the 6-digit code shown on screen — no external computer needed.',
      },
      {
        question: 'Which dashboards, apps, and file formats can appear in a playlist?',
        answer:
          'You can mix Power BI, public or private Google Sheets, Microsoft Excel, Outlook Calendar, Grafana, Looker, standard web URLs, YouTube clips and live streams, MP4 videos, high-res images, PDF decks, live weather, news feeds, and custom team notices within the same rotation.',
      },
      {
        question: 'Is it possible to display private Power BI, Google Sheets, or Microsoft 365 data on a wall TV?',
        answer:
          'Absolutely. Connect Power BI through Single Sign-On, Microsoft Entra Service Principal (App Owns Data for unattended displays), or public embed URLs. For private Google Sheets, Excel, and Outlook calendars, authenticate once in the cloud console so TVs stay refreshed without typing passwords with a remote.',
      },
      {
        question: 'What happens to images and videos if office Wi-Fi flickers?',
        answer:
          'Both the Android TV and Windows players store images, PDFs, and MP4 videos locally on the device. Media switches smoothly without re-downloading every cycle, and live web dashboards automatically reconnect once the network returns.',
      },
      {
        question: 'How are logins and company metrics protected?',
        answer:
          'On Windows displays, website sessions remain confined to the local machine. For cloud integrations such as Power BI, Google Workspace, and Microsoft 365, tokens are stored encrypted on the server and never exposed directly inside TV browsers.',
      },
      {
        question: 'Will I have to purchase specialized signage media boxes?',
        answer:
          'Not at all. Variable Screens is built to work with hardware you already have on hand — Android TVs, Google TV dongles, existing Windows 10/11 desktops, spare notebooks, or low-cost mini PCs.',
      },
      {
        question: 'What does a digital signage player actually do, and do I need extra gear?',
        answer:
          'In older signage setups, you had to buy a separate hardware box for every monitor. Variable Screens turns your existing Android TV or Windows computer directly into the player, eliminating single-purpose hardware costs.',
      },
      {
        question: 'Does the Windows app handle multi-monitor setups and interactive desks?',
        answer:
          'Yes. Install directly from the Microsoft Store on Windows 10 or 11 to drive independent fullscreen views across multiple connected displays, keep credentials local, and pause playback automatically whenever someone moves the cursor.',
      },
      {
        question: 'Will my displays suddenly turn off if we add an extra screen?',
        answer:
          'Never. Your active screens keep running smoothly even if you temporarily exceed your plan count. You will simply receive a prompt to adjust your screen count or upgrade when convenient.',
      },
    ] as HomeFaqItem[],
  },
  bottomCta: {
    line1: 'Browser tabs helped you experiment. Variable Screens gives your walls',
    line2: 'the polish they were built for',
    subtitle: 'Borderless. Dependable. Free to get started.',
    primaryCta: 'Explore Screen Players',
    secondaryCta: 'Schedule a Walkthrough',
  },
} as const;
