import { motion, useScroll, useSpring } from 'framer-motion'
import FitlabFloatingNav from './fitlab-floating-nav'
import FitlabHeroSection from './fitlab-hero-section'
import FitlabIntroLocations from './fitlab-intro-locations'
import FitlabTrainingShowcase from './fitlab-training-showcase'
import FitlabThreePillars from './fitlab-three-pillars'
import FitlabShowreelPlayer from './fitlab-showreel-player'
import FitlabTestimonialSlider from './fitlab-testimonial-slider'
import FitlabAppShowcase from './fitlab-app-showcase'
import FitlabFaqAccordion from './fitlab-faq-accordion'
import FitlabMonumentalFooter from './fitlab-monumental-footer'

/**
 * Full-page assembled Fitlab.nl theme template.
 * Combines every extracted section in exact site order with scroll-driven animations,
 * sticky floating navigation, scroll-pinned Three Pillars, and scroll-expanding Showreel.
 */
export function FitlabFullTheme() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <div className="relative min-h-screen w-full bg-[#dbdbdb] text-black selection:bg-black selection:text-[#dbdbdb]">
      {/* Top Terracotta Scroll Progress Line */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-[#b84e31]"
      />

      {/* Sticky Floating Pill Navbar + Fullscreen Drawer */}
      <div className="relative bg-black">
        <div className="absolute left-0 right-0 top-0 z-40">
          <FitlabFloatingNav overlay />
        </div>

        {/* 1. Full-Bleed Parallax Hero */}
        <FitlabHeroSection />
      </div>

      {/* 2. Editorial Intro & Studio Locations */}
      <div className="mx-auto max-w-7xl px-2 py-8 sm:px-6 sm:py-12">
        <FitlabIntroLocations />
      </div>

      {/* 3. 6-Program Full-Photo Training Showcase */}
      <FitlabTrainingShowcase />

      {/* 4. Scroll-Pinned Three Pillars + Rotating Sunburst */}
      <FitlabThreePillars scrollPinned />

      {/* 5. Scroll-Expanding Video Showreel */}
      <FitlabShowreelPlayer />

      {/* 6. Draggable Member Testimonials */}
      <div className="mx-auto max-w-7xl px-2 py-6 sm:px-6 sm:py-10">
        <FitlabTestimonialSlider />
      </div>

      {/* 7. Fitlab App Interactive Feature Tabs */}
      <div className="mx-auto max-w-7xl px-2 py-6 sm:px-6 sm:py-10">
        <FitlabAppShowcase />
      </div>

      {/* 8. Quick-Nav FAQ Accordion */}
      <div className="mx-auto max-w-7xl px-2 py-6 sm:px-6 sm:py-12">
        <FitlabFaqAccordion />
      </div>

      {/* 9. Monumental Dot-Matrix Footer */}
      <div id="footer" className="bg-black p-2 sm:p-4">
        <FitlabMonumentalFooter />
      </div>
    </div>
  )
}

export default FitlabFullTheme

