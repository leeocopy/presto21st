import { Layers, Search, Sparkles, Globe, X } from 'lucide-react'
import { ALL_CATEGORIES, type ComponentCategory, type RegistryItem } from '@/registry'
import { cn } from '@/lib/utils'

interface SidebarProps {
  items: RegistryItem[]
  selectedCategory: ComponentCategory | 'All'
  onSelectCategory: (category: ComponentCategory | 'All') => void
  selectedSource: string | 'All'
  onSelectSource: (source: string | 'All') => void
  searchQuery: string
  onSearchChange: (q: string) => void
  searchInputRef: React.RefObject<HTMLInputElement | null>
  isOpenMobile?: boolean
  onCloseMobile?: () => void
}

export function Sidebar({
  items,
  selectedCategory,
  onSelectCategory,
  selectedSource,
  onSelectSource,
  searchQuery,
  onSearchChange,
  searchInputRef,
  isOpenMobile = false,
  onCloseMobile,
}: SidebarProps) {
  const categoryCounts = items.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1
    return acc
  }, {})

  const sources = Array.from(new Set(items.map((item) => item.source.name)))

  const content = (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-white/10 bg-zinc-950/95 backdrop-blur-xl">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/20">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold tracking-tight text-white">
                21st Vault
              </span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-zinc-300">
                LOCAL
              </span>
            </div>
            <p className="text-[11px] text-zinc-500">
              {items.length} {items.length === 1 ? 'component' : 'components'} saved
            </p>
          </div>
        </div>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-md p-1 text-zinc-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Search */}
      <div className="p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search components..."
            className="w-full rounded-lg border border-white/10 bg-zinc-900/90 py-1.5 pl-8 pr-10 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500/40"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
              ⌘K
            </kbd>
          )}
        </div>
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {/* Categories */}
        <div className="mb-5">
          <div className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            Categories
          </div>
          <nav className="space-y-0.5">
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All')
                onCloseMobile?.()
              }}
              className={cn(
                'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                selectedCategory === 'All'
                  ? 'bg-white/10 text-white'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200',
              )}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                All Components
              </span>
              <span className="text-[11px] text-zinc-500">{items.length}</span>
            </button>

            {ALL_CATEGORIES.map((category) => {
              const count = categoryCounts[category] ?? 0
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    onSelectCategory(category)
                    onCloseMobile?.()
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                    isSelected
                      ? 'bg-white/10 text-white'
                      : count > 0
                        ? 'text-zinc-300 hover:bg-white/5 hover:text-white'
                        : 'text-zinc-600 hover:bg-white/[0.03] hover:text-zinc-400',
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      'text-[11px]',
                      count > 0 ? 'text-zinc-400' : 'text-zinc-700',
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Inspired By / Sources */}
        {sources.length > 0 && (
          <div>
            <div className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Source / Inspired By
            </div>
            <nav className="space-y-0.5">
              <button
                type="button"
                onClick={() => {
                  onSelectSource('All')
                  onCloseMobile?.()
                }}
                className={cn(
                  'flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                  selectedSource === 'All'
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200',
                )}
              >
                <Globe className="h-3.5 w-3.5 text-zinc-500" />
                All Sources
              </button>

              {sources.map((source) => (
                <button
                  key={source}
                  type="button"
                  onClick={() => {
                    onSelectSource(source)
                    onCloseMobile?.()
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                    selectedSource === source
                      ? 'bg-indigo-500/15 text-indigo-300'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200',
                  )}
                >
                  <span className="truncate">{source}</span>
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="border-t border-white/10 px-4 py-3 text-[11px] text-zinc-500">
        Add sections in <code className="text-zinc-300">src/registry/</code>
      </div>
    </aside>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden h-screen sticky top-0 lg:block">{content}</div>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  )
}

