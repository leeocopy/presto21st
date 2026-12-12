import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

interface FaqItem {
  id: string
  category: 'General' | 'Intake' | 'Training'
  question: string
  answer: string
}

const ITEMS: FaqItem[] = [
  {
    id: 'studios',
    category: 'General',
    question: 'Which studio locations can I train at?',
    answer:
      'Kinetic operates three private studios: Downtown Loft, Harbor District, and Westside. All locations offer 1-on-1 personal training, duo sessions, and mobility coaching.',
  },
  {
    id: 'results',
    category: 'Training',
    question: 'How soon will I notice measurable results?',
    answer:
      'Most members feel higher daily energy, better posture, and noticeable strength gains within 3 to 4 weeks. Visible body-composition changes are structured in 12-week blocks.',
  },
  {
    id: 'beginners',
    category: 'Training',
    question: 'Is personal training suitable for complete beginners?',
    answer:
      'Absolutely. Every program starts with a movement screen and scales to your current strength, mobility, and recovery capacity.',
  },
  {
    id: 'intake',
    category: 'Intake',
    question: 'How long does the complimentary intake take?',
    answer:
      'Your intake takes 45 minutes. We review your goals, health history, and lifestyle, walk through the studio, and outline your tailored roadmap.',
  },
  {
    id: 'commitment',
    category: 'Intake',
    question: 'Am I locked into a contract after the intake?',
    answer:
      'Never. The intake and trial session are completely obligation-free so you can decide comfortably if Kinetic is the right fit.',
  },
]

const CATEGORIES = ['All', 'General', 'Intake', 'Training'] as const

export function KineticFaq() {
  const [selectedCat, setSelectedCat] =
    useState<(typeof CATEGORIES)[number]>('All')
  const [openId, setOpenId] = useState<string | null>(ITEMS[0].id)

  const filtered =
    selectedCat === 'All'
      ? ITEMS
      : ITEMS.filter((item) => item.category === selectedCat)

  return (
    <section className="w-full bg-[#dbdbdb] px-6 py-16 text-black sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-black/60">
              FAQ
            </span>
            <h2 className="font-dotmatrix mt-2 text-3xl uppercase text-black sm:text-5xl">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[-0.03em] transition-all duration-300 ${
                  selectedCat === cat
                    ? 'bg-black text-[#ececec]'
                    : 'bg-[#ececec] text-black hover:bg-black/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-black/15 border-y border-black/15">
          {filtered.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group flex w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <span
                    className={`text-base font-medium tracking-[-0.03em] transition-colors sm:text-lg ${
                      isOpen
                        ? 'text-[#b84e31]'
                        : 'text-black group-hover:text-[#b84e31]'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? 'rotate-45 bg-[#b84e31] text-[#ececec]'
                        : 'bg-[#ececec] text-black group-hover:bg-black group-hover:text-[#ececec]'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: MOTION_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-5 text-sm leading-relaxed text-black/75">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default KineticFaq

