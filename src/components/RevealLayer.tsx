interface RevealLayerProps {
  bgImage: string | null
}

const SPOTLIGHT_R = 260

// A CSS radial mask that follows the --spot-x / --spot-y variables set by Hero.
// The browser composites it on the GPU; no canvas redraws or image encoding per frame.
const mask = `radial-gradient(circle ${SPOTLIGHT_R}px at var(--spot-x, 50%) var(--spot-y, 50%), #000 0%, #000 40%, rgba(0,0,0,0.75) 60%, rgba(0,0,0,0.4) 75%, rgba(0,0,0,0.12) 88%, transparent 100%)`

const RevealLayer = ({ bgImage }: RevealLayerProps) => {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 z-10 pointer-events-none bg-center bg-cover bg-no-repeat ${bgImage ? '' : 'scene-custom'}`}
      style={{
        backgroundImage: bgImage ? `url('${bgImage}')` : undefined,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  )
}

export default RevealLayer
