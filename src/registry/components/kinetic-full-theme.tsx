import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { getScrollScroller, gsap, ScrollTrigger } from '@/lib/gsap-scroll'
import KineticNav from './kinetic-nav'
import KineticHero from './kinetic-hero'
import KineticIntro from './kinetic-intro'
import KineticPrograms from './kinetic-programs'
import KineticPillars from './kinetic-pillars'
import KineticReel from './kinetic-reel'
import KineticTestimonials from './kinetic-testimonials'
import KineticApp from './kinetic-app'
import KineticFaq from './kinetic-faq'
import KineticFooter from './kinetic-footer'

/**
 * KINETIC: Complete Website Theme
 * Powered by GSAP 3 + ScrollTrigger + Lenis Smooth Scroll.
 * Includes floating pill nav, parallax dot-matrix hero, studio intro,
 * 6-program full-photo cards, scroll-pinned Three Pillars with rotating sunburst,
 * scroll-expanding showreel, draggable testimonials, app showcase, FAQ, and monumental footer.
 */
export function KineticFullTheme() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const scroller = getScrollScroller(root)

    // Wire Lenis smooth scroll on the active scroll container
    const lenis =
      scroller === window
        ? new Lenis({ lerp: 0.09, smoothWheel: true })
        : new Lenis({
            wrapper: scroller as HTMLElement,
            content: root,
            lerp: 0.09,
            smoothWheel: true,
          })

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            scroller,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        })
      }
    }, root)

    // Refresh ScrollTrigger measurements once images settle
    const timer = setTimeout(() => ScrollTrigger.refresh(), 300)

    return () => {
      clearTimeout(timer)
      ctx.revert()
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen w-full bg-[#dbdbdb] text-black selection:bg-black selection:text-[#dbdbdb]"
    >
      {/* Top Terracotta GSAP Scroll Progress Bar */}
      <div
        ref={progressRef}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-[#b84e31]"
      />

      {/* Hero + Floating Pill Navigation */}
      <div className="relative bg-black">
        <div className="absolute left-0 right-0 top-0 z-40">
          <KineticNav overlay />
        </div>
        <KineticHero />
      </div>

      {/* Editorial Studio Intro */}
      <KineticIntro />

      {/* 6-Program Full-Photo Cards */}
      <KineticPrograms />

      {/* Scroll-Pinned Three Pillars + Rotating Sunburst */}
      <KineticPillars scrollPinned />

      {/* Scroll-Expanding Showreel */}
      <KineticReel />

      {/* Draggable Member Testimonials */}
      <KineticTestimonials />

      {/* App Interactive Showcase */}
      <KineticApp />

      {/* Quick-Nav FAQ Accordion */}
      <KineticFaq />

      {/* Monumental Dot-Matrix Footer */}
      <KineticFooter />
    </div>
  )
}

export default KineticFullTheme

