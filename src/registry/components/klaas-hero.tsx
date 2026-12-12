import { motion } from 'framer-motion'
import { ArrowUpRight, Calendar, ShieldCheck, Star } from 'lucide-react'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function KlaasHero() {
  return (
    <section className="relative overflow-hidden bg-[#fafafa] text-[#12042c]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-12 lg:py-24">
        {/* Left Editorial Column */}
        <div className="space-y-6 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#12042c]/15 bg-[#e4d9d1]/50 px-3.5 py-1.5 text-xs font-medium text-[#12042c]"
          >
            <Star className="h-3.5 w-3.5 fill-[#12042c] text-[#12042c]" />
            <span>Modern Aesthetic &amp; Clinical Dentistry</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#12042c] sm:text-6xl"
          >
            Carefully crafted dental care for a lasting smile.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            className="max-w-lg text-base leading-relaxed text-[#5d6c7b]"
          >
            Experience calm, precision-driven dentistry across our boutique
            clinics. Over 20 years of clinical excellence combining aesthetics
            with comfort.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <button
              type="button"
              className="group inline-flex items-center gap-2 rounded-full bg-[#12042c] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#330b7e]"
            >
              <Calendar className="h-4 w-4" />
              <span>Book an appointment</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-[#12042c]/20 bg-white px-6 py-3.5 text-sm font-medium text-[#12042c] transition hover:border-[#12042c]"
            >
              Explore treatments
            </button>
          </motion.div>

          {/* Trust Bar */}
          <div className="flex flex-wrap items-center gap-6 border-t border-[#12042c]/10 pt-6 text-xs text-[#5d6c7b]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#12042c]" />
              <span>20+ Years Experience</span>
            </div>
            <div>•</div>
            <div>4.9/5 Patient Rating</div>
            <div>•</div>
            <div>London &amp; Berlin Clinics</div>
          </div>
        </div>

        {/* Right Architectural Photography Card */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#e4d9d1] shadow-2xl shadow-[#12042c]/10">
            <img
              src="/templates/template-1/assets/images/06334a74_63441077c05a9965bbdae24a_pexels-anna-shvets-3845810-p-1080.avif"
              alt="Klaas modern dental care"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#03192c]/55 via-transparent to-transparent" />

            {/* Floating Consultation Badge */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/25 bg-white/90 p-4 backdrop-blur-md">
              <div>
                <div className="text-xs font-semibold text-[#12042c]">
                  Next Available Consultation
                </div>
                <div className="text-[11px] text-[#5d6c7b]">
                  Tomorrow • 10:30 AM — London Clinic
                </div>
              </div>
              <span className="rounded-full bg-[#12042c] px-3 py-1.5 text-[11px] font-medium text-white">
                Reserve
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default KlaasHero

