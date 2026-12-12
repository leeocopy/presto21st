import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import { Activity, Flame, Target } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

const PILLARS = [
  {
    number: '01',
    title: 'Bewegen met een doel',
    tagline: 'Slim trainen',
    accent: '#b84e31',
    icon: Target,
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80',
    body: 'Bij Fitlab bouwen we vooruitgang met precisie. Elke sessie heeft een helder doel: sterker, mobieler en belastbaarder worden op jouw tempo.',
    stat: '100% Maatwerk',
  },
  {
    number: '02',
    title: 'Energie die je voelt',
    tagline: 'Beter voeden',
    accent: '#b89431',
    icon: Flame,
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80',
    body: 'Geen strenge diëten maar duurzame gewoontes die je dagelijkse energie, slaap en herstel direct naar een hoger niveau tillen.',
    stat: 'Duurzame Balans',
  },
  {
    number: '03',
    title: 'Waar verandering begint',
    tagline: 'Blijvend groeien',
    accent: '#6c98a3',
    icon: Activity,
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
    body: 'Resultaat dat blijft. Door persoonlijke aandacht, meetbare voortgang en een rustige studio-omgeving blijft trainen iets waar je naar uitkijkt.',
    stat: '9.8/10 Score',
  },
]

/** Fitlab's iconic radial sunburst emblem (.sunburst) */
function FitlabSunburst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {Array.from({ length: 16 }).map((_, i) => (
        <line
          key={i}
          x1="60"
          y1="8"
          x2="60"
          y2="34"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${i * 22.5} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="10" fill="currentColor" />
    </svg>
  )
}

interface FitlabThreePillarsProps {
  /** Enables tall scroll-pinned sticky storytelling track inside full pages */
  scrollPinned?: boolean
}

export function FitlabThreePillars({
  scrollPinned = false,
}: FitlabThreePillarsProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [activeIdx, setActiveIdx] = useState(0)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  // Rotate the sunburst emblem continuously as user scrolls
  const sunburstRotate = useTransform(scrollYProgress, [0, 1], [0, 180])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!scrollPinned) return
    if (latest < 0.33) setActiveIdx(0)
    else if (latest < 0.66) setActiveIdx(1)
    else setActiveIdx(2)
  })

  const active = PILLARS[activeIdx]
  const ActiveIcon = active.icon

  return (
    <div
      id="pillars"
      ref={trackRef}
      className={scrollPinned ? 'relative min-h-[240vh] w-full bg-[#dbdbdb]' : 'w-full bg-[#dbdbdb]'}
    >
      <section
        className={`${
          scrollPinned ? 'sticky top-0 min-h-screen flex items-center' : ''
        } w-full px-6 py-16 text-black sm:px-10 sm:py-20`}
      >
        <div className="mx-auto w-full max-w-7xl">
          {/* Header with Scroll-Rotating Sunburst */}
          <div className="flex flex-col gap-4 border-b border-black/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-black/60">
                De Fitlab cultuur
              </span>
              <h2 className="font-dotmatrix mt-2 text-4xl uppercase text-black sm:text-6xl">
                THREE PILLARS
                <br />
                ONE MINDSET
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <p className="max-w-xs text-xs leading-relaxed tracking-[-0.02em] text-black/70">
                Bij Fitlab bouwen we vooruitgang met precisie. Slim trainen,
                beter voeden, blijvend groeien.
              </p>
              <motion.div
                style={{ rotate: sunburstRotate }}
                className="hidden h-14 w-14 shrink-0 text-black/80 sm:block"
              >
                <FitlabSunburst className="h-full w-full" />
              </motion.div>
            </div>
          </div>

          {/* Interactive / Scroll-Driven Split Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Pillar Selectors */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              {PILLARS.map((pillar, idx) => {
                const isSelected = idx === activeIdx
                return (
                  <button
                    key={pillar.number}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`relative flex items-center justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                      isSelected
                        ? 'border-black bg-black text-[#ececec] shadow-xl'
                        : 'border-black/10 bg-[#ececec] text-black hover:border-black/30'
                    }`}
                  >
                    <div className="relative z-10">
                      <span className="font-dotmatrix text-sm opacity-60">
                        {pillar.number} — {pillar.tagline}
                      </span>
                      <div className="mt-1 text-lg font-semibold tracking-[-0.03em]">
                        {pillar.title}
                      </div>
                    </div>

                    {isSelected && (
                      <motion.span
                        layoutId="fitlab-pillar-dot"
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: pillar.accent }}
                        transition={{ duration: 0.32, ease: MOTION_EASE }}
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Right Animated Visual Stage */}
            <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl bg-black p-7 text-[#ececec] lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`img-${active.number}`}
                  src={active.image}
                  alt={active.title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 0.4, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: MOTION_EASE }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.number}
                  initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease: MOTION_EASE }}
                  className="relative z-10 flex h-full flex-col justify-between gap-6"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-black"
                      style={{ backgroundColor: active.accent }}
                    >
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold text-black"
                      style={{ backgroundColor: active.accent }}
                    >
                      {active.stat}
                    </span>
                  </div>

                  <div>
                    <div className="font-dotmatrix text-3xl uppercase sm:text-5xl">
                      {active.title}
                    </div>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#ececec]/85">
                      {active.body}
                    </p>
                  </div>

                  {/* Architectural Progress Bars */}
                  <div className="flex items-center gap-2 pt-2">
                    {PILLARS.map((p, i) => (
                      <div
                        key={p.number}
                        className="h-1 flex-1 overflow-hidden rounded-full bg-white/20"
                      >
                        <motion.div
                          initial={false}
                          animate={{ width: i <= activeIdx ? '100%' : '0%' }}
                          transition={{ duration: 0.4, ease: MOTION_EASE }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: active.accent }}
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FitlabThreePillars
