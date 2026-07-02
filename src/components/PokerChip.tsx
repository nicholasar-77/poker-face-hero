import { useState, useEffect } from 'react'

interface PokerChipProps {
  cursorPos: { x: number; y: number }
}

const PokerChip = ({ cursorPos }: PokerChipProps) => {
  const [isRevealing, setIsRevealing] = useState(false)
  const [chipCenter, setChipCenter] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // Calculate center of hero section
    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
    setChipCenter({ x: centerX, y: centerY })

    // Check if cursor is near chip
    const distance = Math.sqrt(
      Math.pow(cursorPos.x - centerX, 2) + Math.pow(cursorPos.y - centerY, 2)
    )

    // Reveal if cursor is within 300px of chip center
    setIsRevealing(distance < 300)
  }, [cursorPos])

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 200"
        width={320}
        height={320}
        className="drop-shadow-2xl transition-transform duration-500"
        style={{
          filter: isRevealing ? 'drop-shadow(0 0 40px rgba(212, 175, 55, 0.6))' : 'drop-shadow(0 0 20px rgba(0, 0, 0, 0.8))',
        }}
      >
        {/* Outer rim */}
        <circle cx="100" cy="100" r="95" fill="#d4af37" />
        <circle cx="100" cy="100" r="92" fill="#b8860b" />

        {/* Ridged edge effect */}
        <g opacity="0.6">
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i / 24) * Math.PI * 2
            const x1 = 100 + Math.cos(angle) * 92
            const y1 = 100 + Math.sin(angle) * 92
            const x2 = 100 + Math.cos(angle) * 98
            const y2 = 100 + Math.sin(angle) * 98
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8b6914" strokeWidth="1" />
          })}
        </g>

        {/* Main chip body */}
        <circle cx="100" cy="100" r="90" fill="#d4af37" />

        {/* Inner rim */}
        <circle cx="100" cy="100" r="70" fill="#1a1a1a" />
        <circle cx="100" cy="100" r="68" fill="#0f0f0f" />

        {/* Center circle - Logo state */}
        <circle
          cx="100"
          cy="100"
          r="60"
          fill="#111111"
          opacity={isRevealing ? 0.2 : 1}
          className="transition-opacity duration-500"
        />
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fontSize="32"
          fontWeight="bold"
          fill="#d4af37"
          fontFamily="serif"
          opacity={isRevealing ? 0 : 1}
          className="transition-opacity duration-500 pointer-events-none"
        >
          PF
        </text>

        {/* Center circle - Reveal state */}
        <circle
          cx="100"
          cy="100"
          r="60"
          fill="#d4af37"
          opacity={isRevealing ? 1 : 0}
          className="transition-opacity duration-500"
        />
        <text
          x="100"
          y="95"
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#0f0f0f"
          fontFamily="sans-serif"
          opacity={isRevealing ? 1 : 0}
          className="transition-opacity duration-500 pointer-events-none"
        >
          YOUR LOGO
        </text>
        <text
          x="100"
          y="115"
          textAnchor="middle"
          fontSize="12"
          fill="#0f0f0f"
          fontFamily="sans-serif"
          opacity={isRevealing ? 1 : 0}
          className="transition-opacity duration-500 pointer-events-none"
        >
          CUSTOMIZE
        </text>

        {/* Decorative rays */}
        <g opacity="0.3">
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2
            const x1 = 100 + Math.cos(angle) * 65
            const y1 = 100 + Math.sin(angle) * 65
            const x2 = 100 + Math.cos(angle) * 55
            const y2 = 100 + Math.sin(angle) * 55
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d4af37" strokeWidth="1.5" />
          })}
        </g>

        {/* Shine effect */}
        <ellipse cx="75" cy="75" rx="20" ry="15" fill="#ffffff" opacity="0.15" />
      </svg>
    </div>
  )
}

export default PokerChip
