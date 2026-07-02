interface GridBackgroundProps {
  gridOffset: { x: number; y: number }
}

const GridBackground = ({ gridOffset }: GridBackgroundProps) => {
  return (
    <svg
      className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      style={{ opacity: 0.05 }}
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="grid"
          width="48"
          height="48"
          patternUnits="userSpaceOnUse"
          x={gridOffset.x}
          y={gridOffset.y}
        >
          <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#d4af37" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  )
}

export default GridBackground
