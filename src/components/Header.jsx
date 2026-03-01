import React, { useState } from 'react'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <header className="sticky top-3 z-30 mb-6">
      <div className="flex items-center justify-between gap-3 nav-glass px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className='w-auto h-auto'><img src="src/assests/media/PlainSmile.png" alt="logo"  className='w-10 h-auto object-cover'/></div>
          <div className="leading-tight">
            <div className="text-[0.78rem] tracking-[0.22em] uppercase text-[color:var(--muted-ink)]">Portfolio</div>
            <div className="text-[0.95rem] font-medium text-[color:var(--ink)]">Your Boho Studio</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <button className="nav-link" onClick={() => scrollToSection('hero')}>Intro</button>
          <button className="nav-link" onClick={() => scrollToSection('about')}>About</button>
          <button className="nav-link" onClick={() => scrollToSection('projects')}>Work</button>
          <button className="nav-link" onClick={() => scrollToSection('skills')}>Skills</button>
          <button className="nav-link" onClick={() => scrollToSection('contact')}>Contact</button>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="pill-link desktop-only text-orange-950 border border-orange-950 hover:border-orange-400 hover:text-orange-400">
            Let's talk
            <span className="text-xs">↗</span>
          </a>
          <button 
            onClick={toggleMobileMenu}
            className="mobile-only inline-flex items-center justify-center w-9 h-9 rounded-full border border-[rgba(63,52,42,0.18)] bg-[rgba(253,248,244,0.96)]"
          >
            <div className={`flex flex-col gap-[4px] ham-icon ${mobileMenuOpen ? 'ham-open' : ''}`}>
              <div className="ham-line"></div>
              <div className="ham-line"></div>
              <div className="ham-line"></div>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className={`mobile-only mt-2 rounded-3xl border border-[rgba(63,52,42,0.12)] bg-[rgba(253,248,244,0.96)] shadow-lg px-4 py-3 ${mobileMenuOpen ? 'block' : 'hidden'}`}>
        <nav className="flex flex-col gap-2 text-sm text-[color:var(--muted-ink)]">
          <button className="py-1.5 text-left nav-link" onClick={() => scrollToSection('hero')}>Intro</button>
          <button className="py-1.5 text-left nav-link" onClick={() => scrollToSection('about')}>About</button>
          <button className="py-1.5 text-left nav-link" onClick={() => scrollToSection('projects')}>Work</button>
          <button className="py-1.5 text-left nav-link" onClick={() => scrollToSection('skills')}>Skills</button>
          <button className="py-1.5 text-left nav-link" onClick={() => scrollToSection('contact')}>Contact</button>
        </nav>
      </div>
    </header>
  )
}

export default Header