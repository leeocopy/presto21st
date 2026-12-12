import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { getScrollScroller, gsap } from '@/lib/gsap-scroll'

const STUDIOS = [
  {
    id: 'downtown',
    name: 'Kinetic: Downtown',
    district: 'Central Loft',
    focus: 'Personal & Duo Training • Strength Lab',
  },
  {
    id: 'harbor',
    name: 'Kinetic: Harbor',
    district: 'Waterfront Studio',
    focus: 'Personal Training • Women’s Strength • Longevity',
  },
  {
    id: 'westside',
    name: 'Kinetic: Westside',
    district: 'West Quarter',
    focus: 'Personal Training • Recovery & Mobility',
  },
]

const STATEMENT = [
  'Progress',
  'begins',
  'with',
  'attention.',
  'Get',
  'to',
  'know',
  'Kinetic.',
]

export function KineticIntro() {
  const rootRef = useRef<HTMLElement | null>(null)
  const [selected, setSelected] = useState(STUDIOS[1])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const scroller = getScrollScroller(root)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kinetic-intro-word',
        { yPercent: 105, opacity: 0, filter: 'blur(4px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.55,
          stagger: 0.04,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: root,
            scroller,
            start: 'top 80%',
            once: true,
          },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="w-full bg-[#dbdbdb] px-6 py-16 text-black sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Studio Location Pills Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-6">
          <div className="flex flex-wrap items-center gap-2">
            {STUDIOS.map((loc) => {
              const active = loc.id === selected.id
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelected(loc)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium tracking-[-0.03em] transition-all duration-300 ${
                    active
                      ? 'bg-black text-[#ececec]'
                      : 'bg-[#ececec] text-black hover:bg-black/10'
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {loc.name}
                </button>
              )
            })}
          </div>
          <span className="text-xs font-medium text-black/60">
            {selected.focus}
          </span>
        </div>

        {/* Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black/70">
              <span className="h-2 w-2 rounded-full bg-[#b84e31]" />
              About Kinetic
            </span>
            <p className="mt-3 text-xs leading-relaxed text-black/65">
              No crowded gym floors, no generic group classes. Just 100% focused
              coaching tailored to your physical and mental longevity in{' '}
              {selected.district}.
            </p>
          </div>

          <div className="lg:col-span-9">
            <h2 className="flex flex-wrap gap-x-3 gap-y-1 text-3xl font-medium leading-[1.06] tracking-[-0.04em] text-black sm:text-6xl">
              {STATEMENT.map((word, idx) => (
                <span key={word + idx} className="overflow-hidden">
                  <span className="kinetic-intro-word inline-block will-change-transform">
                    {word}
                  </span>
                </span>
              ))}
            </h2>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                className="group inline-flex items-center gap-3 text-sm font-medium tracking-[-0.03em] text-black transition hover:text-[#b84e31]"
              >
                <span>Meet the studio</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-[#ececec] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#b84e31]">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>

              <span className="text-xs font-medium text-black/50">
                Active studio:{' '}
                <strong className="text-black">{selected.name}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default KineticIntro

