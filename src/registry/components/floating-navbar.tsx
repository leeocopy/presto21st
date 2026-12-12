import { useState } from 'react'
import { motion } from 'framer-motion'
import { Layers, Sparkles } from 'lucide-react'

const NAV_LINKS = ['Overview', 'Components', 'Templates', 'Pricing', 'Docs']

export function FloatingNavbar() {
  const [activeTab, setActiveTab] = useState('Components')

  return (
    <div className="flex w-full items-center justify-center py-8 px-4">
      <nav className="relative flex w-full max-w-2xl items-center justify-between gap-3 rounded-full border border-white/15 bg-zinc-900/80 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        {/* Brand */}
        <div className="flex items-center gap-2 pl-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-violet-400 text-white shadow-inner">
            <Layers className="h-3.5 w-3.5" />
          </div>
          <span className="hidden text-sm font-semibold tracking-tight text-white sm:inline">
            VaultUI
          </span>
        </div>

        {/* Animated Pill Links */}
        <div className="flex items-center gap-0.5 overflow-x-auto">
          {NAV_LINKS.map((item) => {
            const isActive = activeTab === item
            return (
              <button
                key={item}
                type="button"
                onClick={() => setActiveTab(item)}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="floating-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white/12 ring-1 ring-white/15"
                  />
                )}
                {item}
              </button>
            )
          })}
        </div>

        {/* Action CTA */}
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
        >
          <Sparkles className="h-3 w-3" />
          Get Pro
        </button>
      </nav>
    </div>
  )
}

export default FloatingNavbar

