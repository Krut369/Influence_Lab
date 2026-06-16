import { useEffect, useRef } from 'react'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 100)
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const features = [
    { icon: '🎬', label: 'Cinematic Quality' },
    { icon: '📡', label: 'Live Broadcasting' },
    { icon: '📸', label: 'Photography' },
    { icon: '✨', label: 'Brand Strategy' },
    { icon: '🚀', label: 'Digital-First' },
    { icon: '🎯', label: 'Results-Driven' },
  ]

  return (
    <section className="section about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrap reveal-left">
            <video
              className="about-image"
              src="/All Scenes Optimized.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />
            <div className="about-image-overlay" />
            <div className="about-image-float">
              <div className="hero-stat-number">5+</div>
              <div className="hero-stat-label">Years of Excellence</div>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow reveal">✦ Act III — Our Story</span>
            <h2 className="reveal" style={{ marginBottom: 'var(--space-xl)' }}>
              We Don't Just Create Content.{' '}
              <span className="headline-accent">We Create Impact.</span>
            </h2>
            <div className="about-text">
              <p className="reveal">
                Influence Lab is a premium visual storytelling and media production company.
                We believe in the power of visual narratives to transform brands, inspire audiences,
                and create lasting impact.
              </p>
              <p className="reveal">
                From cinematic films and live broadcasts to photography, design, and digital
                storytelling — every project is crafted with intention, precision, and creative
                excellence. We are the team behind campaigns that move people.
              </p>
            </div>
            <div className="about-features reveal">
              {features.map((f) => (
                <div key={f.label} className="about-feature">
                  <span className="about-feature-icon">{f.icon}</span>
                  {f.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
