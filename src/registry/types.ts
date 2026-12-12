import type { ComponentType } from 'react'

export type ComponentCategory =
  | 'Templates'
  | 'Heroes'
  | 'Navbars'
  | 'Buttons'
  | 'Cards'
  | 'Pricing'
  | 'Features'
  | 'Bento'
  | 'Testimonials'
  | 'Footers'
  | 'Backgrounds'
  | 'AI & Chat'

export interface RegistrySource {
  name: string
  url?: string
}

export interface RegistryItem {
  id: string
  name: string
  description: string
  category: ComponentCategory
  source: RegistrySource
  tags: string[]
  dependencies: string[]
  /** Preferred canvas height in the inspector preview */
  previewHeight?: 'sm' | 'md' | 'lg' | 'full'
  /** Default canvas theme for best presentation */
  defaultTheme?: 'dark' | 'light'
  /** Renders edge-to-edge inside a scrollable preview frame (ideal for full themes & scroll sections) */
  fullBleed?: boolean
  addedAt: string
  component: ComponentType
  code: string
}

export const ALL_CATEGORIES: ComponentCategory[] = [
  'Templates',
  'Heroes',
  'Navbars',
  'Cards',
  'Bento',
  'Buttons',
  'Features',
  'Pricing',
  'Testimonials',
  'Footers',
  'Backgrounds',
  'AI & Chat',
]

