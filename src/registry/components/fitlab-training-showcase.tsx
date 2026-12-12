import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

interface TrainingProgram {
  id: string
  subtitle: string
  title: string
  locations: string[]
  image: string
  summary: string
}

const PROGRAMS: TrainingProgram[] = [
  {
    id: 'personal',
    subtitle: 'Persoonlijk in elke stap',
    title: 'Personal training',
    locations: ['Getfertplein', 'Melkhal', 'Twentepoort'],
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
    summary: '1-op-1 begeleiding volledig afgestemd op jouw lichaam, ritme en doelen.',
  },
  {
    id: 'duo',
    subtitle: 'Samen sterker.',
    title: 'Duo training',
    locations: ['Getfertplein', 'Melkhal', 'Twentepoort'],
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
    summary: 'Train samen met je partner, vriend of collega met persoonlijke coaching.',
  },
  {
    id: 'for-her',
    subtitle: 'Voor haar',
    title: 'Fitlab: for her',
    locations: ['Getfertplein', 'Melkhal'],
    image:
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=80',
    summary: 'Kracht, energie en zelfvertrouwen in een veilige, persoonlijke setting.',
  },
  {
    id: 'active-ager',
    subtitle: 'Voor senioren',
    title: 'Active ager',
    locations: ['Getfertplein', 'Melkhal'],
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
    summary: 'Blijf mobiel, sterk en vitaal op elke leeftijd met slimme krachttraining.',
  },
  {
    id: 'business',
    subtitle: 'Voor bedrijven',
    title: 'Fitlab: business',
    locations: ['Melkhal', 'Twentepoort'],
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
    summary: 'Vitale teams en duurzame inzetbaarheid voor ondernemers en organisaties.',
  },
  {
    id: 'at-home',
    subtitle: 'Overal trainen',
    title: 'Fitlab: at Home',
    locations: ['Online & App'],
    image:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
    summary: 'Jouw persoonlijke schema, voedingstracking en coaching altijd binnen handbereik.',
  },
]

const FILTER_LOCATIONS = ['Alle', 'Getfertplein', 'Melkhal', 'Twentepoort']

export function FitlabTrainingShowcase() {
  const [filter, setFilter] = useState('Alle')
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const visiblePrograms =
    filter === 'Alle'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.locations.includes(filter))

  return (
    <section className="w-full bg-[#dbdbdb] px-6 py-16 text-black sm:px-10 sm:py-24">
      {/* Header + Filter Pills */}
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#b84e31]">
              Trainingen
            </span>
            <h2 className="font-dotmatrix mt-2 text-4xl uppercase text-black sm:text-6xl">
              KIES JOUW TRAJECT
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTER_LOCATIONS.map((loc) => (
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

        {/* Editorial Full-Photo Program Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visiblePrograms.map((program, idx) => {
            const isHovered = hoveredId === program.id
            return (
              <motion.article
                key={program.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.08,
                  ease: MOTION_EASE,
                }}
                onMouseEnter={() => setHoveredId(program.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative flex min-h-[380px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-black p-6 text-[#ececec]"
              >
                {/* Full-Bleed Editorial Background Photography */}
                <img
                  src={program.image}
                  alt={program.title}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.72]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30" />

                {/* Top Row */}
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-medium tracking-[-0.02em] backdrop-blur-md">
                    {program.subtitle}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ececec] text-black transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#b84e31] group-hover:text-[#ececec]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Bottom Content + Sliding Location Tags (--training-tags-ease) */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#ececec]/80">
                    {program.summary}
                  </p>

                  <motion.div
                    animate={{
                      y: isHovered ? 0 : 10,
                      opacity: isHovered ? 1 : 0.72,
                    }}
                    transition={{ duration: 0.32, ease: MOTION_EASE }}
                    className="mt-4 flex flex-wrap gap-1.5 border-t border-white/20 pt-3"
                  >
                    {program.locations.map((loc) => (
                      <span
                        key={loc}
                        className="rounded-full bg-[#ececec]/15 px-2.5 py-0.5 text-[10px] font-medium text-[#ececec] backdrop-blur-sm"
                      >
                        {loc}
                      </span>
                    ))}
                  </motion.div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FitlabTrainingShowcase
