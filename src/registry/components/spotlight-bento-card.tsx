import { useState, type MouseEvent } from 'react'
import { Cpu, ShieldCheck, Zap } from 'lucide-react'

interface FeatureCardProps {
  title: string
  description: string
  metric: string
  icon: React.ReactNode
}

function SpotlightCard({ title, description, metric, icon }: FeatureCardProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 p-6 transition-colors hover:border-white/20"
    >
      {/* Dynamic Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(360px circle at ${position.x}px ${position.y}px, rgba(99, 102, 241, 0.18), transparent 65%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-indigo-400">
            {icon}
          </div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            {metric}
          </span>
        </div>

        <div>
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export function SpotlightBentoGrid() {
  return (
    <div className="grid w-full max-w-4xl grid-cols-1 gap-4 p-4 sm:grid-cols-3">
      <SpotlightCard
        icon={<Zap className="h-5 w-5" />}
        metric="< 12ms"
        title="Instant Hot Reload"
        description="Every component compiles instantaneously with Vite and Tailwind CSS v4."
      />
      <SpotlightCard
        icon={<Cpu className="h-5 w-5" />}
        metric="Zero Lock-in"
        title="Own Every Line"
        description="Copy clean TypeScript + Tailwind source directly into any React project."
      />
      <SpotlightCard
        icon={<ShieldCheck className="h-5 w-5" />}
        metric="100% Local"
        title="Private Vault"
        description="Your curated sections and reverse-engineered patterns stay safely on your PC."
      />
    </div>
  )
}

export default SpotlightBentoGrid

