import React, { useEffect, useRef, useState } from 'react'

const counters = [
  { number: 100, suffix: '+', label: 'Projects Delivered' },
  { number: 50, suffix: '+', label: 'Happy Clients' },
  { number: 10, suffix: 'M+', label: 'Views Generated' },
  { number: 5, suffix: '+', label: 'Years Experience' },
  { number: 95, suffix: '%', label: 'Client Retention' },
]

function AnimCounter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = 0
    const duration = 2500
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [active, target])

  return <span>{count}{suffix}</span>
}

export default function WhyTrustUs() {
  const [active, setActive] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(true)
            const reveals = entry.target.querySelectorAll('.reveal')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 100)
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
    <section className="section trust-section" id="trust-section" ref={sectionRef}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <span className="eyebrow reveal">✦ Act IX — Scale</span>
          <h2 className="reveal">
            Why Brands{' '}
            <span className="headline-accent">Trust Us.</span>
          </h2>
        </div>

        <div className="trust-counters">
          {counters.map((c, i) => (
            <React.Fragment key={c.label}>
              <div className="trust-counter">
                <div className="trust-counter-number">
                  <AnimCounter target={c.number} suffix={c.suffix} active={active} />
                </div>
                <div className="trust-counter-label">{c.label}</div>
              </div>
              {i < counters.length - 1 && <div className="trust-divider" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
