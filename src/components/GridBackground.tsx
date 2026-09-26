// Gold grid that drifts with the cursor via the --grid-x / --grid-y variables set by Hero
const GridBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-[5] pointer-events-none"
      style={{
        opacity: 0.08,
        backgroundImage:
          'linear-gradient(to right, #d4af37 0.6px, transparent 0.6px), linear-gradient(to bottom, #d4af37 0.6px, transparent 0.6px)',
        backgroundSize: '48px 48px',
        backgroundPosition: 'var(--grid-x, 0px) var(--grid-y, 0px)',
      }}
    />
  )
}

export default GridBackground
