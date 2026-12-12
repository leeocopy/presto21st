import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, X } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

const PROGRAMS = [
  {
    name: 'Personal training',
    tag: '1-op-1 begeleiding',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=500&q=75',
  },
  {
    name: 'Duo training',
    tag: 'Samen sterker',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=500&q=75',
  },
  {
    name: 'Fitlab: for her',
    tag: 'Voor haar',
    img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=500&q=75',
  },
  {
    name: 'Active ager',
    tag: '55+ Vitaliteit',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=500&q=75',
  },
  {
    name: 'Fitlab: business',
    tag: 'Bedrijfsfitness',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=500&q=75',
  },
  {
    name: 'Fitlab: at Home',
    tag: 'Thuis trainen',
    img: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=500&q=75',
  },
]

const MENU_LINKS = [
  'Trainingen',
  'Locaties',
  'Over Fitlab',
  'Aanpak',
  'Insights',
  'FAQ',
  'Contact',
]

interface FitlabFloatingNavProps {
  /** Use true when floating over the Full-Page Theme */
  overlay?: boolean
}

export function FitlabFloatingNav({ overlay = false }: FitlabFloatingNavProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [hoveredProgram, setHoveredProgram] = useState(PROGRAMS[0])
  const [menuOpen, setMenuOpen] = useState(false)

  const navBar = (
    <header className="relative z-40 flex flex-wrap items-center justify-between gap-3">
      <div className="font-dotmatrix text-2xl tracking-wider text-[#ececec] mix-blend-difference">
        fitlab:
      </div>

      {/* Separated Pill Controls (exact Fitlab signature) */}
      <div className="flex flex-wrap items-center gap-1.5">
        {/* Training Dropdown Pill with Hover Image Swap (nav-dropdown__img-item) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setDropdownOpen((v) => !v)
              setMenuOpen(false)
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#ececec] px-4 py-2 text-xs font-medium tracking-[-0.03em] text-black shadow-sm transition hover:bg-white"
          >
            <span>Training</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.28, ease: MOTION_EASE }}
                className="absolute right-0 mt-2 grid w-[420px] max-w-[90vw] origin-top-right grid-cols-12 gap-2 rounded-2xl border border-black/10 bg-[#ececec] p-2.5 text-black shadow-2xl"
              >
                <div className="col-span-7 flex flex-col gap-0.5">
                  {PROGRAMS.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => setHoveredProgram(item)}
                      onClick={() => setDropdownOpen(false)}
                      className="group flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-black hover:text-[#ececec]"
                    >
                      <div>
                        <div className="text-xs font-semibold tracking-[-0.03em]">
                          {item.name}
                        </div>
                        <div className="text-[10px] opacity-60">{item.tag}</div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                    </button>
                  ))}
                </div>

                {/* Live Hover Image Preview */}
                <div className="relative col-span-5 overflow-hidden rounded-xl bg-black">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={hoveredProgram.name}
                      src={hoveredProgram.img}
                      alt={hoveredProgram.name}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, ease: MOTION_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Aanpak Pill */}
        <a
          href="#pillars"
          className="group inline-flex items-center gap-1.5 rounded-full bg-[#ececec] px-4 py-2 text-xs font-medium tracking-[-0.03em] text-black shadow-sm transition hover:bg-white"
        >
          <span>Aanpak</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>

        {/* Plan je intake Terracotta Pill */}
        <a
          href="#footer"
          className="group inline-flex items-center gap-1.5 rounded-full bg-[#ececec] px-4 py-2 text-xs font-medium tracking-[-0.03em] text-[#b84e31] shadow-sm transition hover:bg-[#b84e31] hover:text-[#ececec]"
        >
          <span>Plan je intake</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>

        {/* Menu Trigger Pill with Dot-Matrix Icon */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen((v) => !v)
            setDropdownOpen(false)
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#ececec] px-4 py-2 text-xs font-medium tracking-[-0.03em] text-black shadow-sm transition hover:bg-white"
        >
          <span>{menuOpen ? 'Sluit' : 'Menu'}</span>
          {menuOpen ? (
            <X className="h-3.5 w-3.5" />
          ) : (
            <span className="grid grid-cols-4 gap-[2px]">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="h-[2.5px] w-[2.5px] rounded-full bg-black" />
              ))}
            </span>
          )}
        </button>
      </div>
    </header>
  )

  const drawer = (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.44, ease: MOTION_EASE }}
          className={`${
            overlay ? 'fixed' : 'absolute'
          } inset-0 z-30 flex flex-col justify-between bg-black pt-24 text-[#ececec]`}
        >
          {/* 3-Column Architectural Menu (nav-menu__left / center / right) */}
          <div className="grid flex-1 grid-cols-1 gap-8 px-6 pb-8 sm:px-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center gap-2 lg:col-span-5">
              <span className="mb-2 text-[11px] uppercase tracking-widest text-zinc-500">
                Navigatie
              </span>
              {MENU_LINKS.map((link, idx) => (
                <motion.button
                  key={link}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 + idx * 0.032,
                    duration: 0.36,
                    ease: MOTION_EASE,
                  }}
                  onClick={() => setMenuOpen(false)}
                  className="font-dotmatrix text-left text-3xl uppercase tracking-tight text-[#ececec] transition-colors hover:text-[#b84e31] sm:text-4xl"
                >
                  {link}
                </motion.button>
              ))}
            </div>

            <div className="hidden flex-col justify-center gap-3 lg:col-span-4 lg:flex">
              <span className="text-[11px] uppercase tracking-widest text-zinc-500">
                Trainingen
              </span>
              {PROGRAMS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-white/10 pb-2 text-left text-sm text-zinc-300 transition hover:text-[#b84e31]"
                >
                  <span>{p.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>

            <div className="hidden flex-col justify-end gap-3 lg:col-span-3 lg:flex">
              <div className="overflow-hidden rounded-xl border border-white/15">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=75"
                  alt="Fitlab Studio"
                  className="h-36 w-full object-cover"
                />
              </div>
              <div className="text-xs text-zinc-400">
                <strong className="text-[#ececec]">Bezoek onze locaties</strong>
                <p className="mt-1">Getfertplein • De Melkhal • Twentepoort</p>
              </div>
            </div>
          </div>

          {/* Signature Bronze Bottom Bar (#b89431) */}
          <div className="flex items-center justify-between bg-[#b89431] px-6 py-3 text-xs font-medium text-black sm:px-10">
            <span>Bezoek onze locaties: Getfertplein • Melkhal • Twentepoort</span>
            <span className="font-dotmatrix uppercase">Enschede</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  if (overlay) {
    return (
      <>
        <div className="sticky top-0 z-40 px-6 py-4 sm:px-10">{navBar}</div>
        {drawer}
      </>
    )
  }

  return (
    <div className="relative min-h-[420px] w-full overflow-hidden rounded-2xl bg-zinc-900 p-5 sm:p-7">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(184,78,49,0.22),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(108,152,163,0.18),transparent_50%)]" />
      {navBar}
      <div className="relative z-10 flex h-72 flex-col items-center justify-center text-center">
        <p className="text-xs uppercase tracking-widest text-white/40">
          Interactive Fitlab Navigation
        </p>
        <p className="mt-1 text-sm text-white/75">
          Hover programs inside <strong className="text-white">Training</strong>{' '}
          for live image swap, or click <strong className="text-white">Menu</strong>.
        </p>
      </div>
      {drawer}
    </div>
  )
}

export default FitlabFloatingNav
