import { ArrowRight, ArrowUp, Smartphone } from 'lucide-react'

export function KineticFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      id="kinetic-footer"
      className="w-full overflow-hidden bg-black text-[#ececec]"
    >
      <div className="mx-auto max-w-7xl border-b border-white/10 px-6 py-14 sm:px-10 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="font-dotmatrix text-4xl uppercase text-[#ececec] sm:text-7xl">
            WHERE PROGRESS
            <br />
            FEELS PERSONAL
          </h2>

          <button
            type="button"
            className="group inline-flex items-center gap-3 rounded-full bg-[#b84e31] py-2 pl-5 pr-2 text-sm font-medium text-[#ececec] transition hover:bg-[#ececec] hover:text-black"
          >
            <span>Book your intake</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-[#ececec] transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
        <div className="space-y-3">
          <div className="font-dotmatrix text-2xl">kinetic:</div>
          <p className="text-xs leading-relaxed text-zinc-400">
            Kinetic is a private personal training studio. No crowded floors, no
            generic workouts. Just 100% focus on your long-term progress.
          </p>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="font-semibold uppercase tracking-wider text-zinc-500">
            Programs
          </div>
          <ul className="space-y-1.5 text-zinc-300">
            <li className="cursor-pointer transition hover:text-[#b84e31]">Personal training</li>
            <li className="cursor-pointer transition hover:text-[#b84e31]">Duo training</li>
            <li className="cursor-pointer transition hover:text-[#b84e31]">Kinetic: for her</li>
            <li className="cursor-pointer transition hover:text-[#b84e31]">Active longevity</li>
            <li className="cursor-pointer transition hover:text-[#b84e31]">Kinetic: business</li>
          </ul>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="font-semibold uppercase tracking-wider text-zinc-500">
            Studios
          </div>
          <ul className="space-y-1.5 text-zinc-300">
            <li>Downtown Loft</li>
            <li>Harbor District</li>
            <li>Westside Quarter</li>
            <li className="pt-2 text-[#b89431]">hello@kineticstudio.co</li>
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#b89431]">
            <Smartphone className="h-4 w-4" />
            <span>Member Companion App</span>
          </div>
          <div className="font-dotmatrix text-xl uppercase">
            DOWNLOAD KINETIC: APP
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

      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#b89431] px-6 py-3 text-xs font-medium text-black sm:px-10">
        <span>© {new Date().getFullYear()} Kinetic Studio — Personal Training</span>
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

export default KineticFooter

