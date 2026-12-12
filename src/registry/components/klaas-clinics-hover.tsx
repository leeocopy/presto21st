import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'

const CLINICS = [
  {
    city: 'London',
    address: '42 Marylebone High St, London',
    hours: 'Mon – Sat • 08:00 – 19:00',
    image:
      '/templates/template-1/assets/images/a91f20f2_634835a12f57125e73346647_pexels-max-vakhtbovych-8143707.avif',
  },
  {
    city: 'Berlin',
    address: 'Torstraße 118, Mitte, Berlin',
    hours: 'Mon – Fri • 08:30 – 18:30',
    image:
      '/templates/template-1/assets/images/1582a1bb_634836d007befb08e7afea36_pexels-the-hotel-lisbon-10890612__1_.avif',
  },
  {
    city: 'Amsterdam',
    address: 'Keizersgracht 290, Amsterdam',
    hours: 'Mon – Sat • 09:00 – 18:00',
    image:
      '/templates/template-1/assets/images/baab492f_634835b5e3dce2f52cfba264_pexels-max-vakhtbovych-7587879.avif',
  },
]

export function KlaasClinicsHover() {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeClinic = CLINICS[activeIdx]

  return (
    <section className="relative min-h-[540px] w-full overflow-hidden bg-[#031524] px-6 py-20 text-white sm:px-10">
      {/* Crossfading Full-Bleed Architectural Background (Klaas med-1-background) */}
      <AnimatePresence mode="wait">
        <motion.img
          key={activeClinic.city}
          src={activeClinic.image}
          alt={`${activeClinic.city} clinic interior`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.42, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#031524]/90 via-[#031524]/65 to-[#031524]/50" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-between gap-12">
        <div className="flex items-center justify-between border-b border-white/15 pb-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#e4d9d1]">
            Our Clinics — Hover to Preview
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
            <MapPin className="h-3.5 w-3.5 text-[#e4d9d1]" />
            {activeClinic.address}
          </span>
        </div>

        {/* Giant Interactive City List */}
        <div className="divide-y divide-white/15">
          {CLINICS.map((clinic, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={clinic.city}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className="group flex w-full items-center justify-between py-6 text-left transition-all"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-mono text-xs text-[#e4d9d1]/70">
                    0{idx + 1}
                  </span>
                  <span
                    className={`text-4xl font-semibold tracking-[-0.03em] transition-all duration-300 sm:text-6xl ${
                      isActive
                        ? 'translate-x-2 text-white'
                        : 'text-white/45 group-hover:text-white/80'
                    }`}
                  >
                    {clinic.city}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="hidden text-xs text-white/65 sm:inline">
                    {clinic.hours}
                  </span>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? 'border-[#e4d9d1] bg-[#e4d9d1] text-[#12042c]'
                        : 'border-white/25 text-white/60'
                    }`}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default KlaasClinicsHover

