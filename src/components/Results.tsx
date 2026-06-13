import { useEffect, useRef, useState } from 'react'

const results = [
  { number: 250, prefix: '+', suffix: '%', label: 'Engagement Increase', context: 'Brand Campaign' },
  { number: 500, prefix: '', suffix: 'K+', label: 'Audience Reach', context: 'Event Coverage' },
  { number: 3, prefix: '', suffix: 'M+', label: 'Views Generated', context: 'Product Launch' },
  { number: 180, prefix: '+', suffix: '%', label: 'Growth Rate', context: 'Social Campaign' },
]

function AnimatedCounter({ target, prefix, suffix, active }: { target: number; prefix: string; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = 0
    const duration = 2000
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

  return <span>{prefix}{count}{suffix}</span>
}

export default function Results() {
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
            const cards = entry.target.querySelectorAll('.result-card')
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0)'
              }, i * 150)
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
    <section className="section results" id="results" ref={sectionRef}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <span className="eyebrow reveal">✦ Act VIII — Impact</span>
          <h2 className="reveal">
            Results That{' '}
            <span className="headline-accent">Matter.</span>
          </h2>
        </div>

        <div className="results-grid">
          {results.map((r, i) => (
            <div
              key={r.label}
              className="result-card"
              style={{
                opacity: 0,
                transform: 'translateY(50px)',
                transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)`,
                transitionDelay: `${i * 0.15}s`,
              }}
            >
              <div className="result-number">
                <AnimatedCounter target={r.number} prefix={r.prefix} suffix={r.suffix} active={active} />
              </div>
              <div className="result-label">{r.label}</div>
              <div className="result-context">{r.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
