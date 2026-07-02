import { useRef, useState, useEffect } from 'react'
import { Sparkles } from 'lucide-react'
import RevealLayer from './RevealLayer'
import PokerChip from './PokerChip'
import GridBackground from './GridBackground'

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const mouseRef = useRef({ x: 0, y: 0 })
  const smoothRef = useRef({ x: 0, y: 0 })
  const gridOffsetRef = useRef({ x: 0, y: 0 })
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      // Ease smooth toward mouse
      smoothRef.current.x += (mouseRef.current.x - smoothRef.current.x) * 0.1
      smoothRef.current.y += (mouseRef.current.y - smoothRef.current.y) * 0.1

      // Update cursor position for reveal layer
      setCursorPos({ x: smoothRef.current.x, y: smoothRef.current.y })

      // Compute grid offset
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const cx = (smoothRef.current.x - rect.left) / rect.width - 0.5
        const cy = (smoothRef.current.y - rect.top) / rect.height - 0.5

        gridOffsetRef.current.x += (cx * 16 - gridOffsetRef.current.x) * 0.06
        gridOffsetRef.current.y += (cy * 16 - gridOffsetRef.current.y) * 0.06
      }

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{
        height: '100vh',
        background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)',
      }}
    >
      {/* Grid Background */}
      <GridBackground gridOffset={gridOffsetRef.current} />

      {/* Base Image */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10"
        style={{
          backgroundImage: `url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260512_012043_9764f2d0-5c6e-4faa-94a6-a8253df08c5e.png&w=1280&q=85')`,
        }}
      />

      {/* Poker Chip Centerpiece */}
      <PokerChip cursorPos={cursorPos} />

      {/* Reveal Layer */}
      <RevealLayer
        cursorPos={cursorPos}
        bgImage="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260512_012949_6b24738e-6e5f-4b6f-93d7-5772f4d32285.png&w=1280&q=85"
      />

      {/* Hero Text */}
      <div className="absolute bottom-12 sm:bottom-12 md:bottom-20 left-5 sm:left-8 md:left-12 max-w-[280px] sm:max-w-sm z-50">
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
