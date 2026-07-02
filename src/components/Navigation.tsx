import { Menu, X, Sparkles } from 'lucide-react'

interface NavigationProps {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
}

const Navigation = ({ menuOpen, setMenuOpen }: NavigationProps) => {
  const navItems = ['Custom Chips', 'Vegas Souvenirs', 'Collections', 'Why Us', 'Contact']

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5 bg-gradient-to-b from-poker-dark to-transparent">
        {/* Logo */}
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#d4af37" strokeWidth="3" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#d4af37" strokeWidth="1.5" opacity="0.6" />
            <circle cx="50" cy="50" r="25" fill="#111111" />
            <text x="50" y="57" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#d4af37" fontFamily="serif">
              PF
            </text>
            <path d="M 30 50 L 70 50 M 50 30 L 50 70" stroke="#d4af37" strokeWidth="1" opacity="0.4" />
          </svg>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-gray-800 bg-opacity-60 backdrop-blur rounded-full px-2 py-1.5 items-center gap-1">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              className={`text-sm font-medium px-4 py-1.5 rounded-full transition-colors ${
                idx === 0
                  ? 'bg-poker-gold-light text-poker-dark'
                  : 'text-gray-300 hover:text-poker-gold-light'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <button className="hidden md:flex bg-poker-gold-light text-poker-dark text-sm font-semibold px-6 py-2.5 rounded-full items-center gap-2 hover:bg-poker-gold transition-colors shadow-lg">
          <Sparkles size={16} />
          Design Your Set
        </button>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-poker-gold-light p-1"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="fixed top-0 left-0 right-0 z-40 bg-poker-dark pt-20 pb-6 px-5 shadow-lg flex flex-col gap-1 md:hidden">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              className="text-gray-200 text-base font-medium py-3 border-b border-gray-700 text-left hover:text-poker-gold-light transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </button>
          ))}
          <button className="mt-6 bg-poker-gold-light text-poker-dark text-sm font-semibold px-6 py-3 rounded-full flex items-center gap-2 justify-center hover:bg-poker-gold transition-colors shadow-lg">
            <Sparkles size={16} />
            Design Your Set
          </button>
        </div>
      )}
    </>
  )
}

export default Navigation
