import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { getScrollScroller, gsap } from '@/lib/gsap-scroll'

interface Program {
  id: string
  subtitle: string
  title: string
  locations: string[]
  image: string
  summary: string
}

const PROGRAMS: Program[] = [
  {
    id: 'personal',
    subtitle: 'Personal in every step',
    title: 'Personal training',
    locations: ['Downtown', 'Harbor', 'Westside'],
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
    summary: '1-on-1 coaching built around your biomechanics, schedule, and goals.',
  },
  {
    id: 'duo',
    subtitle: 'Stronger together',
    title: 'Duo training',
    locations: ['Downtown', 'Harbor', 'Westside'],
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
    summary: 'Train alongside a partner, friend, or colleague with dedicated coaching.',
  },
  {
    id: 'for-her',
    subtitle: 'Women’s strength',
    title: 'Kinetic: for her',
    locations: ['Downtown', 'Harbor'],
    image:
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=80',
    summary: 'Build lasting strength, energy, and confidence in a calm private studio.',
  },
  {
    id: 'longevity',
    subtitle: 'For active seniors',
    title: 'Active longevity',
    locations: ['Downtown', 'Harbor'],
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
    summary: 'Stay mobile, strong, and resilient at every age with intelligent strength work.',
  },
  {
    id: 'business',
    subtitle: 'For teams',
    title: 'Kinetic: business',
    locations: ['Harbor', 'Westside'],
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
    summary: 'Sustainable energy and performance programs for founders and teams.',
  },
  {
    id: 'at-home',
    subtitle: 'Train anywhere',
    title: 'Kinetic: at Home',
    locations: ['Online & App'],
    image:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
    summary: 'Custom programming, nutrition tracking, and coach check-ins in one app.',
  },
]

const FILTERS = ['All', 'Downtown', 'Harbor', 'Westside']

export function KineticPrograms() {
  const rootRef = useRef<HTMLElement | null>(null)
  const [filter, setFilter] = useState('All')

  const visible =
    filter === 'All'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.locations.includes(filter))

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const scroller = getScrollScroller(root)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kinetic-program-card',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: root,
            scroller,
            start: 'top 78%',
            once: true,
          },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [filter])

  return (
    <section
      ref={rootRef}
      className="w-full bg-[#dbdbdb] px-6 py-16 text-black sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#b84e31]">
              Programs
            </span>
            <h2 className="font-dotmatrix mt-2 text-4xl uppercase text-black sm:text-6xl">
              CHOOSE YOUR TRACK
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setFilter(loc)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-[-0.03em] transition-all duration-300 ${
                  filter === loc
                    ? 'bg-black text-[#ececec]'
                    : 'bg-[#ececec] text-black hover:bg-black/10'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((program) => (
            <article
              key={program.id}
              className="kinetic-program-card group relative flex min-h-[390px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-black p-6 text-[#ececec]"
            >
              <img
                src={program.image}
                alt={program.title}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[0.72] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30" />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
                  {program.subtitle}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ececec] text-black transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#b84e31] group-hover:text-[#ececec]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                  {program.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#ececec]/80">
                  {program.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/20 pt-3 transition-transform duration-300 group-hover:translate-y-0 translate-y-1">
                  {program.locations.map((loc) => (
                    <span
                      key={loc}
                      className="rounded-full bg-[#ececec]/15 px-2.5 py-0.5 text-[10px] font-medium text-[#ececec] backdrop-blur-sm"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default KineticPrograms

