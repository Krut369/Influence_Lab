import { useEffect, useRef } from 'react'

const btsItems = [
  { label: 'On Set — Commercial Shoot', gradient: 'linear-gradient(135deg, #92400E, #D97706)' },
  { label: 'Drone Operations', gradient: 'linear-gradient(135deg, #78350F, #F59E0B)' },
  { label: 'Live Broadcast Control Room', gradient: 'linear-gradient(135deg, #1C1917, #44403C)' },
  { label: 'Post Production Suite', gradient: 'linear-gradient(135deg, #365314, #84CC16)' },
  { label: 'Photography Session', gradient: 'linear-gradient(135deg, #9A3412, #FB923C)' },
]

export default function BehindTheScenes() {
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
            const items = entry.target.querySelectorAll('.bts-item')
            items.forEach((item, i) => {
              setTimeout(() => {
                (item as HTMLElement).style.opacity = '1';
                (item as HTMLElement).style.transform = 'rotate(0deg) scale(1)'
              }, i * 120)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section bts" id="bts" ref={sectionRef}>
      <div className="container">
        <span className="eyebrow reveal">✦ Act XI — Behind The Scenes</span>
        <h2 className="reveal" style={{ marginBottom: 'var(--space-md)' }}>
          Creativity Happens{' '}
          <span className="headline-accent">Behind The Camera.</span>
        </h2>
        <p className="reveal">
          A glimpse into our world — the studios, the gear, the people who make the magic happen.
        </p>

        <div className="bts-grid">
          {btsItems.map((item, i) => (
            <div
              key={item.label}
              className="bts-item"
              style={{
                opacity: 0,
                transform: `rotate(${(Math.random() - 0.5) * 4}deg) scale(0.95)`,
                transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <div
                className="bts-image"
                style={{
                  background: item.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: '3rem', opacity: 0.3 }}>
                  {['🎥', '🚁', '📡', '🖥️', '📸'][i]}
                </span>
              </div>
              <div className="bts-overlay">
                <span className="bts-label">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
