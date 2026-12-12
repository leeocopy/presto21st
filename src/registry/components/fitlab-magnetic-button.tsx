import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const MOTION_DIRECT: [number, number, number, number] = [0.65, 0, 0.35, 1]

interface FitlabButtonProps {
  label: string
  variant?: 'dark' | 'light' | 'brand'
  onClick?: () => void
}

function FitlabCtaButton({
  label,
  variant = 'dark',
  onClick,
}: FitlabButtonProps) {
  const styles = {
    dark: {
      wrapper: 'text-black hover:text-[#b84e31]',
      circle: 'bg-black text-[#ececec] group-hover:bg-[#b84e31]',
    },
    light: {
      wrapper: 'text-[#ececec] hover:text-[#b84e31]',
      circle: 'bg-[#ececec] text-black group-hover:bg-[#b84e31] group-hover:text-[#ececec]',
    },
    brand: {
      wrapper:
        'rounded-full bg-[#ececec] pl-4 pr-1.5 py-1.5 text-[#b84e31] hover:bg-[#b84e31] hover:text-[#ececec]',
      circle:
        'bg-[#b84e31] text-[#ececec] group-hover:bg-[#ececec] group-hover:text-[#b84e31]',
    },
  }[variant]

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className={`group inline-flex items-center gap-3 text-sm font-medium tracking-[-0.03em] transition-colors duration-300 ${styles.wrapper}`}
    >
      <span>{label}</span>
      <span
        className={`relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full transition-all duration-300 group-hover:scale-105 ${styles.circle}`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.65, 0, 0.35, 1)' }}
      >
        {/* Sliding double-arrow swap */}
        <motion.span
          transition={{ duration: 0.32, ease: MOTION_DIRECT }}
          className="flex items-center justify-center transition-transform duration-300 group-hover:translate-x-8"
        >
          <ArrowRight className="h-4 w-4" />
        </motion.span>
        <span className="absolute -translate-x-8 transition-transform duration-300 group-hover:translate-x-0">
          <ArrowRight className="h-4 w-4" />
        </span>
      </span>
    </motion.button>
  )
}

export function FitlabMagneticButtonShowcase() {
  return (
    <div className="flex w-full max-w-3xl flex-col gap-6 rounded-2xl bg-[#dbdbdb] p-8 text-black">
      <div className="flex items-center justify-between border-b border-black/15 pb-4">
        <span className="font-dotmatrix text-2xl uppercase">
          Fitlab: CTA System
        </span>
        <span className="text-xs font-medium tracking-[-0.03em] text-black/60">
          cubic-bezier(0.65, 0, 0.35, 1)
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl bg-[#ececec] p-6">
          <FitlabCtaButton label="Leer ons kennen" variant="dark" />
          <span className="text-[11px] text-black/50">Theme Base (Dark)</span>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 rounded-xl bg-black p-6">
          <FitlabCtaButton label="Plan je intake" variant="light" />
          <span className="text-[11px] text-white/50">Theme Dark (Light)</span>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 rounded-xl bg-zinc-900 p-6">
          <FitlabCtaButton label="Plan je intake" variant="brand" />
          <span className="text-[11px] text-white/50">Nav Terracotta Pill</span>
        </div>
      </div>
    </div>
  )
}

export default FitlabMagneticButtonShowcase

