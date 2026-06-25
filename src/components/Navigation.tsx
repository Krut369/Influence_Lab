import { useState, useEffect } from 'react'
import { FaInstagram, FaYoutube, FaXTwitter, FaLinkedinIn, FaFacebookF } from 'react-icons/fa6'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const socials = [
    { name: 'Instagram', icon: <FaInstagram size={24} /> },
    { name: 'YouTube', icon: <FaYoutube size={24} /> },
    { name: 'Twitter', icon: <FaXTwitter size={24} /> },
    { name: 'LinkedIn', icon: <FaLinkedinIn size={24} /> },
    { name: 'Facebook', icon: <FaFacebookF size={24} /> },
  ]

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services We Offer', href: '#services' },
    { label: 'Our Work', href: '#work' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`} id="nav">
        <div className="container-wide nav-inner">
          <a href="#" className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src="/logo.png" alt="Influence Lab" className="nav-logo-img" />
          </a>

          <div className="nav-right">
            <a
              href="#contact"
              className="btn btn-primary nav-cta-btn"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
            >
              Contact Us
            </a>
            <button
              className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* Fullscreen overlay menu */}
      <div className={`nav-overlay ${menuOpen ? 'open' : ''}`}>
        <div className="nav-overlay-bg" />
        <div className="nav-overlay-content">
          <div className="nav-overlay-links">
            <div className="nav-overlay-line" />
            <div className="nav-overlay-links-list">
              {navLinks.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="nav-overlay-link"
                  style={{ transitionDelay: menuOpen ? `${0.1 + i * 0.06}s` : '0s' }}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="nav-overlay-socials">
            {socials.map((s) => (
              <a key={s.name} href="#" className="nav-overlay-social" aria-label={s.name}>{s.icon}</a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
