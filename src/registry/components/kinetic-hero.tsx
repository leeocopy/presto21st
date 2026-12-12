import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Play, Star, X } from 'lucide-react'
import { getScrollScroller, gsap } from '@/lib/gsap-scroll'

const HEADLINE_LINES = ['WHERE', 'PROGRESS', 'FEELS', 'PERSONAL']

export function KineticHero() {
  const rootRef = useRef<HTMLElement | null>(null)
  const bgRef = useRef<HTMLDivElement | null>(null)
  const centerRef = useRef<HTMLDivElement | null>(null)
  const ratingRef = useRef<HTMLSpanElement | null>(null)
  const [videoOpen, setVideoOpen] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const scroller = getScrollScroller(root)

    const ctx = gsap.context(() => {
      // 1. Exact blurred word-by-word reveal (y: 105%, blur: 4px, stagger: 0.064s)
      gsap.fromTo(
        '.kinetic-hero-word',
        { yPercent: 105, opacity: 0, filter: 'blur(4px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.65,
          stagger: 0.065,
          ease: 'power4.out',
          delay: 0.1,
        },
      )

      // 2. Live 0.0 -> 9.8 rating counter tween
      const counter = { val: 0 }
      gsap.to(counter, {
        val: 9.8,
        duration: 1.35,
        ease: 'power3.out',
        onUpdate: () => {
          if (ratingRef.current) {
            ratingRef.current.textContent = counter.val.toFixed(1)
          }
        },
      })

      // 3. GSAP ScrollTrigger parallax on background photo & headline
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 18,
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            scroller,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (centerRef.current) {
        gsap.to(centerRef.current, {
          yPercent: 16,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            scroller,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-black px-6 py-8 text-[#ececec] sm:px-10 sm:py-10"
    >
      {/* Full-Bleed Atmospheric Photography with GSAP ScrollTrigger Parallax */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 scale-[1.02] will-change-transform"
      >
        <img
          src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=2000&q=80"
          alt="Kinetic Studio atmosphere"
          className="h-full w-full object-cover object-center brightness-[0.66] contrast-[1.06] saturate-[0.88]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/75" />
      </div>

      {/* Top Wordmark */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-dotmatrix text-2xl tracking-wider text-[#ececec]">
          kinetic:
        </span>
      </div>

      {/* Center Display Headline + Rating + CTA */}
      <div
        ref={centerRef}
        className="relative z-10 my-auto flex flex-col items-center py-12 text-center will-change-transform"
      >
        <div className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#ececec]">
          <Star className="h-3.5 w-3.5 fill-[#b89431] text-[#b89431]" />
          <span ref={ratingRef} className="font-dotmatrix text-xl">
            0.0
          </span>
          <span className="text-xs text-[#ececec]/75">/10</span>
        </div>

        <h1 className="font-dotmatrix flex flex-col items-center text-[clamp(3.2rem,8.6vw,7.4rem)] uppercase leading-[0.82] text-[#ececec]">
          {HEADLINE_LINES.map((word) => (
            <span key={word} className="overflow-hidden py-0.5">
              <span className="kinetic-hero-word block will-change-transform">
                {word}
              </span>
            </span>
          ))}
        </h1>

        <button
          type="button"
          className="group mt-9 inline-flex items-center gap-3.5 text-sm font-medium tracking-[-0.03em] text-[#ececec]"
        >
          <span>Book your intake</span>
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#ececec] text-black transition-all duration-300 group-hover:scale-105 group-hover:bg-[#b84e31] group-hover:text-[#ececec]">
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-8" />
            <ArrowRight className="absolute h-4 w-4 -translate-x-8 transition-transform duration-300 group-hover:translate-x-0" />
          </span>
        </button>
      </div>

      {/* Bottom-Left Hairline Video Preview Card */}
      <div className="relative z-10 flex items-end justify-between gap-4">
        <button
          type="button"
          onClick={() => setVideoOpen(true)}
          className="group flex flex-col overflow-hidden rounded-sm border border-[#ececec]/30 bg-black/35 p-2 text-left backdrop-blur-md transition-transform duration-300 hover:scale-[1.03]"
        >
          <div className="relative h-24 w-48 overflow-hidden bg-zinc-900">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=640&q=75"
              alt="Watch studio reel"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/25">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ececec]/90 text-black transition group-hover:scale-110 group-hover:bg-[#b84e31] group-hover:text-white">
                <Play className="h-3.5 w-3.5 fill-current pl-0.5" />
              </div>
            </div>
            <span className="absolute right-1.5 top-1.5 bg-black/65 px-1.5 py-0.5 font-mono text-[10px] text-[#ececec]">
              1:26
            </span>
          </div>
          <div className="flex items-center justify-between pt-2 text-[11px] font-medium tracking-[-0.02em] text-[#ececec]">
            <span>This is Kinetic, watch the film</span>
            <ArrowRight className="h-3 w-3 opacity-70 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
          </div>
        </button>

        <span className="hidden text-xs font-medium tracking-[-0.02em] text-[#ececec]/60 sm:inline">
          Scroll to explore ↓
        </span>
      </div>

      {/* Lightbox Modal */}
      {videoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-md">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 p-6 text-center">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-[#b84e31]"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="font-dotmatrix text-2xl text-[#ececec]">
              KINETIC STUDIO FILM (1:26)
            </span>
            <div className="relative mt-5 flex h-72 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
                alt="Kinetic Studio Film"
                className="h-full w-full object-cover opacity-55"
              />
              <div className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-[#b84e31] text-white shadow-2xl">
                <Play className="h-6 w-6 fill-current pl-0.5" />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default KineticHero

