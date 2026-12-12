import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Maximize2, X } from 'lucide-react'

type TabKey = 'General' | 'Aesthetics' | 'Smile'

const GALLERIES: Record<TabKey, { src: string; caption: string }[]> = {
  General: [
    {
      src: '/templates/template-1/assets/images/6ecaaae2_633dcddd0fc6852af40f954b_pexels-cedric-fauntleroy-4269942.webp',
      caption: 'Preventive Check-up & 3D Scan',
    },
    {
      src: '/templates/template-1/assets/images/beed31d6_63440f6f3c42c434c4a70131_pexels-cedric-fauntleroy-4269931__1_.webp',
      caption: 'Guided Biofilm Hygiene',
    },
    {
      src: '/templates/template-1/assets/images/053ad405_6344490c155378d508cce1c9_pexels-cedric-fauntleroy-4270361.webp',
      caption: 'Enamel Restoration Suite',
    },
    {
      src: '/templates/template-1/assets/images/0dbe12b2_633dcdd7948ee4b287177584_pexels-polina-zimmerman-4687360.webp',
      caption: 'Calm Clinical Environment',
    },
  ],
  Aesthetics: [
    {
      src: '/templates/template-1/assets/images/12d45d77_633dcdd70fc6852e950f952e_pexels-cedric-fauntleroy-4269681-p-800.webp',
      caption: 'Ceramic Veneer Craftsmanship',
    },
    {
      src: '/templates/template-1/assets/images/080007d2_633dcdd72ad2152a383ca278_pexels-cottonbro-6501881-p-1080.webp',
      caption: 'Natural Whitening Results',
    },
    {
      src: '/templates/template-1/assets/images/14d8b63c_634452213382a625e1452591_pexels-gustavo-fring-5622020-p-800.webp',
      caption: 'Digital Shade Matching',
    },
    {
      src: '/templates/template-1/assets/images/12497347_6344521efa5639614f054a93_pexels-gabriella-ally-13733588-p-800.webp',
      caption: 'Composite Edge Bonding',
    },
  ],
  Smile: [
    {
      src: '/templates/template-1/assets/images/06334a74_63441077c05a9965bbdae24a_pexels-anna-shvets-3845810-p-1080.avif',
      caption: 'Clear Aligner Transformation',
    },
    {
      src: '/templates/template-1/assets/images/08c59bba_6344153692736defe3cac7e6_pexels-cedric-fauntleroy-4269360-p-800.avif',
      caption: 'Full Smile Rehabilitation',
    },
    {
      src: '/templates/template-1/assets/images/0d8ab96f_634431ff10cfb6a317b70b6e_pexels-cedric-fauntleroy-4269694.avif',
      caption: 'Orthodontic Finishing',
    },
    {
      src: '/templates/template-1/assets/images/0c81f30b_63440fabb807f7a802544ec0_pexels-cedric-fauntleroy-4269942-p-800.avif',
      caption: 'Balanced Aesthetic Alignment',
    },
  ],
}

const TABS: TabKey[] = ['General', 'Aesthetics', 'Smile']

export function KlaasGalleryTabs() {
  const [activeTab, setActiveTab] = useState<TabKey>('General')
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(
    null,
  )

  return (
    <section className="w-full bg-white px-6 py-16 text-[#12042c] sm:px-10 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#5d6c7b]">
            Patient Results
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Success stories
          </h2>

          {/* Animated Tab Bar (Klaas tabs-1) */}
          <div className="mt-7 inline-flex rounded-full border border-[#12042c]/12 bg-[#fafafa] p-1">
            {TABS.map((tab) => {
              const active = tab === activeTab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-full px-5 py-2 text-xs font-medium transition-colors ${
                    active ? 'text-white' : 'text-[#5d6c7b] hover:text-[#12042c]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="klaas-gallery-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#12042c]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 4-Column Lightbox Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {GALLERIES[activeTab].map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightbox(photo)}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#e4d9d1] text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#12042c]/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex justify-end">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#12042c]">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                  <span className="text-xs font-medium text-white">
                    {photo.caption}
                  </span>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#031524]/90 p-6 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl overflow-hidden rounded-3xl bg-white p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="absolute right-5 top-5 z-10 rounded-full bg-[#12042c] p-2 text-white hover:bg-[#330b7e]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="max-h-[75vh] w-full rounded-2xl object-cover"
              />
              <div className="px-3 py-3 text-center text-sm font-medium text-[#12042c]">
                {lightbox.caption}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default KlaasGalleryTabs

