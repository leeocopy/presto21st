import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

const REVIEWS = [
  {
    quote:
      'Personal coaching, challenging sessions, and a calm atmosphere. That is why I have trained at Kinetic for years.',
    author: 'Sarah B.',
    score: '5/5',
    program: 'Personal Training',
  },
  {
    quote:
      'A refreshing no-nonsense studio with sharp coaches and genuine attention. You feel welcome from day one.',
    author: 'Daniel T.',
    score: '5/5',
    program: 'Personal Training',
  },
  {
    quote:
      'My go-to training studio for years. Individual programming, real expertise, and measurable results every quarter.',
    author: 'Marcus V.',
    score: '5/5',
    program: 'Duo Training',
  },
  {
    quote:
      'Grateful for how they keep my joints strong and resilient through every marathon training block.',
    author: 'Claire K.',
    score: '5/5',
    program: 'Strength & Running',
  },
  {
    quote:
      'The focus on strength, recovery, and sustainable habits made a night-and-day difference in my daily energy.',
    author: 'Jonas D.',
    score: '5/5',
    program: 'Kinetic: Business',
  },
]

export function KineticTestimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = (next: number) => {
    const wrapped = (next + REVIEWS.length) % REVIEWS.length
    setDirection(next > index ? 1 : -1)
    setIndex(wrapped)
  }

  const current = REVIEWS[index]

  return (
    <section className="w-full bg-[#dbdbdb] px-6 py-16 text-black sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-black/60">
              Member Stories
            </span>
            <h2 className="font-dotmatrix mt-2 text-3xl uppercase text-black sm:text-5xl">
              HOW MEMBERS EXPERIENCE KINETIC
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-dotmatrix text-xl">
              {index + 1} / {REVIEWS.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous review"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ececec] text-black transition hover:bg-black hover:text-[#ececec]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next review"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-[#ececec] transition hover:bg-[#b84e31]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Architectural Progress Lines (testimonial-lines__list) */}
        <div className="mb-6 grid grid-cols-5 gap-2">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Review ${i + 1}`}
              className="h-1 w-full overflow-hidden rounded-full bg-black/15"
            >
              <div
                className={`h-full transition-all duration-300 ${
                  i === index ? 'w-full bg-[#b84e31]' : 'w-0 bg-black'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="relative min-h-[260px] overflow-hidden rounded-2xl bg-[#ececec] p-7 sm:p-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) goTo(index + 1)
                else if (info.offset.x > 60) goTo(index - 1)
              }}
              initial={{ opacity: 0, x: direction * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -50 }}
              transition={{ duration: 0.36, ease: MOTION_EASE }}
              className="flex cursor-grab flex-col justify-between gap-8 active:cursor-grabbing"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1 rounded-full bg-black px-3 py-1 text-xs font-medium text-[#ececec]">
                  <Star className="h-3.5 w-3.5 fill-[#b89431] text-[#b89431]" />
                  <span>{current.score}</span>
                </div>
                <span className="text-xs font-medium text-black/50">
                  Drag or swipe ← →
                </span>
              </div>

              <blockquote className="text-xl font-medium leading-snug tracking-[-0.03em] text-black sm:text-3xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="flex items-center justify-between border-t border-black/10 pt-4">
                <div>
                  <div className="text-sm font-semibold text-black">
                    {current.author}
                  </div>
                  <div className="text-xs text-black/55">{current.program}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default KineticTestimonials

