import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Play, Star, X } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]
const HEADLINE_LINES = ['WHERE', 'PROGRESS', 'FEELS', 'PERSONAL']

export function FitlabHeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [rating, setRating] = useState(0)
  const [videoOpen, setVideoOpen] = useState(false)

  // Scroll-driven parallax on background media & headline
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  // Animated 0.0 -> 9.8/10 rating counter
  useEffect(() => {
    let frame: number
    const start = performance.now()
    const duration = 1250
    const target = 9.8

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setRating(Number((eased * target).toFixed(1)))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="section_hero"
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-black px-6 py-8 text-[#ececec] sm:px-10 sm:py-10"
    >
      {/* Full-Bleed Warm Atmospheric Studio Photography with Scroll Parallax */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=2000&q=80"
          alt="Personal training studio atmosphere"
          className="h-full w-full object-cover object-center brightness-[0.68] contrast-[1.06] saturate-[0.88]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/75" />
      </motion.div>

      {/* Top Spacer (wordmark sits in nav or top-left when standalone) */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-dotmatrix text-2xl tracking-wider text-[#ececec]">
          fitlab:
        </span>
      </div>

      {/* Center Dot-Matrix Display Headline + Bronze Star Counter */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 my-auto flex flex-col items-center py-12 text-center"
      >
        {/* Animated Rating */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, ease: MOTION_EASE }}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#ececec]"
        >
          <Star className="h-3.5 w-3.5 fill-[#b89431] text-[#b89431]" />
          <span className="font-dotmatrix text-xl">{rating.toFixed(1)}</span>
          <span className="text-xs text-[#ececec]/75">/10</span>
        </motion.div>

        {/* Blurred Word-by-Word Reveal (exact Fitlab --text-start-y: 105%, --text-start-blur: 4px) */}
        <h1 className="font-dotmatrix flex flex-col items-center text-[clamp(3rem,8.4vw,6.8rem)] uppercase leading-[0.84] text-[#ececec]">
          {HEADLINE_LINES.map((word, index) => (
            <span key={word} className="overflow-hidden py-0.5">
              <motion.span
                initial={{ y: '105%', opacity: 0, filter: 'blur(4px)' }}
                animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.44,
                  delay: 0.08 + index * 0.064,
                  ease: MOTION_EASE,
                }}
                className="block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Fitlab Signature Expanding Circle CTA */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.38, ease: MOTION_EASE }}
          className="group mt-9 inline-flex items-center gap-3.5 text-sm font-medium tracking-[-0.03em] text-[#ececec]"
        >
          <span>Plan je intake</span>
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#ececec] text-black transition-all duration-300 group-hover:scale-105 group-hover:bg-[#b84e31] group-hover:text-[#ececec]">
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-8" />
            <ArrowRight className="absolute h-4 w-4 -translate-x-8 transition-transform duration-300 group-hover:translate-x-0" />
          </span>
        </motion.button>
      </motion.div>

      {/* Bottom-Left Mini Showreel Card (exact Fitlab hairline border #ececec40) */}
      <div className="relative z-10 flex items-end justify-between gap-4">
        <motion.button
          type="button"
          onClick={() => setVideoOpen(true)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.28, ease: MOTION_EASE }}
          className="group flex flex-col overflow-hidden rounded-sm border border-[#ececec]/30 bg-black/35 p-2 text-left backdrop-blur-md"
        >
          <div className="relative h-24 w-48 overflow-hidden bg-zinc-900">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=640&q=75"
              alt="Dit is Fitlab video preview"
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
            <span>Dit is Fitlab, bekijk de video</span>
            <ArrowRight className="h-3 w-3 opacity-70 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
          </div>
        </motion.button>

        <span className="hidden text-xs font-medium tracking-[-0.02em] text-[#ececec]/60 sm:inline">
          Scroll om te ontdekken ↓
        </span>
      </div>

      {/* Lightbox Video Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6 backdrop-blur-md"
          >
            <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 p-6 text-center">
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-[#b84e31]"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="font-dotmatrix text-2xl text-[#ececec]">
                FITLAB SHOWREEL (1:26)
              </span>
              <div className="relative mt-5 flex h-72 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
                  alt="Fitlab studio showreel"
                  className="h-full w-full object-cover opacity-55"
                />
                <div className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-[#b84e31] text-white shadow-2xl">
                  <Play className="h-6 w-6 fill-current pl-0.5" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default FitlabHeroSection
