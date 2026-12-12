import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

const MOTION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1]

interface FaqItem {
  id: string
  category: 'Algemeen' | 'Kennismaking' | 'Trainingen'
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'locaties',
    category: 'Algemeen',
    question: 'Op welke locaties kan ik bij Fitlab trainen?',
    answer:
      'Fitlab heeft studio’s in Enschede (Getfertplein en de Melkhal) en Twentepoort. Op deze locaties kun je terecht voor persoonlijke begeleiding, waaronder personal training, duo training, Fitlab For Her en Active Agers.',
  },
  {
    id: 'resultaat',
    category: 'Trainingen',
    question: 'Wanneer zie je resultaat van personal training?',
    answer:
      'De meeste sporters merken binnen 3 tot 4 weken al meer energie, een betere houding en merkbare krachttoename. Zichtbare fysieke verandering en blijvende gewoontes bouwen we gestructureerd op in blokken van 12 weken.',
  },
  {
    id: 'geschikt',
    category: 'Trainingen',
    question: 'Voor wie is personal training geschikt?',
    answer:
      'Voor iedereen die doelgericht, veilig en in een rustige omgeving wil werken aan kracht, conditie of herstel — ongeacht of je net begint of al jaren traint.',
  },
  {
    id: 'kennismaking',
    category: 'Kennismaking',
    question: 'Hoe lang duurt een vrijblijvende kennismaking?',
    answer:
      'Een vrijblijvende kennismaking duurt ongeveer 45 minuten. We bespreken jouw doelen, leefstijl en eventuele blessures, en laten je direct de studio zien.',
  },
  {
    id: 'gebonden',
    category: 'Kennismaking',
    question:
      'Ben ik direct ergens aan gebonden na een kennismaking of proeftraining?',
    answer:
      'Nee, de kennismaking en proeftraining zijn volledig vrijblijvend. Je beslist daarna rustig welk traject het beste bij jou past.',
  },
  {
    id: 'duo',
    category: 'Trainingen',
    question:
      'Kan ik ook starten met duo training als ik nog geen trainingsbuddy heb?',
    answer:
      'Jazeker! Geef het aan tijdens je intake en we kijken of we je kunnen matchen met iemand met vergelijkbare doelen en trainingsmomenten.',
  },
]

const CATEGORIES = ['Alle', 'Algemeen', 'Kennismaking', 'Trainingen'] as const

export function FitlabFaqAccordion() {
  const [selectedCat, setSelectedCat] =
    useState<(typeof CATEGORIES)[number]>('Alle')
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  const filtered =
    selectedCat === 'Alle'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCat)

  return (
    <section className="w-full rounded-2xl bg-[#dbdbdb] p-6 text-black sm:p-10">
      {/* Header + Quick-nav Filter Pills */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-black/60">
            FAQ
          </span>
          <h2 className="font-dotmatrix mt-2 text-3xl uppercase text-black sm:text-5xl">
            MEEST GESTELDE VRAGEN
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[-0.03em] transition-all duration-300 ${
                selectedCat === cat
                  ? 'bg-black text-[#ececec]'
                  : 'bg-[#ececec] text-black hover:bg-black/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion Items (data-accordion-close-siblings behavior) */}
      <div className="divide-y divide-black/15 border-y border-black/15">
        {filtered.map((item) => {
          const isOpen = openId === item.id
          return (
            <div key={item.id} className="py-1">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="group flex w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span
                  className={`text-base font-medium tracking-[-0.03em] transition-colors sm:text-lg ${
                    isOpen ? 'text-[#b84e31]' : 'text-black group-hover:text-[#b84e31]'
                  }`}
                >
                  {item.question}
                </span>

                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isOpen
                      ? 'rotate-45 bg-[#b84e31] text-[#ececec]'
                      : 'bg-[#ececec] text-black group-hover:bg-black group-hover:text-[#ececec]'
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.34, ease: MOTION_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl pb-5 text-sm leading-relaxed text-black/75">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FitlabFaqAccordion

