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
              setTimeout(() => el.classList.add('revealed'), i * 150)
            })
          }
        })
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="final-cta" id="contact" ref={sectionRef}>
      <div className="final-cta-bg" />
      <div className="final-cta-orbs">
        <div className="final-cta-orb final-cta-orb-1" />
        <div className="final-cta-orb final-cta-orb-2" />
      </div>

      <div className="final-cta-content">
        <span className="eyebrow reveal" style={{ color: 'var(--accent)' }}>✦ Act XII — Let's Create</span>
        <h2 className="reveal">
          Ready To Create Something{' '}
          <span className="headline-accent">Extraordinary?</span>
        </h2>
        <p className="reveal">
          Let's transform your vision into content people remember.
        </p>
        <div className="final-cta-actions reveal">
          <a href="#" className="btn btn-white">
            Book A Consultation
          </a>
          <a href="#" className="btn btn-ghost">
            Get A Quote
          </a>
          <a href="#" className="btn btn-whatsapp">
            💬 WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  )
}
