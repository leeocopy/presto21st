import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, Flame, Target } from 'lucide-react'
import { getScrollScroller, gsap, ScrollTrigger } from '@/lib/gsap-scroll'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

const PILLARS = [
  {
    number: '01',
    title: 'Move with purpose',
    tagline: 'Train smart',
    accent: '#b84e31',
    icon: Target,
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80',
    body: 'At Kinetic we engineer progress with precision. Every session has a clear objective: stronger joints, resilient power, and measurable progression.',
    stat: '100% Tailored',
  },
  {
    number: '02',
    title: 'Energy you feel',
    tagline: 'Fuel better',
    accent: '#b89431',
    icon: Flame,
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80',
    body: 'No crash diets—just sustainable nutrition and recovery habits that elevate your daily focus, sleep quality, and output.',
    stat: 'Sustainable Balance',
  },
  {
    number: '03',
    title: 'Where change begins',
    tagline: 'Grow lasting habits',
    accent: '#6c98a3',
    icon: Activity,
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
    body: 'Results that stick. With private studio focus and personal coaching, training becomes the best hour of your day.',
    stat: '9.8/10 Rating',
  },
]

function SunburstMark({ className }: { className?: string }) {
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

export function KineticPillars({
  scrollPinned = false,
}: {
  scrollPinned?: boolean
}) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const sunburstRef = useRef<HTMLDivElement | null>(null)
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const scroller = getScrollScroller(track)

    const ctx = gsap.context(() => {
      if (sunburstRef.current) {
        gsap.to(sunburstRef.current, {
          rotate: 240,
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            scroller,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (scrollPinned) {
        ScrollTrigger.create({
          trigger: track,
          scroller,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            const p = self.progress
            const next = p < 0.33 ? 0 : p < 0.66 ? 1 : 2
            setActiveIdx(next)
          },
        })
      }
    }, track)

    return () => ctx.revert()
  }, [scrollPinned])

  const active = PILLARS[activeIdx]
  const ActiveIcon = active.icon

  return (
    <div
      id="kinetic-pillars"
      ref={trackRef}
      className={
        scrollPinned
          ? 'relative min-h-[250vh] w-full bg-[#dbdbdb]'
          : 'w-full bg-[#dbdbdb]'
      }
    >
      <section
        className={`${
          scrollPinned ? 'sticky top-0 flex min-h-screen items-center' : ''
        } w-full px-6 py-16 text-black sm:px-10 sm:py-20`}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-col gap-4 border-b border-black/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-black/60">
                The Kinetic Culture
              </span>
              <h2 className="font-dotmatrix mt-2 text-4xl uppercase text-black sm:text-6xl">
                THREE PILLARS
                <br />
                ONE MINDSET
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <p className="max-w-xs text-xs leading-relaxed tracking-[-0.02em] text-black/70">
                Precision training, sustainable fuel, and measurable progression
                designed around your life.
              </p>
              <div
                ref={sunburstRef}
                className="hidden h-14 w-14 shrink-0 text-black/80 will-change-transform sm:block"
              >
                <SunburstMark className="h-full w-full" />
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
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
                    <div>
                      <span className="font-dotmatrix text-sm opacity-60">
                        {pillar.number} — {pillar.tagline}
                      </span>
                      <div className="mt-1 text-lg font-semibold tracking-[-0.03em]">
                        {pillar.title}
                      </div>
                    </div>

                    {isSelected && (
                      <motion.span
                        layoutId="kinetic-pillar-dot"
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: pillar.accent }}
                        transition={{ duration: 0.32, ease: MOTION_EASE }}
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-2xl bg-black p-7 text-[#ececec] lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`img-${active.number}`}
                  src={active.image}
                  alt={active.title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 0.42, scale: 1 }}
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

export default KineticPillars

