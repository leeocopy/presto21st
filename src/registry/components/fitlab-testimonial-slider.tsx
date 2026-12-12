import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

const TESTIMONIALS = [
  {
    quote:
      'Persoonlijke begeleiding, uitdagende trainingen en een fijne sfeer. Daarom train ik al jaren met plezier bij Fitlab.',
    author: 'Susan B.',
    score: '5/5',
    program: 'Personal Training',
  },
  {
    quote:
      'Een heerlijke no-nonsense club met goede begeleiding en een fijne sfeer. Je voelt je er meteen welkom.',
    author: 'Bob T.',
    score: '5/5',
    program: 'Personal Training',
  },
  {
    quote:
      'Al jaren mijn go-to personal trainings studio. Persoonlijke aandacht, kennis en fijne sfeer zorgen ervoor dat ik hier graag kom.',
    author: 'Martijn V.',
    score: '5/5',
    program: 'Duo Training',
  },
  {
    quote:
      'Blij dat ze mij al jaren helpen om mijn lichaam sterk te houden voor mijn hardloopwedstrijden.',
    author: 'Linda K.',
    score: '5/5',
    program: 'Strength & Running',
  },
  {
    quote:
      'De persoonlijke begeleiding en focus op kracht, gezondheid en conditie maken echt het verschil.',
    author: 'Jeroen D.',
    score: '5/5',
    program: 'Fitlab: Business',
  },
]

export function FitlabTestimonialSlider() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + TESTIMONIALS.length) % TESTIMONIALS.length
    setDirection(nextIdx > index ? 1 : -1)
    setIndex(wrapped)
  }

  const current = TESTIMONIALS[index]

  return (
    <section className="w-full rounded-2xl bg-[#dbdbdb] p-6 text-black sm:p-10">
      {/* Header + Counter */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-black/60">
            Reviews
          </span>
          <h2 className="font-dotmatrix mt-2 text-3xl uppercase text-black sm:text-5xl">
            HOE ANDEREN FITLAB ERVAREN
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-dotmatrix text-xl">
            {index + 1} / {TESTIMONIALS.length}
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

      {/* Draggable Card Stage */}
      <div className="relative min-h-[250px] overflow-hidden rounded-2xl bg-[#ececec] p-7 sm:p-10">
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
            {/* Rating Badge */}
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1 rounded-full bg-black px-3 py-1 text-xs font-medium text-[#ececec]">
                <Star className="h-3.5 w-3.5 fill-[#b89431] text-[#b89431]" />
                <span>{current.score}</span>
              </div>
              <span className="text-xs font-medium text-black/50">
                Swipe or drag ← →
              </span>
            </div>

            {/* Quote */}
            <blockquote className="text-xl font-medium leading-snug tracking-[-0.03em] text-black sm:text-3xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-between border-t border-black/10 pt-4">
              <div>
                <div className="text-sm font-semibold text-black">
                  {current.author}
                </div>
                <div className="text-xs text-black/55">{current.program}</div>
              </div>

              <div className="flex gap-1.5">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to review ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index ? 'w-6 bg-[#b84e31]' : 'w-2 bg-black/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default FitlabTestimonialSlider

