import { useEffect, useRef } from 'react'

interface RevealLayerProps {
  cursorPos: { x: number; y: number }
  bgImage: string
}

const SPOTLIGHT_R = 260

const RevealLayer = ({ cursorPos, bgImage }: RevealLayerProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const maskDivRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    const animate = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Create radial gradient
      const gradient = ctx.createRadialGradient(
        cursorPos.x,
        cursorPos.y,
        0,
        cursorPos.x,
        cursorPos.y,
        SPOTLIGHT_R
      )

      gradient.addColorStop(0, 'rgba(255,255,255,1)')
      gradient.addColorStop(0.4, 'rgba(255,255,255,1)')
      gradient.addColorStop(0.6, 'rgba(255,255,255,0.75)')
      gradient.addColorStop(0.75, 'rgba(255,255,255,0.4)')
      gradient.addColorStop(0.88, 'rgba(255,255,255,0.12)')
      gradient.addColorStop(1, 'rgba(255,255,255,0)')

      // Draw circle with gradient
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(cursorPos.x, cursorPos.y, SPOTLIGHT_R, 0, Math.PI * 2)
      ctx.fill()

      // Apply mask to div
      if (maskDivRef.current) {
        const maskImage = canvas.toDataURL()
        maskDivRef.current.style.maskImage = `url(${maskImage})`
        maskDivRef.current.style.webkitMaskImage = `url(${maskImage})`
        maskDivRef.current.style.maskSize = '100% 100%'
        maskDivRef.current.style.webkitMaskSize = '100% 100%'
      }
    }

    const frameId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(frameId)
    }
  }, [cursorPos])

  return (
    <>
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <div
        ref={maskDivRef}
        className="absolute inset-0 z-30 pointer-events-none"
        style={{
          backgroundImage: `url('${bgImage}')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          width: '100%',
          height: '100%',
        }}
      />
    </>
  )
}

export default RevealLayer
