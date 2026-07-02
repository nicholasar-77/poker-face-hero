import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [menuOpen])

  return (
    <div className="min-h-screen bg-poker-black" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navigation menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
    </div>
  )
}

export default App
