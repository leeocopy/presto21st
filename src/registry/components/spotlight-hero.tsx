import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Terminal } from 'lucide-react'

export function SpotlightHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 px-6 py-20 text-white sm:px-12 sm:py-28">
      {/* Radial Top Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[120px]"
      />
      {/* Subtle Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_55%,transparent_100%)]"
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* Announcement Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          <span>Design Engineering System v2.0</span>
          <span className="text-indigo-400/50">•</span>
          <span className="text-indigo-200">Local First</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-6xl"
        >
          Ship interfaces that feel effortlessly crafted.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          A high-contrast, motion-ready hero section built with React, Tailwind CSS,
          and Framer Motion. Drop it into any landing page in seconds.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 shadow-[0_0_24px_rgba(255,255,255,0.2)] transition hover:bg-zinc-200"
          >
            Start Building
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur-sm transition hover:border-white/25 hover:bg-white/10"
          >
            <Terminal className="h-4 w-4 text-zinc-400" />
            npx create-app
          </button>
        </motion.div>

        {/* Subtle Metrics Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-12 grid w-full max-w-lg grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.02] py-3 backdrop-blur-sm"
        >
          <div className="px-3">
            <div className="text-lg font-semibold text-white">60fps</div>
            <div className="text-[11px] text-zinc-500">GPU Motion</div>
          </div>
          <div className="px-3">
            <div className="text-lg font-semibold text-white">100%</div>
            <div className="text-[11px] text-zinc-500">TypeScript</div>
          </div>
          <div className="px-3">
            <div className="text-lg font-semibold text-white">0kb</div>
            <div className="text-[11px] text-zinc-500">Runtime Bloat</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SpotlightHero

