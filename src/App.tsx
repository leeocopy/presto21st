import { useEffect, useMemo, useRef, useState } from 'react'
import { Menu, Minimize2, RotateCcw, Search, Sparkles } from 'lucide-react'
import { REGISTRY, type ComponentCategory, type RegistryItem } from '@/registry'
import { Sidebar } from '@/components/Sidebar'
import { ComponentCard } from '@/components/ComponentCard'
import { ComponentInspector } from '@/components/ComponentInspector'

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<
    ComponentCategory | 'All'
  >('All')
  const [selectedSource, setSelectedSource] = useState<string | 'All'>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeItem, setActiveItem] = useState<RegistryItem | null>(null)
  const [fullscreenActive, setFullscreenActive] = useState(false)
  const [fullscreenKey, setFullscreenKey] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const searchInputRef = useRef<HTMLInputElement | null>(null)

  // Cmd/Ctrl + K focuses search bar; Escape exits fullscreen or active item
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setFullscreenActive(false)
        setActiveItem(null)
        searchInputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        if (fullscreenActive) {
          setFullscreenActive(false)
        } else if (activeItem) {
          setActiveItem(null)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeItem, fullscreenActive])

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return REGISTRY.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false
      }
      if (selectedSource !== 'All' && item.source.name !== selectedSource) {
        return false
      }
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.source.name.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [selectedCategory, selectedSource, searchQuery])

  if (fullscreenActive && activeItem) {
    const FullscreenPreview = activeItem.component
    return (
      <div className="min-h-screen w-full bg-black">
        <div key={fullscreenKey} className="min-h-screen w-full">
          <FullscreenPreview />
        </div>

        <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full border border-white/20 bg-zinc-950/90 p-1.5 shadow-2xl backdrop-blur-xl">
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0 })
              setFullscreenKey((k) => k + 1)
            }}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay
          </button>
          <button
            type="button"
            onClick={() => {
              setFullscreenActive(false)
              window.scrollTo({ top: 0 })
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            <Minimize2 className="h-3.5 w-3.5" />
            Exit Fullscreen
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      <Sidebar
        items={REGISTRY}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat)
          setActiveItem(null)
        }}
        selectedSource={selectedSource}
        onSelectSource={(src) => {
          setSelectedSource(src)
          setActiveItem(null)
        }}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q)
          if (activeItem) setActiveItem(null)
        }}
        searchInputRef={searchInputRef}
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Mobile Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-zinc-950/85 px-4 py-3 backdrop-blur-xl lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-zinc-200"
          >
            <Menu className="h-4 w-4" />
            Menu
          </button>
          <span className="text-sm font-semibold text-white">21st Vault</span>
          <div className="w-16" />
        </header>

        {/* Main Workspace */}
        <main className="flex-1 px-5 py-8 sm:px-8 lg:px-10">
          {activeItem ? (
            <ComponentInspector
              item={activeItem}
              onBack={() => setActiveItem(null)}
              onEnterFullscreen={() => {
                window.scrollTo({ top: 0 })
                setFullscreenActive(true)
              }}
            />
          ) : (
            <div className="mx-auto max-w-6xl space-y-8">
              {/* Gallery Header */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                    <Sparkles className="h-3 w-3" />
                    Personal Local Registry
                  </div>
                  <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {selectedCategory === 'All'
                      ? 'All UI Components & Sections'
                      : selectedCategory}
                  </h1>
                  <p className="mt-1 text-sm text-zinc-400">
                    Click any component to inspect live responsiveness, replay
                    motion, or copy its React + Tailwind code.
                  </p>
                </div>

                <div className="text-xs text-zinc-500">
                  Showing{' '}
                  <span className="font-medium text-zinc-200">
                    {filteredItems.length}
                  </span>{' '}
                  of {REGISTRY.length}
                </div>
              </div>

              {/* Active Filters Pills */}
              {(selectedCategory !== 'All' ||
                selectedSource !== 'All' ||
                searchQuery) && (
                <div className="flex flex-wrap items-center gap-2">
                  {selectedCategory !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory('All')}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-200 hover:bg-white/10"
                    >
                      Category: {selectedCategory} ×
                    </button>
                  )}
                  {selectedSource !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setSelectedSource('All')}
                      className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs text-indigo-200 hover:bg-indigo-500/25"
                    >
                      Source: {selectedSource} ×
                    </button>
                  )}
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-200 hover:bg-white/10"
                    >
                      Search: &ldquo;{searchQuery}&rdquo; ×
                    </button>
                  )}
                </div>
              )}

              {/* Component Grid */}
              {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredItems.map((item) => (
                    <ComponentCard
                      key={item.id}
                      item={item}
                      onSelect={setActiveItem}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-zinc-900/30 py-20 text-center">
                  <Search className="h-8 w-8 text-zinc-600" />
                  <h2 className="mt-3 text-sm font-medium text-zinc-200">
                    No matching components found
                  </h2>
                  <p className="mt-1 text-xs text-zinc-500">
                    Try clearing your filters or add a new section to{' '}
                    <code>src/registry/</code>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All')
                      setSelectedSource('All')
                      setSearchQuery('')
                    }}
                    className="mt-4 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App

