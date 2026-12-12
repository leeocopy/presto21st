import { TemplateFrame, type TemplatePageOption } from '@/components/TemplateFrame'
import type { ComponentCategory, RegistryItem } from './types'

// Standalone React + Tailwind Components Extracted from Template 1 (Klaas)
import KlaasHero from './components/klaas-hero'
import KlaasTreatmentCategories from './components/klaas-treatment-categories'
import KlaasFeaturedTreatments from './components/klaas-featured-treatments'
import KlaasClinicsHover from './components/klaas-clinics-hover'
import KlaasGalleryTabs from './components/klaas-gallery-tabs'
import KlaasTeamShowcase from './components/klaas-team-showcase'

import klaasHeroCode from './components/klaas-hero.tsx?raw'
import klaasTreatmentCategoriesCode from './components/klaas-treatment-categories.tsx?raw'
import klaasFeaturedTreatmentsCode from './components/klaas-featured-treatments.tsx?raw'
import klaasClinicsHoverCode from './components/klaas-clinics-hover.tsx?raw'
import klaasGalleryTabsCode from './components/klaas-gallery-tabs.tsx?raw'
import klaasTeamShowcaseCode from './components/klaas-team-showcase.tsx?raw'

const BASE = '/templates/template-1'

const SOURCE = {
  name: 'Template 1 — Klaas',
  url: `${BASE}/index.html`,
}

const ALL_SITE_PAGES: TemplatePageOption[] = [
  { label: 'Home 1', path: `${BASE}/index.html` },
  { label: 'Home 2', path: `${BASE}/home-2.html` },
  { label: 'Home 3', path: `${BASE}/home-3.html` },
  { label: 'About', path: `${BASE}/about-1.html` },
  { label: 'Treatments', path: `${BASE}/treatments-1.html` },
  { label: 'Fees', path: `${BASE}/fees.html` },
  { label: 'Reviews', path: `${BASE}/reviews.html` },
  { label: 'Clinics', path: `${BASE}/clinics.html` },
  { label: 'Blog', path: `${BASE}/blog.html` },
  { label: 'Book Online', path: `${BASE}/book-online.html` },
  { label: 'Contact', path: `${BASE}/contact.html` },
  { label: 'UI Kit', path: `${BASE}/ui-kit-overview.html` },
]

function makeHtmlItem(opts: {
  id: string
  name: string
  description: string
  category: ComponentCategory
  relPath: string
  tags: string[]
  pages?: TemplatePageOption[]
}): RegistryItem {
  const url = `${BASE}/${opts.relPath}`
  const Component = () => (
    <TemplateFrame src={url} title={opts.name} pages={opts.pages} />
  )

  return {
    id: opts.id,
    name: opts.name,
    description: opts.description,
    category: opts.category,
    source: SOURCE,
    tags: ['template-1', 'klaas', 'exact-html', ...opts.tags],
    dependencies: [],
    previewHeight: 'full',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: Component,
    code: `<!-- Local Exact Template Source -->
<!-- File: /Users/leonimhil/Desktop/21st/template 1/${opts.relPath} -->
<!-- Live URL: ${url} -->

<iframe
  src="${url}"
  title="${opts.name}"
  style="width: 100%; height: 100vh; border: 0;"
/>`,
  }
}

export const TEMPLATE_1_ITEMS: RegistryItem[] = [
  makeHtmlItem({
    id: 'template-1-full-site',
    name: 'Template 1 — Klaas Complete Site (Exact)',
    description:
      'Your exact local Template 1 (Klaas) mounted as-is with all original CSS, Webflow animations, local fonts, 480+ images, and live page switcher across Home 1/2/3, About, Treatments, Fees, Reviews, Clinics, Blog, Book Online, Contact & UI Kit.',
    category: 'Templates',
    relPath: 'index.html',
    tags: ['full-site', 'multipage', 'webflow', 'dentist'],
    pages: ALL_SITE_PAGES,
  }),

  // === EXTRACTED STANDALONE REACT + TAILWIND COMPONENTS FROM TEMPLATE 1 ===
  {
    id: 'klaas-hero',
    name: 'Klaas — Boutique Clinic Split Hero (React)',
    description:
      'Extracted React + Tailwind split editorial hero from Template 1 using #fafafa, #12042c, #e4d9d1 linen, floating appointment card, and local clinic imagery.',
    category: 'Heroes',
    source: SOURCE,
    tags: ['template-1', 'klaas', 'react', 'hero', 'split', 'clinic'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KlaasHero,
    code: klaasHeroCode,
  },
  {
    id: 'klaas-treatment-categories',
    name: 'Klaas — 3-Column Treatment Cards (React)',
    description:
      'Extracted React + Tailwind 3-column specialty cards (General Dentistry, Cosmetic Dentistry, Teeth Straightening) with image zoom and pill arrows.',
    category: 'Cards',
    source: SOURCE,
    tags: ['template-1', 'klaas', 'react', 'cards', 'treatments'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KlaasTreatmentCategories,
    code: klaasTreatmentCategoriesCode,
  },
  {
    id: 'klaas-featured-treatments',
    name: 'Klaas — Dark Navy Featured Treatments (React)',
    description:
      'Extracted React + Tailwind dark navy (#03192c) interactive treatment cards with transparent pricing pills, highlights, and hover expansion.',
    category: 'Pricing',
    source: SOURCE,
    tags: ['template-1', 'klaas', 'react', 'pricing', 'dark-navy'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'dark',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KlaasFeaturedTreatments,
    code: klaasFeaturedTreatmentsCode,
  },
  {
    id: 'klaas-clinics-hover',
    name: 'Klaas — Interactive City Clinics Hover Reveal (React)',
    description:
      'Extracted React + Tailwind full-bleed dark city list (London, Berlin, Amsterdam) where hovering each city smoothly crossfades the architectural clinic background.',
    category: 'Backgrounds',
    source: SOURCE,
    tags: ['template-1', 'klaas', 'react', 'hover-reveal', 'clinics', 'interactive'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'dark',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KlaasClinicsHover,
    code: klaasClinicsHoverCode,
  },
  {
    id: 'klaas-gallery-tabs',
    name: 'Klaas — Tabbed Success Stories & Lightbox (React)',
    description:
      'Extracted React + Tailwind tabbed gallery (General / Aesthetics / Smile) with spring pill indicator, 4-column photo grid, and full-screen Lightbox modal.',
    category: 'Bento',
    source: SOURCE,
    tags: ['template-1', 'klaas', 'react', 'tabs', 'gallery', 'lightbox'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KlaasGalleryTabs,
    code: klaasGalleryTabsCode,
  },
  {
    id: 'klaas-team-showcase',
    name: 'Klaas — Warm Linen Team & Experience Grid (React)',
    description:
      'Extracted React + Tailwind warm linen (#e4d9d1) experience banner ("Over 20 years of experience") paired with a 3-column specialist portrait grid.',
    category: 'Features',
    source: SOURCE,
    tags: ['template-1', 'klaas', 'react', 'team', 'linen', 'stats'],
    dependencies: ['framer-motion', 'lucide-react'],
    previewHeight: 'lg',
    defaultTheme: 'light',
    fullBleed: true,
    addedAt: '2026-12-12',
    component: KlaasTeamShowcase,
    code: klaasTeamShowcaseCode,
  },
  makeHtmlItem({
    id: 'template-1-hero-headers',
    name: 'Klaas UI Kit — Hero Headers',
    description:
      'All original Hero Header sections from Template 1 (ui-kit/hero-headers.html) with exact animations and styling.',
    category: 'Heroes',
    relPath: 'ui-kit/hero-headers.html',
    tags: ['ui-kit', 'hero', 'headers'],
  }),
  makeHtmlItem({
    id: 'template-1-navigation',
    name: 'Klaas UI Kit — Navigation Bars',
    description:
      'Original Navigation bar layouts & dropdowns from Template 1 (ui-kit/navigation.html).',
    category: 'Navbars',
    relPath: 'ui-kit/navigation.html',
    tags: ['ui-kit', 'navbar', 'menu'],
  }),
  makeHtmlItem({
    id: 'template-1-buttons',
    name: 'Klaas UI Kit — Buttons System',
    description:
      'All original button styles and hover interactions from Template 1 (ui-kit/buttons.html).',
    category: 'Buttons',
    relPath: 'ui-kit/buttons.html',
    tags: ['ui-kit', 'buttons', 'cta'],
  }),
  makeHtmlItem({
    id: 'template-1-cta-sections',
    name: 'Klaas UI Kit — Call to Action Sections',
    description:
      'Original Call-to-Action banners & booking sections from Template 1 (ui-kit/call-to-action-sections.html).',
    category: 'Features',
    relPath: 'ui-kit/call-to-action-sections.html',
    tags: ['ui-kit', 'cta', 'sections'],
  }),
  makeHtmlItem({
    id: 'template-1-tabs',
    name: 'Klaas UI Kit — Interactive Tabs',
    description:
      'Original animated tab switchers from Template 1 (ui-kit/tabs.html).',
    category: 'Bento',
    relPath: 'ui-kit/tabs.html',
    tags: ['ui-kit', 'tabs', 'interactive'],
  }),
  makeHtmlItem({
    id: 'template-1-gallery',
    name: 'Klaas UI Kit — Gallery & Lightbox',
    description:
      'Original responsive gallery grids and lightbox components from Template 1 (ui-kit/gallery.html).',
    category: 'Cards',
    relPath: 'ui-kit/gallery.html',
    tags: ['ui-kit', 'gallery', 'lightbox'],
  }),
  makeHtmlItem({
    id: 'template-1-image-animations',
    name: 'Klaas UI Kit — Image Scroll Animations',
    description:
      'Original scroll-triggered image reveal & parallax animations from Template 1 (ui-kit/image-animations.html).',
    category: 'Backgrounds',
    relPath: 'ui-kit/image-animations.html',
    tags: ['ui-kit', 'animations', 'scroll', 'images'],
  }),
  makeHtmlItem({
    id: 'template-1-cms-listings',
    name: 'Klaas UI Kit — CMS Listings & Cards',
    description:
      'Original clinic, team, treatment, and blog listing grids from Template 1 (ui-kit/cms-listings.html).',
    category: 'Cards',
    relPath: 'ui-kit/cms-listings.html',
    tags: ['ui-kit', 'cms', 'cards', 'listings'],
  }),
  makeHtmlItem({
    id: 'template-1-forms',
    name: 'Klaas UI Kit — Forms & Booking Inputs',
    description:
      'Original contact & online booking form layouts from Template 1 (ui-kit/forms.html).',
    category: 'Features',
    relPath: 'ui-kit/forms.html',
    tags: ['ui-kit', 'forms', 'inputs'],
  }),
  makeHtmlItem({
    id: 'template-1-static-contents',
    name: 'Klaas UI Kit — Static Editorial Sections',
    description:
      'Original editorial content blocks and grids from Template 1 (ui-kit/static-contents.html).',
    category: 'Features',
    relPath: 'ui-kit/static-contents.html',
    tags: ['ui-kit', 'editorial', 'content'],
  }),
  makeHtmlItem({
    id: 'template-1-footers',
    name: 'Klaas UI Kit — Footers Collection',
    description:
      'All original footer layouts from Template 1 (ui-kit/footers.html).',
    category: 'Footers',
    relPath: 'ui-kit/footers.html',
    tags: ['ui-kit', 'footers'],
  }),
  makeHtmlItem({
    id: 'template-1-style-guide',
    name: 'Klaas UI Kit — Style Guide & Tokens',
    description:
      'Original typography, color palette, spacing, and design tokens guide from Template 1 (ui-kit/style-guide.html).',
    category: 'Templates',
    relPath: 'ui-kit/style-guide.html',
    tags: ['ui-kit', 'style-guide', 'tokens'],
  }),
]

