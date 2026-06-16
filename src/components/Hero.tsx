import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // GSAP Timeline for the entrance animations
    const tl = gsap.timeline({ delay: 0.2 })

    // 1. Reveal words of heading staggeredly
    tl.to('.hero-word-inner', {
      y: 0,
      duration: 1.0,
      ease: 'power4.out',
      stagger: 0.06,
    })

    // 2. Fade in and slide up sub-text and CTA buttons with a 0.5s delay
    tl.fromTo('.hero-sub',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.5
    )

    tl.fromTo('.hero-actions',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.6
    )

    // 3. Cascade stats cards
    tl.fromTo('.hero-stat',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        onComplete: () => {
          // Add class to trigger CSS float
          document.querySelectorAll('.hero-stat').forEach(el => el.classList.add('animate-in'))
        }
      },
      0.8
    )
  }, [])

  const wordsLine1 = "Crafting Visual Stories".split(" ")
  const wordsLine2 = "That Move People.".split(" ")

  const stats = [
    { number: '100+', label: 'Projects Delivered' },
    { number: '50+', label: 'Happy Clients' },
    { number: '10M+', label: 'Views Generated' },
    { number: '5+', label: 'Years Experience' },
  ]

  return (
    <section className="hero" ref={sectionRef} id="hero">
      {/* Background layers */}
      <div className="hero-bg">
        <video
          src="/videographer-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.45,
            zIndex: 0,
          }}
        />
        <div className="hero-bg-gradient" style={{ zIndex: 1 }} />
        <div className="hero-grid" style={{ zIndex: 2 }} />
        <div className="hero-orb hero-orb-1" style={{ zIndex: 3 }} />
        <div className="hero-orb hero-orb-2" style={{ zIndex: 3 }} />
        <div className="hero-orb hero-orb-3" style={{ zIndex: 3 }} />
      </div>

      <div className="container hero-content">
        <span className="eyebrow">✦ Where Stories Become Influence</span>

        <div className="hero-headline">
          <h1>
            <span className="hero-line">
              {wordsLine1.map((word, idx) => (
                <span key={idx} className="hero-word-mask" style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.25em' }}>
                  <span className="hero-word-inner" style={{ display: 'inline-block', transform: 'translateY(100%)' }}>
                    {word}
                  </span>
                </span>
              ))}
            </span>
            <span className="hero-line">
              {wordsLine2.map((word, idx) => (
                <span key={idx} className="hero-word-mask" style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.25em' }}>
                  <span className="hero-word-inner headline-accent" style={{ display: 'inline-block', transform: 'translateY(100%)' }}>
                    {word}
                  </span>
                </span>
              ))}
            </span>
          </h1>
        </div>

        <p className="hero-sub" style={{ opacity: 0 }}>
          From cinematic films and live broadcasts to photography, design, and digital
          storytelling — we transform ideas into unforgettable experiences.
        </p>

        <div className="hero-actions" style={{ opacity: 0 }}>
          <a href="#work" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View Our Work
          </a>
          <a href="#contact" className="btn btn-glass" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Start Your Project
          </a>
        </div>

        <div className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero-stat" style={{ opacity: 0 }}>
              <div className="hero-stat-number">{stat.number}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}
