import { useEffect, useRef } from 'react'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Staggered entrance animation
    const timer1 = setTimeout(() => {
      line1Ref.current?.classList.add('animate-in')
    }, 300)

    const timer2 = setTimeout(() => {
      line2Ref.current?.classList.add('animate-in')
    }, 600)

    const timer3 = setTimeout(() => {
      subRef.current?.classList.add('animate-in')
    }, 800)

    const timer4 = setTimeout(() => {
      actionsRef.current?.classList.add('animate-in')
    }, 1000)

    const timer5 = setTimeout(() => {
      const stats = statsRef.current?.querySelectorAll('.hero-stat')
      stats?.forEach((stat, i) => {
        setTimeout(() => stat.classList.add('animate-in'), i * 150)
      })
    }, 1200)

    return () => {
      clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3)
      clearTimeout(timer4); clearTimeout(timer5)
    }
  }, [])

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
        <div className="hero-bg-gradient" />
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="container hero-content">
        <span className="eyebrow">✦ Where Stories Become Influence</span>

        <div className="hero-headline">
          <h1>
            <span className="hero-line">
              <span className="hero-line-inner" ref={line1Ref}>
                Crafting Visual Stories
              </span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner headline-accent" ref={line2Ref}>
                That Move People.
              </span>
            </span>
          </h1>
        </div>

        <p className="hero-sub" ref={subRef}>
          From cinematic films and live broadcasts to photography, design, and digital 
          storytelling — we transform ideas into unforgettable experiences.
        </p>

        <div className="hero-actions" ref={actionsRef}>
          <a href="#work" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View Our Work
          </a>
          <a href="#contact" className="btn btn-glass" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Start Your Project
          </a>
        </div>

        <div className="hero-stats" ref={statsRef}>
          {stats.map((stat) => (
            <div key={stat.label} className="hero-stat" style={{ animationDelay: `${Math.random() * 2}s` }}>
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
