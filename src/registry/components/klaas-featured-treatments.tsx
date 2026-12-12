import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'

const TREATMENTS = [
  {
    name: 'Dental hygiene',
    category: 'General Dentistry',
    duration: '45 min',
    price: 'From €95',
    summary:
      'Deep ultrasonic cleaning, stain polishing, and personalized gum health guidance.',
    highlights: ['Guided Biofilm Therapy', 'Enamel remineralization', 'Pain-free'],
  },
  {
    name: 'Dental fillings',
    category: 'Restorative',
    duration: '40 min',
    price: 'From €140',
    summary:
      'Invisible tooth-colored composite restorations sculpted to match natural enamel.',
    highlights: ['BPA-free nano-composite', 'Color-matched layering', 'Single visit'],
  },
  {
    name: 'Porcelain veneers',
    category: 'Cosmetic Dentistry',
    duration: '2 visits',
    price: 'From €790',
    summary:
      'Ultra-thin ceramic veneers handcrafted for luminous, natural-looking proportions.',
    highlights: ['Digital smile preview', 'Minimal prep', '10+ year longevity'],
  },
  {
    name: 'Clear aligners',
    category: 'Teeth Straightening',
    duration: '6–12 mo',
    price: 'From €2,400',
    summary:
      'Removable transparent aligners engineered from 3D intraoral scans.',
    highlights: ['3D outcome simulation', 'Virtually invisible', 'Flexible check-ins'],
  },
]

export function KlaasFeaturedTreatments() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="w-full bg-[#03192c] px-6 py-16 text-white sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#e4d9d1]">
              Signature Care
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Featured treatments
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/65">
            Transparent pricing, calm clinical rooms, and senior specialists for
            every procedure.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {TREATMENTS.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <motion.div
                key={item.name}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                layout
                className={`group cursor-pointer rounded-3xl border p-6 transition-all duration-300 sm:p-8 ${
                  isActive
                    ? 'border-[#e4d9d1]/50 bg-[#0b1116] shadow-2xl'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium text-[#e4d9d1]">
                      {item.category} • {item.duration}
                    </span>
                    <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em]">
                      {item.name}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#e4d9d1] px-3.5 py-1 text-xs font-semibold text-[#12042c]">
                    {item.price}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {item.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-3">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 text-xs text-white/75"
                      >
                        <Check className="h-3.5 w-3.5 text-[#e4d9d1]" />
                        {h}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#e4d9d1] transition-transform group-hover:translate-x-1">
                    Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default KlaasFeaturedTreatments

