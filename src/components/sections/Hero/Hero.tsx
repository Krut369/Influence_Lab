import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    // 1. Reveal words of heading staggeredly
    tl.to('.hero-word-inner', {
      y: 0,
      duration: 1.0,
      ease: 'power4.out',
      stagger: 0.06,
    })

    // 2. Fade in sub-text
    tl.fromTo(
      '.hero-sub',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.6
    )

    // 3. Fade in CTA
    tl.fromTo(
      '.hero-actions',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.7
    )

    // 4. Cascade stats
    tl.fromTo(
      '.hero-stat',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        onComplete: () => {
          document
            .querySelectorAll('.hero-stat')
            .forEach((el) => el.classList.add('animate-in'))
        },
      },
      0.9
    )

    // 5. Scroll indicator
    tl.fromTo(
      '.hero-scroll-indicator',
      { opacity: 0 },
      { opacity: 0.5, duration: 0.6 },
      1.2
    )
  }, [])

  const wordsLine1 = 'Where Stories'.split(' ')
  const wordsLine2 = 'Become Influence.'.split(' ')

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
          src="/All Scenes.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="hero-bg-video"
        />
        <div className="hero-bg-overlay" />
        <div className="hero-bg-gradient" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      {/* Letterbox bars */}
      <div className="hero-letterbox hero-letterbox-top" />
      <div className="hero-letterbox hero-letterbox-bottom" />

      <div className="container hero-content">
        <div className="hero-headline">
          <h1>
            <span className="hero-line">
              {wordsLine1.map((word, idx) => (
                <span
                  key={idx}
                  className="hero-word-mask"
                  style={{
                    display: 'inline-block',
                    overflow: 'hidden',
                    marginRight: '0.25em',
                  }}
                >
                  <span
                    className="hero-word-inner"
                    style={{
                      display: 'inline-block',
                      transform: 'translateY(100%)',
                    }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </span>
            <span className="hero-line">
              {wordsLine2.map((word, idx) => (
                <span
                  key={idx}
                  className="hero-word-mask"
                  style={{
                    display: 'inline-block',
                    overflow: 'hidden',
                    marginRight: '0.25em',
                  }}
                >
                  <span
                    className="hero-word-inner headline-accent"
                    style={{
                      display: 'inline-block',
                      transform: 'translateY(100%)',
                    }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </span>
          </h1>
        </div>

        <p className="hero-sub" style={{ opacity: 0 }}>
          We create cinematic content, branding, and digital experiences that
          transform ideas into unforgettable influence.
        </p>

        <div className="hero-actions" style={{ opacity: 0 }}>
          <a
            href="#work"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault()
              document
                .querySelector('#work')
                ?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            View Our Work
          </a>
          <a
            href="#contact"
            className="btn btn-glass hero-btn-glass"
            onClick={(e) => {
              e.preventDefault()
              document
                .querySelector('#contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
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

      <div className="hero-scroll-indicator" style={{ opacity: 0 }}>
        <div className="hero-scroll-camera">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M2 12h3M19 12h3M12 2v3M12 19v3" />
          </svg>
        </div>
        <span>Scroll to explore</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}
