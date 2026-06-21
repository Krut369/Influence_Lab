import { useEffect, useRef } from 'react'

export default function FinalCTA() {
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
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const section = e.currentTarget
    const rect = section.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    section.style.setProperty('--mouse-x', `${x}px`)
    section.style.setProperty('--mouse-y', `${y}px`)

    const shineWord = section.querySelector('.shine-word') as HTMLElement | null
    if (shineWord) {
      const wordRect = shineWord.getBoundingClientRect()
      const wordX = e.clientX - wordRect.left
      const wordY = e.clientY - wordRect.top
      shineWord.style.setProperty('--shine-x', `${wordX}px`)
      shineWord.style.setProperty('--shine-y', `${wordY}px`)
    }
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const section = e.currentTarget
    section.style.setProperty('--mouse-x', `-1000px`)
    section.style.setProperty('--mouse-y', `-1000px`)
    const shineWord = section.querySelector('.shine-word') as HTMLElement | null
    if (shineWord) {
      shineWord.style.setProperty('--shine-x', `-1000px`)
      shineWord.style.setProperty('--shine-y', `-1000px`)
    }
  }

  return (
    <section
      className="final-cta"
      id="contact"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="final-cta-spotlight" />
      <div className="final-cta-bg">
        <div className="final-cta-gradient" />
      </div>

      {/* Film strip end decoration */}
      <div className="final-cta-filmstrip">
        <div className="filmstrip-hole" />
        <div className="filmstrip-hole" />
        <div className="filmstrip-hole" />
      </div>

      <div className="container final-cta-content">
        <h2 className="reveal">
          Ready To Create Something{' '}
          <span className="headline-accent shine-word">Unforgettable?</span>
        </h2>
        <p className="reveal">
          Let's collaborate to tell your brand's story in the most powerful,
          visually stunning way possible.
        </p>
        <div className="reveal" style={{ marginTop: 'var(--space-xl)' }}>
          <a
            href="#"
            className="btn btn-white btn-breathing-pulse"
            onClick={(e) => {
              e.preventDefault()
              window.dispatchEvent(new CustomEvent('open-consultation'))
            }}
          >
            Book A Consultation
          </a>
        </div>

        <div className="final-cta-credits reveal">
          <span>A Production by</span>
          <span className="final-cta-credits-name">INFLUENCE LAB</span>
        </div>
      </div>
    </section>
  )
}
