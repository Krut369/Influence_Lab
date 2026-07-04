import { useState, useEffect, useRef } from 'react'

export default function Showreel() {
  const [active, setActive] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal')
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

  return (
    <section className="section showreel" id="showreel" ref={sectionRef}>
      <div className="container">
        <div className="showreel-content">
          <span className="eyebrow reveal">✦ Act VI — Showreel</span>
          <h2 className="reveal">
            See What We Create.
          </h2>
          <p className="reveal" style={{ margin: '0 auto', color: 'rgba(255,255,255,0.5)', marginTop: 'var(--space-md)' }}>
            A curated selection of our finest work — commercials, events, drone sequences, and more.
          </p>
        </div>

        <div className={`showreel-player reveal ${active ? 'active' : ''}`}>
          <div className="showreel-letterbar showreel-letterbar-top" />
          <div className="showreel-letterbar showreel-letterbar-bottom" />
          <div className="showreel-overlay" onClick={() => setActive(!active)}>
            <div className="showreel-play-btn">
              <div className="showreel-play-icon" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
