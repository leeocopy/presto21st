import { useState } from 'react'
import { Check, Code2, Copy, Eye } from 'lucide-react'
import type { RegistryItem } from '@/registry'

interface ComponentCardProps {
  item: RegistryItem
  onSelect: (item: RegistryItem) => void
}

export function ComponentCard({ item, onSelect }: ComponentCardProps) {
  const [copied, setCopied] = useState(false)
  const PreviewComponent = item.component

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation()
    await navigator.clipboard.writeText(item.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div
      onClick={() => onSelect(item)}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 transition-all duration-200 hover:border-white/25 hover:bg-zinc-900/80 hover:shadow-2xl hover:shadow-black/50"
    >
      {/* Live Scaled Preview Canvas */}
      <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-zinc-950 bg-dot-grid-dark">
        {/* Scaled interactive preview (pointer-events-none in card thumbnail so clicking opens inspector) */}
        <div className="pointer-events-none flex h-[200%] w-[200%] origin-top-left scale-50 items-center justify-center p-6">
          <div className="w-full">
            <PreviewComponent />
          </div>
        </div>

        {/* Hover Overlay Actions */}
        <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
            <Eye className="h-3.5 w-3.5 text-indigo-400" />
            Inspect Live
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-md transition hover:border-white/30 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy TSX
              </>
            )}
          </button>
        </div>

        {/* Top-left Category Badge */}
        <div className="absolute left-3 top-3">
          <span className="rounded-full border border-white/10 bg-zinc-950/80 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300 backdrop-blur-md">
            {item.category}
          </span>
        </div>
      </div>

      {/* Card Metadata */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
              {item.name}
            </h3>
            <span className="shrink-0 rounded-md border border-indigo-400/20 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-300">
              {item.source.name}
            </span>
          </div>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
            {item.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-zinc-400"
              >
                #{tag}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500">
            <Code2 className="h-3 w-3" />
            TSX
          </span>
        </div>
      </div>
    </div>
  )
}

