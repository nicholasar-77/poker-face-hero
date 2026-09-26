import { useRef, useState, useEffect } from 'react'
import { Sparkles } from 'lucide-react'
import RevealLayer from './RevealLayer'
import PokerChip from './PokerChip'
import GridBackground from './GridBackground'
import { HERO_IMAGES } from '../config'

// Distance (px) from the chip centre at which the chip flips to its "your logo" face
const REVEAL_DISTANCE = 220
// After a touch ends or the pointer leaves, wait this long before the spotlight drifts again
const IDLE_RESUME_MS = 2500
// The chip sits at 40% height on phones (Tailwind `top-[40%] sm:top-1/2`) and centred from 640px up
const chipYRatio = (width: number) => (width < 640 ? 0.4 : 0.5)

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null)
  const [isRevealing, setIsRevealing] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = { x: 0, y: 0 }
    const smooth = { x: 0, y: 0 }
    const grid = { x: 0, y: 0 }
    let pointerActive = false
    let lastPointerAt = 0
    let revealing = false
    let frameId = 0
    const start = performance.now()

    const rect = () => el.getBoundingClientRect()

    // Start the spotlight on the chip so the first frame already shows the effect
    const r0 = rect()
    smooth.x = target.x = r0.width / 2
    smooth.y = target.y = r0.height * chipYRatio(r0.width)

    const setReveal = (next: boolean) => {
      if (next !== revealing) {
        revealing = next
        setIsRevealing(next)
      }
    }

    if (reducedMotion) {
      el.style.setProperty('--spot-x', `${smooth.x}px`)
      el.style.setProperty('--spot-y', `${smooth.y}px`)
      setReveal(true)
      return
    }

    const onPointer = (e: PointerEvent) => {
      const r = rect()
      target.x = e.clientX - r.left
      target.y = e.clientY - r.top
      pointerActive = true
      lastPointerAt = performance.now()
    }
    const onPointerEnd = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.type === 'pointerleave') {
        pointerActive = false
        lastPointerAt = performance.now()
      }
    }

    const animate = (now: number) => {
      const r = rect()
      const cx = r.width / 2
      const cy = r.height * chipYRatio(r.width)

      // With no pointer (phones, first load, idle), drift the spotlight around the chip
      if (!pointerActive && now - lastPointerAt > IDLE_RESUME_MS) {
        const t = (now - start) / 1000
        const radius = Math.min(r.width, r.height) * 0.28
        target.x = cx + Math.cos(t * 0.6) * radius
        target.y = cy + Math.sin(t * 0.9) * radius * 0.6
      }

      smooth.x += (target.x - smooth.x) * 0.1
      smooth.y += (target.y - smooth.y) * 0.1

      const nx = smooth.x / r.width - 0.5
      const ny = smooth.y / r.height - 0.5
      grid.x += (nx * 16 - grid.x) * 0.06
      grid.y += (ny * 16 - grid.y) * 0.06

      // Write to CSS variables instead of React state, so nothing re-renders per frame
      el.style.setProperty('--spot-x', `${smooth.x}px`)
      el.style.setProperty('--spot-y', `${smooth.y}px`)
      el.style.setProperty('--grid-x', `${grid.x}px`)
      el.style.setProperty('--grid-y', `${grid.y}px`)

      setReveal(Math.hypot(smooth.x - cx, smooth.y - cy) < REVEAL_DISTANCE)

      frameId = requestAnimationFrame(animate)
    }

    el.addEventListener('pointermove', onPointer)
    el.addEventListener('pointerdown', onPointer)
    el.addEventListener('pointerup', onPointerEnd)
    el.addEventListener('pointercancel', onPointerEnd)
    el.addEventListener('pointerleave', onPointerEnd)
    frameId = requestAnimationFrame(animate)

    return () => {
      el.removeEventListener('pointermove', onPointer)
      el.removeEventListener('pointerdown', onPointer)
      el.removeEventListener('pointerup', onPointerEnd)
      el.removeEventListener('pointercancel', onPointerEnd)
      el.removeEventListener('pointerleave', onPointerEnd)
      cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <section
      ref={containerRef}
      aria-label="Poker Face custom poker chips"
      className="relative w-full overflow-hidden min-h-[640px] h-[100svh]"
      style={{ touchAction: 'pan-y' }}
    >
      {/* Base scene */}
      <div
        className={`absolute inset-0 z-0 bg-center bg-cover bg-no-repeat ${HERO_IMAGES.base ? '' : 'scene-felt'}`}
        style={HERO_IMAGES.base ? { backgroundImage: `url('${HERO_IMAGES.base}')` } : undefined}
      />

      <GridBackground />

      {/* Reveal Layer: the customised scene, shown through a spotlight */}
      <RevealLayer bgImage={HERO_IMAGES.reveal} />

      {/* Poker Chip Centerpiece */}
      <PokerChip isRevealing={isRevealing} />

      {/* Legibility fade behind the copy */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 z-40 pointer-events-none bg-gradient-to-t from-poker-black via-poker-black/70 to-transparent" />

      {/* Hero Text */}
      <div className="absolute bottom-10 sm:bottom-12 md:bottom-20 left-5 sm:left-8 md:left-12 right-5 max-w-[320px] sm:max-w-sm z-50">
        <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-poker-gold-light uppercase mb-3 sm:mb-4">
          Premium Custom Poker Chips
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4 sm:mb-6">
          Elevate Your<br />
          Game with<br />
          Poker Face
        </h1>
        <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
          Bespoke casino-quality chips with your custom branding. Perfect for high-stakes games and exclusive Vegas events.
        </p>
        <div className="flex items-center gap-3 sm:gap-4">
          <button className="bg-poker-gold-light text-poker-dark text-xs sm:text-sm font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full hover:bg-poker-gold transition-colors shadow-lg">
            Customize Now
          </button>
          <button className="flex items-center gap-2 text-gray-300 text-xs sm:text-sm font-medium hover:text-poker-gold-light transition-colors">
            <Sparkles size={14} className="text-poker-gold-light" />
            View Gallery
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
