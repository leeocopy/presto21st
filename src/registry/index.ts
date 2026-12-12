import type { RegistryItem } from './types'
import { TEMPLATE_1_ITEMS } from './template-1'
import StoneHouseScrollHeroDemo from './components/stone-house-scroll-hero-demo'
import stoneHouseScrollHeroCode from '@/components/ui/stone-house-scroll-hero.tsx?raw'

// KINETIC: Complete GSAP + ScrollTrigger + Lenis Studio Theme & Sections
import KineticFullTheme from './components/kinetic-full-theme'
import KineticHero from './components/kinetic-hero'
import KineticNav from './components/kinetic-nav'
import KineticIntro from './components/kinetic-intro'
import KineticPrograms from './components/kinetic-programs'
import KineticPillars from './components/kinetic-pillars'
import KineticReel from './components/kinetic-reel'
import KineticTestimonials from './components/kinetic-testimonials'
import KineticApp from './components/kinetic-app'
import KineticFaq from './components/kinetic-faq'
import KineticFooter from './components/kinetic-footer'
import FitlabMagneticButtonShowcase from './components/fitlab-magnetic-button'

// Starter Components
import SpotlightHero from './components/spotlight-hero'
import FloatingNavbar from './components/floating-navbar'
import SpotlightBentoGrid from './components/spotlight-bento-card'

// Raw source code (automatically synced by Vite ?raw)
import kineticFullThemeCode from './components/kinetic-full-theme.tsx?raw'
import kineticHeroCode from './components/kinetic-hero.tsx?raw'
import kineticNavCode from './components/kinetic-nav.tsx?raw'
import kineticIntroCode from './components/kinetic-intro.tsx?raw'
import kineticProgramsCode from './components/kinetic-programs.tsx?raw'
import kineticPillarsCode from './components/kinetic-pillars.tsx?raw'
import kineticReelCode from './components/kinetic-reel.tsx?raw'
import kineticTestimonialsCode from './components/kinetic-testimonials.tsx?raw'
import kineticAppCode from './components/kinetic-app.tsx?raw'
import kineticFaqCode from './components/kinetic-faq.tsx?raw'
import kineticFooterCode from './components/kinetic-footer.tsx?raw'
import magneticButtonCode from './components/fitlab-magnetic-button.tsx?raw'

import spotlightHeroCode from './components/spotlight-hero.tsx?raw'
import floatingNavbarCode from './components/floating-navbar.tsx?raw'
import spotlightBentoCode from './components/spotlight-bento-card.tsx?raw'

const KINETIC_SOURCE = {
  name: 'Kinetic Studio (fitlab.nl inspired)',
  url: 'https://www.fitlab.nl/',
}

export const REGISTRY: RegistryItem[] = [
  // === STONE HOUSE SCROLL HERO (21st.dev @/components/ui/stone-house-scroll-hero) ===
  {
    id: 'stone-house-scroll-hero',
    name: 'Stone House — Scroll-Scrubbed Film Hero',
    description:
      'Architectural scroll-scrubbed 24fps film hero with Web Audio ambient spatial soundscape, mullion-tracked typography, pool-edge clip-path reveal, and sticky 4-room residence showcase. Click Fullscreen to scroll the entire film experience.',
    category: 'Heroes',
    source: {
      name: '21st.dev / Stone House',
      url: 'https://21st.dev/',
    },
    tags: [
      'scroll-video',
      'hero',
      'architecture',
      'web-audio',
      'framer-motion',
      'editorial',
    ],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'full',
    defaultTheme: 'dark',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: StoneHouseScrollHeroDemo,
    code: stoneHouseScrollHeroCode,
  },

  // === TEMPLATE 1 — KLAAS (EXACT LOCAL TEMPLATE + 12 UI KIT PAGES) ===
  ...TEMPLATE_1_ITEMS,

  // === KINETIC: FULL ASSEMBLED GSAP + LENIS THEME ===
  {
    id: 'kinetic-full-theme',
    name: 'Kinetic: Complete Studio Theme (GSAP + Lenis)',
    description:
      'Complete rebranded studio theme powered by GSAP 3 + ScrollTrigger + Lenis smooth scroll. Features floating pill nav, parallax dot-matrix hero, editorial intro, 6-program full-photo cards, scroll-pinned Three Pillars with rotating sunburst, scroll-expanding showreel, draggable testimonials, app showcase, FAQ accordion, and monumental footer. Click Fullscreen to scroll the entire site.',
    category: 'Templates',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'full-theme', 'gsap', 'scrolltrigger', 'lenis', 'dot-matrix'],
    dependencies: ['gsap', 'lenis', 'framer-motion', 'lucide-react'],
    previewHeight: 'full',
    defaultTheme: 'dark',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticFullTheme,
    code: kineticFullThemeCode,
  },

  // === KINETIC: INDIVIDUAL SECTIONS & COMPONENTS ===
  {
    id: 'kinetic-hero',
    name: 'Kinetic: GSAP Parallax Dot-Matrix Hero',
    description:
      'Full-viewport atmospheric hero with GSAP blurred word-by-word reveal, 0.0→9.8/10 rating counter tween, ScrollTrigger background parallax, and bottom-left 1:26 film lightbox card.',
    category: 'Heroes',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'hero', 'gsap', 'parallax', 'dot-matrix', 'counter'],
    dependencies: ['gsap', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'dark',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticHero,
    code: kineticHeroCode,
  },
  {
    id: 'kinetic-nav',
    name: 'Kinetic: Floating Pill Nav & 3-Col Drawer',
    description:
      'Separated off-white pill controls with live hover image-swap Programs dropdown, terracotta intake pill, dot-matrix Menu trigger, and 3-column fullscreen black drawer with bronze bar.',
    category: 'Navbars',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'navbar', 'dropdown', 'drawer', 'pills'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'md',
    defaultTheme: 'dark',
    addedAt: '2026-12-12',
    component: KineticNav,
    code: kineticNavCode,
  },
  {
    id: 'kinetic-intro',
    name: 'Kinetic: Studio Strip & GSAP Blur Reveal',
    description:
      'Concrete-grey (#dbdbdb) editorial intro with interactive studio selector pills and GSAP ScrollTrigger staggered word-by-word blur-up typography.',
    category: 'Features',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'editorial', 'gsap', 'scrolltrigger', 'locations'],
    dependencies: ['gsap', 'lucide-react'],
    previewHeight: 'md',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticIntro,
    code: kineticIntroCode,
  },
  {
    id: 'kinetic-programs',
    name: 'Kinetic: 6-Program Full-Photo Cards',
    description:
      'GSAP staggered editorial photography cards with location filter pills, smooth image zoom on hover, rotating terracotta arrow, and sliding studio tags.',
    category: 'Cards',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'cards', 'gsap', 'filter', 'photography'],
    dependencies: ['gsap', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticPrograms,
    code: kineticProgramsCode,
  },
  {
    id: 'kinetic-pillars',
    name: 'Kinetic: Scroll-Pinned 3 Pillars & Sunburst',
    description:
      'Interactive Three Pillars culture switcher with GSAP ScrollTrigger scrubbed rotating sunburst emblem and crossfading photography stage.',
    category: 'Bento',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'pillars', 'gsap', 'scrolltrigger', 'sunburst'],
    dependencies: ['gsap', 'framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticPillars,
    code: kineticPillarsCode,
  },
  {
    id: 'kinetic-reel',
    name: 'Kinetic: GSAP Scroll-Expanding Showreel',
    description:
      'Showreel player scrubbed by GSAP ScrollTrigger from an inset rounded frame to full showcase width, with play/pause equalizer bars and interactive scrubber.',
    category: 'Backgrounds',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'showreel', 'gsap', 'scrolltrigger', 'video'],
    dependencies: ['gsap', 'framer-motion', 'lucide-react'],
    previewHeight: 'md',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticReel,
    code: kineticReelCode,
  },
  {
    id: 'kinetic-testimonials',
    name: 'Kinetic: Draggable Review Slider & Lines',
    description:
      'Swipe/drag member review carousel with architectural 5-line progress indicator, dot-matrix 1/5 counter, and 5/5 bronze star badge.',
    category: 'Testimonials',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'testimonials', 'draggable', 'slider'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'md',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticTestimonials,
    code: kineticTestimonialsCode,
  },
  {
    id: 'kinetic-app',
    name: 'Kinetic: App Feature Tabs & Phone Mockup',
    description:
      'Interactive companion app showcase switching smoothly between Progress, Fuel, and Training Plans with animated live progress bars.',
    category: 'Features',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'app', 'phone-mockup', 'tabs'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticApp,
    code: kineticAppCode,
  },
  {
    id: 'kinetic-faq',
    name: 'Kinetic: Quick-Nav FAQ Accordion',
    description:
      'Category-filtered FAQ accordion with sibling-auto-close behavior, rotating terracotta plus button, and smooth cubic-bezier(0.32, 0.72, 0, 1) motion.',
    category: 'Features',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'faq', 'accordion', 'filter'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticFaq,
    code: kineticFaqCode,
  },
  {
    id: 'kinetic-footer',
    name: 'Kinetic: Monumental Dot-Matrix Footer',
    description:
      'Architectural black footer featuring giant dot-matrix display, terracotta intake button, 4-column studio & app grid, and bronze back-to-top bar.',
    category: 'Footers',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'footer', 'dot-matrix', 'bronze'],
    dependencies: ['lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'dark',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KineticFooter,
    code: kineticFooterCode,
  },
  {
    id: 'kinetic-magnetic-button',
    name: 'Kinetic: Expanding Circle CTA Buttons',
    description:
      'Circular double-arrow swap button system using cubic-bezier(0.65, 0, 0.35, 1) in Dark, Light, and Terracotta (#b84e31) pill variants.',
    category: 'Buttons',
    source: KINETIC_SOURCE,
    tags: ['kinetic', 'button', 'cta', 'hover', 'micro-interaction'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'sm',
    defaultTheme: 'light',
    addedAt: '2026-12-12',
    component: FitlabMagneticButtonShowcase,
    code: magneticButtonCode,
  },

  // === STARTER VAULT COMPONENTS ===
  {
    id: 'spotlight-hero',
    name: 'Spotlight SaaS Hero',
    description:
      'Dark-first hero section with a radial top spotlight, subtle grid mask, animated announcement pill, gradient headline, and metrics bar.',
    category: 'Heroes',
    source: {
      name: 'Linear / Vercel style',
      url: 'https://linear.app',
    },
    tags: ['hero', 'dark', 'spotlight', 'gradient', 'saas', 'motion'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'dark',
    addedAt: '2026-12-12',
    component: SpotlightHero,
    code: spotlightHeroCode,
  },
  {
    id: 'floating-navbar',
    name: 'Floating Glass Pill Navbar',
    description:
      'Frosted glass pill navigation bar with a spring-animated active tab indicator using Framer Motion layoutId.',
    category: 'Navbars',
    source: {
      name: 'Raycast / Apple style',
      url: 'https://raycast.com',
    },
    tags: ['navbar', 'glassmorphism', 'pill', 'navigation', 'framer-motion'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'sm',
    defaultTheme: 'dark',
    addedAt: '2026-12-12',
    component: FloatingNavbar,
    code: floatingNavbarCode,
  },
  {
    id: 'spotlight-bento-grid',
    name: 'Cursor Spotlight Bento Cards',
    description:
      'Interactive 3-column bento feature grid where each card tracks the mouse cursor with a soft radial spotlight glow.',
    category: 'Bento',
    source: {
      name: 'Stripe / Vercel style',
      url: 'https://stripe.com',
    },
    tags: ['bento', 'cards', 'hover', 'spotlight', 'interactive'],
    dependencies: ['lucide-react'],
    previewHeight: 'md',
    defaultTheme: 'dark',
    addedAt: '2026-12-12',
    component: SpotlightBentoGrid,
    code: spotlightBentoCode,
  },
]

export * from './types'
