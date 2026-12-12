import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Dumbbell, Flame, TrendingUp } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

const FEATURES = [
  {
    id: 'progress',
    title: 'Your progress? Check',
    subtitle: 'Measurable progression',
    description:
      'Log every session, track strength milestones, and watch your recovery metrics trend upward week after week.',
    icon: TrendingUp,
    accent: '#b84e31',
    metrics: [
      { label: 'Bench Press PR', value: '+12.5 kg', pct: 84 },
      { label: 'Weekly sessions', value: '4 / 4', pct: 100 },
      { label: 'Recovery score', value: '92%', pct: 92 },
    ],
  },
  {
    id: 'nutrition',
    title: 'Track your fuel',
    subtitle: 'Smart macro coaching',
    description:
      'Keep daily protein, carbs, and hydration aligned with your training days without obsessive calorie counting.',
    icon: Flame,
    accent: '#b89431',
    metrics: [
      { label: 'Protein', value: '150g / 160g', pct: 94 },
      { label: 'Carbs', value: '215g / 240g', pct: 89 },
      { label: 'Hydration', value: '2.6L / 3.0L', pct: 86 },
    ],
  },
  {
    id: 'plans',
    title: 'Training plans',
    subtitle: 'Built by your coach',
    description:
      'Every training block, exercise demo, and tempo cue lives inside the app—for both studio sessions and travel days.',
    icon: Dumbbell,
    accent: '#6c98a3',
    metrics: [
      { label: 'Lower Body Strength', value: 'Done', pct: 100 },
      { label: 'Mobility & Core', value: 'Done', pct: 100 },
      { label: 'Upper Body Push', value: 'Up next', pct: 45 },
    ],
  },
]

export function KineticApp() {
  const [activeId, setActiveId] = useState(FEATURES[0].id)
  const active = FEATURES.find((f) => f.id === activeId) ?? FEATURES[0]
  const ActiveIcon = active.icon

  return (
    <section className="w-full bg-[#dbdbdb] px-6 py-16 text-black sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 border-b border-black/15 pb-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#b84e31]">
            Kinetic: App
          </span>
          <h2 className="font-dotmatrix mt-2 text-3xl uppercase text-black sm:text-5xl">
            INSIDE OUR OWN KINETIC: APP
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-6">
            {FEATURES.map((feat) => {
              const isSelected = feat.id === active.id
              const Icon = feat.icon
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => setActiveId(feat.id)}
                  className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-black bg-black text-[#ececec] shadow-xl'
                      : 'border-black/10 bg-[#ececec] text-black hover:border-black/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-medium opacity-70">
                      <Icon className="h-4 w-4" style={{ color: feat.accent }} />
                      {feat.subtitle}
                    </span>
                    {isSelected && (
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: feat.accent }}
                      />
                    )}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em]">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed opacity-75">
                    {feat.description}
                  </p>
                </button>
              )
            })}
          </div>

          <div className="flex justify-center lg:col-span-6">
            <div className="relative w-full max-w-[315px] rounded-[2.25rem] border-[6px] border-zinc-900 bg-black p-5 text-[#ececec] shadow-2xl">
              <div className="mx-auto mb-5 h-4 w-24 rounded-full bg-zinc-800" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32, ease: MOTION_EASE }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-dotmatrix text-sm uppercase opacity-60">
                        kinetic: app
                      </div>
                      <div className="text-base font-semibold tracking-[-0.03em]">
                        {active.title}
                      </div>
                    </div>
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-black"
                      style={{ backgroundColor: active.accent }}
                    >
                      <ActiveIcon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-white/10 bg-zinc-950 p-4">
                    {active.metrics.map((m, i) => (
                      <div key={m.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-zinc-400">{m.label}</span>
                          <span className="font-semibold text-[#ececec]">
                            {m.value}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${m.pct}%` }}
                            transition={{
                              duration: 0.55,
                              delay: i * 0.08,
                              ease: MOTION_EASE,
                            }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: active.accent }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[11px] text-zinc-300">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: active.accent }}
                    />
                    <span>Synced live with your coach</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default KineticApp

