import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

const LOCATIONS = [
  {
    id: 'twentepoort',
    name: 'Fitlab: Twentepoort',
    city: 'Almelo / Enschede',
    focus: 'Personal & Duo Training • Strength Studio',
  },
  {
    id: 'melkhal',
    name: 'Fitlab: Melkhal',
    city: 'Enschede Centrum',
    focus: 'Personal Training • Fitlab For Her • Active Agers',
  },
  {
    id: 'getfertplein',
    name: 'Fitlab: Getfertplein',
    city: 'Enschede Zuid',
    focus: 'Personal Training • Duo • Revalidatie & Kracht',
  },
]

const EDITORIAL_WORDS = [
  'Vooruitgang',
  'begint',
  'met',
  'aandacht.',
  'Leer',
  'Fitlab',
  'kennen.',
]

export function FitlabIntroLocations() {
  const [selectedLoc, setSelectedLoc] = useState(LOCATIONS[1])

  return (
    <section className="w-full rounded-2xl bg-[#dbdbdb] p-6 text-black sm:p-12">
      {/* Top Location Pills Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {LOCATIONS.map((loc) => {
            const active = loc.id === selectedLoc.id
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedLoc(loc)}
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
          {selectedLoc.focus}
        </span>
      </div>

      {/* Editorial Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black/70">
            <span className="h-2 w-2 rounded-full bg-[#b84e31]" />
            Over Fitlab
          </span>
          <p className="mt-3 text-xs leading-relaxed text-black/60">
            Geen drukke sportschool, geen groepslessen. Wel 100% focus op jouw
            fysieke en mentale vooruitgang in {selectedLoc.city}.
          </p>
        </div>

        <div className="lg:col-span-9">
          {/* Staggered Word-by-Word Blur Reveal */}
          <h2 className="flex flex-wrap gap-x-3 gap-y-1 text-3xl font-medium leading-[1.08] tracking-[-0.04em] text-black sm:text-5xl">
            {EDITORIAL_WORDS.map((word, idx) => (
              <span key={word + idx} className="overflow-hidden">
                <motion.span
                  initial={{ y: '105%', opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.44,
                    delay: idx * 0.045,
                    ease: MOTION_EASE,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              className="group inline-flex items-center gap-3 text-sm font-medium tracking-[-0.03em] text-black transition hover:text-[#b84e31]"
            >
              <span>Leer ons kennen</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-[#ececec] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#b84e31]">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>

            <span className="text-xs font-medium text-black/50">
              Actieve studio: <strong className="text-black">{selectedLoc.name}</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FitlabIntroLocations

