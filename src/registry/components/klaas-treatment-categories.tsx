import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const CATEGORIES = [
  {
    title: 'General Dentistry',
    count: '08 Treatments',
    description:
      'Preventive check-ups, dental hygiene, and gentle restorative treatments built for lifelong oral health.',
    image:
      '/templates/template-1/assets/images/08c59bba_6344153692736defe3cac7e6_pexels-cedric-fauntleroy-4269360-p-800.avif',
  },
  {
    title: 'Cosmetic Dentistry',
    count: '06 Treatments',
    description:
      'Natural-looking porcelain veneers, whitening, and composite bonding designed around your facial symmetry.',
    image:
      '/templates/template-1/assets/images/0c81f30b_63440fabb807f7a802544ec0_pexels-cedric-fauntleroy-4269942-p-800.avif',
  },
  {
    title: 'Teeth Straightening',
    count: '04 Treatments',
    description:
      'Discreet clear aligners and digital 3D smile planning with predictable timelines and minimal visits.',
    image:
      '/templates/template-1/assets/images/12497347_6344521efa5639614f054a93_pexels-gabriella-ally-13733588-p-800.webp',
  },
]

export function KlaasTreatmentCategories() {
  return (
    <section className="w-full bg-[#fafafa] px-6 py-16 text-[#12042c] sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5d6c7b]">
              Specialties
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Comprehensive Dental Care
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#5d6c7b]">
            Every treatment plan is personalized using 3D digital diagnostics and
            minimally invasive techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CATEGORIES.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#12042c]/10 bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-[#12042c]/8"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e4d9d1]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#12042c] backdrop-blur-sm">
                  {item.count}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#12042c]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5d6c7b]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#12042c]/10 pt-4 text-xs font-semibold text-[#12042c]">
                  <span>View treatments</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e4d9d1]/60 transition-colors group-hover:bg-[#12042c] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default KlaasTreatmentCategories

