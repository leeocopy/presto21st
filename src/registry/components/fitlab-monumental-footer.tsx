import { motion } from 'framer-motion'
import { ArrowRight, ArrowUp, Smartphone } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

export function FitlabMonumentalFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="w-full overflow-hidden rounded-2xl bg-black text-[#ececec]">
      {/* Top Monumental Display Banner */}
      <div className="border-b border-white/10 px-6 py-12 sm:px-10 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, ease: MOTION_EASE }}
            className="font-dotmatrix text-4xl uppercase text-[#ececec] sm:text-6xl"
          >
            WHERE PROGRESS
            <br />
            FEELS PERSONAL
          </motion.h2>

          <button
            type="button"
            className="group inline-flex items-center gap-3 rounded-full bg-[#b84e31] py-2 pl-5 pr-2 text-sm font-medium text-[#ececec] transition hover:bg-[#ececec] hover:text-black"
          >
            <span>Plan je intake</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-[#ececec] transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Middle 4-Column Architectural Grid */}
      <div className="grid grid-cols-1 gap-8 px-6 py-10 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
        <div className="space-y-3">
          <div className="font-dotmatrix text-2xl">fitlab:</div>
          <p className="text-xs leading-relaxed text-zinc-400">
            Fitlab is een studio voor persoonlijke training. Geen groepslessen,
            geen drukte. Wel 100% aandacht voor jouw resultaat.
          </p>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="font-semibold uppercase tracking-wider text-zinc-500">
            Trainingen
          </div>
          <ul className="space-y-1.5 text-zinc-300">
            <li className="hover:text-[#b84e31] cursor-pointer transition">Personal training</li>
            <li className="hover:text-[#b84e31] cursor-pointer transition">Duo training</li>
            <li className="hover:text-[#b84e31] cursor-pointer transition">Fitlab: for her</li>
            <li className="hover:text-[#b84e31] cursor-pointer transition">Active ager</li>
            <li className="hover:text-[#b84e31] cursor-pointer transition">Fitlab: business</li>
          </ul>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="font-semibold uppercase tracking-wider text-zinc-500">
            Locaties
          </div>
          <ul className="space-y-1.5 text-zinc-300">
            <li>Getfertplein — Enschede</li>
            <li>De Melkhal — Enschede</li>
            <li>Twentepoort — Almelo</li>
            <li className="pt-2 text-[#b89431]">info@fitlab.nl</li>
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#b89431]">
            <Smartphone className="h-4 w-4" />
            <span>Eigen Fitlab App</span>
          </div>
          <div className="font-dotmatrix text-xl uppercase">
            DOWNLOAD FITLAB: APP
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="flex-1 rounded-full bg-[#ececec] py-1.5 text-[11px] font-semibold text-black transition hover:bg-[#b84e31] hover:text-white"
            >
              App Store
            </button>
            <button
              type="button"
              className="flex-1 rounded-full border border-white/20 py-1.5 text-[11px] font-semibold text-[#ececec] transition hover:border-white/50"
            >
              Google Play
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bronze Accent Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#b89431] px-6 py-3 text-xs font-medium text-black sm:px-10">
        <span>© {new Date().getFullYear()} Fitlab — Personal Training Studio</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1 text-[11px] text-[#ececec] transition hover:bg-[#b84e31]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3 w-3" />
        </button>
      </div>
    </footer>
  )
}

export default FitlabMonumentalFooter

