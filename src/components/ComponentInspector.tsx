import { useState } from 'react'
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  RotateCcw,
  Smartphone,
  Sun,
  Tablet,
  Terminal,
} from 'lucide-react'
import type { RegistryItem } from '@/registry'
import { cn } from '@/lib/utils'

interface ComponentInspectorProps {
  item: RegistryItem
  onBack: () => void
  onEnterFullscreen?: () => void
}

type ViewportSize = 'desktop' | 'tablet' | 'mobile'
type ActiveTab = 'preview' | 'code'

const VIEWPORT_WIDTHS: Record<ViewportSize, string> = {
  desktop: 'w-full',
  tablet: 'w-[768px] max-w-full',
  mobile: 'w-[375px] max-w-full',
}

export function ComponentInspector({
  item,
  onBack,
  onEnterFullscreen,
}: ComponentInspectorProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('preview')
  const [viewport, setViewport] = useState<ViewportSize>('desktop')
  const [canvasTheme, setCanvasTheme] = useState<'dark' | 'light'>(
    item.defaultTheme ?? 'dark',
  )
  const [remountKey, setRemountKey] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedDeps, setCopiedDeps] = useState(false)

  const PreviewComponent = item.component
  const installCmd =
    item.dependencies.length > 0
      ? `npm install ${item.dependencies.join(' ')}`
      : null

  const copyCode = async () => {
    await navigator.clipboard.writeText(item.code)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 1800)
  }

  const copyDeps = async () => {
    if (!installCmd) return
    await navigator.clipboard.writeText(installCmd)
    setCopiedDeps(true)
    setTimeout(() => setCopiedDeps(false), 1800)
  }

  const lines = item.code.split('\n')

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 pb-16">
      {/* Top Breadcrumb & Header */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Vault
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              {item.name}
            </h1>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
              {item.category}
            </span>
            {item.source.url ? (
              <a
                href={item.source.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300 transition hover:bg-indigo-500/20"
              >
                {item.source.name}
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                {item.source.name}
              </span>
            )}
          </div>

          <p className="max-w-2xl text-sm text-zinc-400">{item.description}</p>
        </div>

        {/* Primary Copy Button */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={copyCode}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            {copiedCode ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied TSX!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Component
              </>
            )}
          </button>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Preview / Code Switcher */}
        <div className="inline-flex rounded-xl border border-white/10 bg-zinc-900/90 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition',
              activeTab === 'preview'
                ? 'bg-white/12 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200',
            )}
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('code')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition',
              activeTab === 'code'
                ? 'bg-white/12 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200',
            )}
          >
            <Code2 className="h-3.5 w-3.5" />
            Code
          </button>
        </div>

        {/* Preview-only Tools */}
        {activeTab === 'preview' && (
          <div className="flex flex-wrap items-center gap-2">
            {/* Viewport Switcher */}
            <div className="inline-flex items-center rounded-xl border border-white/10 bg-zinc-900/90 p-1">
              {(
                [
                  { id: 'desktop', icon: Monitor, label: 'Desktop' },
                  { id: 'tablet', icon: Tablet, label: 'Tablet' },
                  { id: 'mobile', icon: Smartphone, label: 'Mobile' },
                ] as const
              ).map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  type="button"
                  title={label}
                  onClick={() => setViewport(id)}
                  className={cn(
                    'rounded-lg p-1.5 transition',
                    viewport === id
                      ? 'bg-white/12 text-white'
                      : 'text-zinc-400 hover:text-zinc-200',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>

            {/* Canvas Theme Toggle */}
            <button
              type="button"
              onClick={() =>
                setCanvasTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
              }
              title="Toggle preview canvas background"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/90 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white"
            >
              {canvasTheme === 'dark' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-indigo-400" />
                  Dark Canvas
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  Light Canvas
                </>
              )}
            </button>

            {/* Replay Animation */}
            <button
              type="button"
              onClick={() => setRemountKey((k) => k + 1)}
              title="Replay entry animations"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/90 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay
            </button>

            {/* Fullscreen Live Mode (essential for full themes & scroll animations) */}
            <button
              type="button"
              onClick={() => {
                if (onEnterFullscreen) {
                  onEnterFullscreen()
                } else {
                  setIsFullscreen(true)
                }
              }}
              title="Open fullscreen live preview"
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-3 py-1.5 text-xs font-medium text-indigo-200 transition hover:bg-indigo-500/25 hover:text-white"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Fullscreen
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Modal Overlay for real viewport scroll experience */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black">
          <div key={`fs-${remountKey}`} className="min-h-screen w-full">
            <PreviewComponent />
          </div>

          <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full border border-white/20 bg-zinc-950/90 p-1.5 shadow-2xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setRemountKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              Exit Fullscreen
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area: Preview OR Code */}
      {activeTab === 'preview' ? (
        <div
          className={cn(
            'relative flex w-full overflow-x-auto rounded-2xl border border-white/10 transition-colors',
            item.fullBleed
              ? 'max-h-[780px] overflow-y-auto p-0'
              : 'min-h-[420px] items-center justify-center p-4 sm:p-8',
            canvasTheme === 'dark'
              ? 'bg-zinc-950 bg-dot-grid-dark'
              : 'bg-zinc-100 bg-dot-grid-light',
          )}
        >
          <div
            key={remountKey}
            className={cn(
              'mx-auto transition-all duration-300',
              item.fullBleed ? 'w-full' : 'flex items-center justify-center',
              VIEWPORT_WIDTHS[viewport],
              viewport !== 'desktop' &&
                !item.fullBleed &&
                'rounded-2xl border border-white/15 bg-zinc-950/40 p-3 shadow-2xl',
            )}
          >
            <PreviewComponent />
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
          {/* Code Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/80 px-4 py-2.5">
            <span className="font-mono text-xs text-zinc-400">
              src/registry/components/{item.id}.tsx
            </span>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Code
                </>
              )}
            </button>
          </div>

          {/* Code Body with Line Numbers */}
          <div className="max-h-[560px] overflow-auto p-4 text-xs leading-6">
            <pre className="font-mono text-zinc-200">
              {lines.map((line, i) => (
                <div key={i} className="table-row">
                  <span className="table-cell select-none pr-4 text-right text-zinc-600">
                    {i + 1}
                  </span>
                  <span className="table-cell whitespace-pre">{line}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      )}

      {/* Dependencies & Metadata Footer */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {installCmd && (
          <div className="rounded-xl border border-white/10 bg-zinc-900/50 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
                <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                Dependencies
              </span>
              <button
                type="button"
                onClick={copyDeps}
                className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white"
              >
                {copiedDeps ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <code className="block overflow-x-auto rounded-lg border border-white/5 bg-zinc-950 px-3 py-2 text-xs text-indigo-300">
              {installCmd}
            </code>
          </div>
        )}

        <div className="rounded-xl border border-white/10 bg-zinc-900/50 p-4">
          <div className="mb-2 text-xs font-medium text-zinc-300">Tags</div>
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-zinc-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

