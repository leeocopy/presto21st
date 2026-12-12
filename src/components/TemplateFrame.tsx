import { useState } from 'react'
import { ExternalLink } from 'lucide-react'

export interface TemplatePageOption {
  label: string
  path: string
}

interface TemplateFrameProps {
  /** Initial URL path served from /public (e.g. /templates/template-1/index.html) */
  src: string
  title: string
  pages?: TemplatePageOption[]
}

export function TemplateFrame({ src, title, pages }: TemplateFrameProps) {
  const [currentSrc, setCurrentSrc] = useState(src)

  return (
    <div className="flex h-full min-h-[760px] w-full flex-col bg-zinc-950">
      {/* Compact Page Switcher + Open Native Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-zinc-900/95 px-3 py-2 text-xs text-zinc-300">
        {pages && pages.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1">
            {pages.map((page) => {
              const active = currentSrc === page.path
              return (
                <button
                  key={page.path}
                  type="button"
                  onClick={() => setCurrentSrc(page.path)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? 'bg-white text-zinc-950'
                      : 'text-zinc-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {page.label}
                </button>
              )
            })}
          </div>
        ) : (
          <span className="font-mono text-[11px] text-zinc-400">
            {currentSrc}
          </span>
        )}

        <a
          href={currentSrc}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:bg-white/15 hover:text-white"
        >
          Open Direct
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Exact Native HTML/CSS/JS Iframe */}
      <iframe
        key={currentSrc}
        src={currentSrc}
        title={title}
        className="min-h-[720px] w-full flex-1 border-0 bg-white"
      />
    </div>
  )
}

