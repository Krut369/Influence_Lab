import { useState, useEffect } from 'react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`} id="nav">
      <div className="container-wide nav-inner">
        <a
          href="#"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <span className="nav-logo-dot" />
          INFLUENCE LAB
        </a>

        <div className="nav-right">
          <a
            href="#contact"
            className="btn btn-cta nav-cta-btn"
            onClick={(e) => {
              e.preventDefault()
              document
                .querySelector('#contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  )
}
