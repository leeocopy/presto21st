import { motion } from 'framer-motion'
import { Award, Users } from 'lucide-react'

const TEAM = [
  {
    name: 'Dr. Elena Lindqvist',
    role: 'Clinical Director & Prosthodontist',
    experience: '18 years',
    image:
      '/templates/template-1/assets/images/06334a74_63441077c05a9965bbdae24a_pexels-anna-shvets-3845810-p-1080.avif',
  },
  {
    name: 'Dr. Marcus Weber',
    role: 'Lead Cosmetic Specialist',
    experience: '14 years',
    image:
      '/templates/template-1/assets/images/08c59bba_6344153692736defe3cac7e6_pexels-cedric-fauntleroy-4269360-p-800.avif',
  },
  {
    name: 'Dr. Nadia Vermeer',
    role: 'Orthodontics & Clear Aligners',
    experience: '11 years',
    image:
      '/templates/template-1/assets/images/0d8ab96f_634431ff10cfb6a317b70b6e_pexels-cedric-fauntleroy-4269694.avif',
  },
]

export function KlaasTeamShowcase() {
  return (
    <section className="w-full bg-[#e4d9d1] px-6 py-16 text-[#12042c] sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Experience Banner */}
        <div className="mb-14 grid grid-cols-1 items-end gap-6 border-b border-[#12042c]/15 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#12042c]/70">
              <Award className="h-4 w-4" />
              Our Team
            </span>
            <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
              We have over 20 years of experience.
            </h2>
          </div>

          <div className="flex items-center justify-between gap-6 rounded-2xl bg-white/75 p-5 backdrop-blur-sm lg:col-span-5">
            <div>
              <div className="text-3xl font-semibold text-[#12042c]">12,000+</div>
              <div className="text-xs text-[#5d6c7b]">Happy patients treated</div>
            </div>
            <div className="h-10 w-px bg-[#12042c]/15" />
            <div>
              <div className="flex items-center gap-1.5 text-3xl font-semibold text-[#12042c]">
                <Users className="h-6 w-6 text-[#330b7e]" />
                18
              </div>
              <div className="text-xs text-[#5d6c7b]">Senior specialists</div>
            </div>
          </div>
        </div>

        {/* Specialist Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TEAM.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group overflow-hidden rounded-3xl bg-white p-3 shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#fafafa]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#12042c]/85 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  {member.experience}
                </span>
              </div>
              <div className="px-2 pb-2 pt-4">
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#12042c]">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#5d6c7b]">{member.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default KlaasTeamShowcase

