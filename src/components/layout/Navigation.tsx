import { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'WORK', href: '#work' },
  { label: 'PROCESS', href: '#about' },
  { label: 'TESTIMONIALS', href: '#testimonials' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Navigation({ startAnimation = true }: { startAnimation?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)
  const lastScrollY = useRef(0)
  const navRef = useRef<HTMLElement>(null)
  
  // Entrance animation synchronized with launch screen
  useEffect(() => {
    if (!startAnimation) {
      gsap.set(navRef.current, { opacity: 0, y: -30, xPercent: -50 })
      return
    }

    gsap.to(navRef.current, {
      opacity: 1,
      y: 0,
      xPercent: -50,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.5,
    })
  }, [startAnimation])

  // Hide on scroll down, reveal on scroll up
  const handleScroll = useCallback(() => {
    const currentY = window.scrollY
    const delta = currentY - lastScrollY.current

    setScrolled(currentY > 50)

    if (currentY > 200) {
      if (delta > 8) {
        setHidden(true) // scrolling down
      } else if (delta < -5) {
        setHidden(false) // scrolling up
      }
    } else {
      setHidden(false)
    }

    // Calculate scroll progress
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    setScrollProgress(docHeight > 0 ? (currentY / docHeight) * 100 : 0)

    lastScrollY.current = currentY
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // IntersectionObserver for active section tracking
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'services', 'work', 'testimonials', 'contact']
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id)
          }
        },
        { threshold: 0.3, rootMargin: '-20% 0px -60% 0px' }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <>
      {/* Top mask to hide scrolling text above floating navbar capsule */}
      <div className="nav-top-mask" />

      {/* Scroll progress bar */}
      <div className="nav-progress-bar" style={{ width: `${scrollProgress}%` }} />

      <nav
        ref={navRef}
        className={`nav ${scrolled ? 'scrolled' : ''} ${hidden ? 'nav--hidden' : ''}`}
        id="nav"
      >
        <div className="container-wide nav-inner">
          <a
            href="#"
            className="nav-logo"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <span className="nav-logo-square-icon">
              <span className="square-dot" />
            </span>
            INFLUENCE LAB
          </a>

          {/* Section links with active indicator */}
          <div className="nav-links">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '')
              const isActive = activeSection === sectionId
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault()
                    document
                      .querySelector(link.href)
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  {link.label}
                </a>
              )
            })}
          </div>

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
              LET'S TALK <ArrowRight className="cta-arrow-icon" />
            </a>
          </div>
        </div>
      </nav>
    </>
  )
}

