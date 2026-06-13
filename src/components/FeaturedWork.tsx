import { useState, useEffect, useRef } from 'react'

const filters = ['All', 'Commercials', 'Brand Campaigns', 'Corporate', 'Events', 'Photography', 'Social']

const portfolioItems = [
  { title: 'Nike Air Max Campaign', category: 'Commercials', color: '#78350F' },
  { title: 'Samsung Galaxy Launch', category: 'Brand Campaigns', color: '#713F12' },
  { title: 'Red Bull Extreme Series', category: 'Events', color: '#7C2D12' },
  { title: 'Adobe Creative Summit', category: 'Corporate', color: '#44403C' },
  { title: 'Spotify Wrapped BTS', category: 'Social', color: '#292524' },
  { title: 'BMW i Series Editorial', category: 'Photography', color: '#1C1917' },
  { title: 'Coca-Cola Summer Vibes', category: 'Commercials', color: '#9A3412' },
  { title: 'Google I/O Broadcast', category: 'Events', color: '#78350F' },
  { title: 'Adidas Originals', category: 'Brand Campaigns', color: '#365314' },
]

const gradients = [
  'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
  'linear-gradient(135deg, #DC2626 0%, #F97316 100%)',
  'linear-gradient(135deg, #EA580C 0%, #FBBF24 100%)',
  'linear-gradient(135deg, #65A30D 0%, #A3E635 100%)',
  'linear-gradient(135deg, #B45309 0%, #FCD34D 100%)',
  'linear-gradient(135deg, #92400E 0%, #F59E0B 100%)',
  'linear-gradient(135deg, #C2410C 0%, #FB923C 100%)',
  'linear-gradient(135deg, #A16207 0%, #FDE68A 100%)',
  'linear-gradient(135deg, #9A3412 0%, #FDBA74 100%)',
]

export default function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState('All')
  const sectionRef = useRef<HTMLElement>(null)

  const filtered = activeFilter === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter)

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

  return (
    <section className="section featured-work" id="work" ref={sectionRef}>
      <div className="container">
        <div className="featured-work-header">
          <div>
            <span className="eyebrow reveal">✦ Act V — Our Work</span>
            <h2 className="reveal">
              Our Work Speaks{' '}
              <span className="headline-accent">Louder Than Words.</span>
            </h2>
          </div>
          <div className="featured-work-filters reveal">
            {filters.map((f) => (
              <button
                key={f}
                className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-grid">
          {filtered.map((item, i) => (
            <div
              key={item.title}
              className="portfolio-item"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div
                className="portfolio-image"
                style={{
                  background: gradients[i % gradients.length],
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{
                  fontSize: '3rem',
                  opacity: 0.3,
                  color: 'white',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="portfolio-overlay">
                <span className="portfolio-category">{item.category}</span>
                <span className="portfolio-title">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
