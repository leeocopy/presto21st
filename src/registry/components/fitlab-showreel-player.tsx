import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

export function FitlabShowreelPlayer() {
  const containerRef = useRef<HTMLElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [seconds, setSeconds] = useState(0)
  const totalSeconds = 86 // 1:26 exact Fitlab reel length

  // Scroll-scrubbed expansion from framed inset card to full-width showcase
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1])
  const borderRadius = useTransform(scrollYProgress, [0, 1], [32, 16])

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      setSeconds((s) => (s >= totalSeconds ? 0 : s + 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [playing])

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const progress = (seconds / totalSeconds) * 100

  return (
    <section
      ref={containerRef}
      className="w-full bg-[#dbdbdb] px-4 py-12 sm:px-8 sm:py-20"
    >
      <motion.div
        style={{ scale, borderRadius }}
        className="group relative mx-auto flex min-h-[460px] w-full max-w-7xl flex-col justify-between overflow-hidden border border-black/15 bg-black p-6 text-[#ececec] shadow-2xl sm:p-10"
      >
        {/* Editorial Studio Showreel Backdrop */}
        <motion.img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=80"
          alt="Fitlab Studio Showreel"
          animate={{ scale: playing ? 1.06 : 1 }}
          transition={{ duration: 4, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[0.55]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/50" />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full border border-white/25 bg-black/45 px-3.5 py-1 text-[11px] font-medium backdrop-blur-md">
            FITLAB: SHOWREEL
          </span>
          <span className="font-dotmatrix text-xl text-[#ececec]">
            {formatTime(seconds)} / 1:26
          </span>
        </div>

        {/* Center Play/Pause Magnetic Button */}
        <div className="relative z-10 my-12 flex flex-col items-center justify-center gap-4">
          <motion.button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-[#ececec] text-black shadow-2xl transition-colors hover:bg-[#b84e31] hover:text-[#ececec]"
          >
            {playing ? (
              <Pause className="h-7 w-7 fill-current" />
            ) : (
              <Play className="h-7 w-7 fill-current pl-1" />
            )}
          </motion.button>

          {/* Animated Audio Equalizer Bars */}
          <div className="flex h-5 items-end gap-1">
            {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45].map((h, i) => (
              <motion.span
                key={i}
                animate={{
                  height: playing
                    ? [`${h * 8}px`, `${h * 20}px`, `${h * 6}px`]
                    : '4px',
                }}
                transition={{
                  duration: 0.65 + i * 0.08,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-1 rounded-full bg-[#b89431]"
              />
            ))}
          </div>
        </div>

        {/* Bottom Scrubber & Audio Toggle */}
        <div className="relative z-10 flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/40 text-[#ececec] backdrop-blur-md transition hover:bg-white/20"
            aria-label="Toggle sound"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          <div
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const pct = Math.max(
                0,
                Math.min(1, (e.clientX - rect.left) / rect.width),
              )
              setSeconds(Math.round(pct * totalSeconds))
            }}
            className="h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/25"
          >
            <div
              className="h-full rounded-full bg-[#b84e31] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="text-xs font-medium text-white/75">
            {playing ? 'Playing' : 'Paused'}
          </span>
        </div>
      </motion.div>
    </section>
  )
}

export default FitlabShowreelPlayer
