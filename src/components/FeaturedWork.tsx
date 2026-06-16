import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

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
  const gridRef = useRef<HTMLDivElement>(null)

  const filtered = activeFilter === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter)

  useEffect(() => {
    // Header reveal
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

  useEffect(() => {
    const items = gridRef.current?.querySelectorAll('.portfolio-item')
    if (!items || items.length === 0) return

    const width = window.innerWidth

    items.forEach((item, idx) => {
      let startX = 0
      let startY = 0

      if (width > 1024) {
        // 3 columns
        if (idx % 3 === 0) startX = -80
        else if (idx % 3 === 2) startX = 80
        else startY = 80
      } else if (width > 640) {
        // 2 columns
        if (idx % 2 === 0) startX = -80
        else startX = 80
      } else {
        // 1 column
        startY = 50
      }

      gsap.fromTo(item,
        {
          opacity: 0,
          x: startX,
          y: startY
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === gridRef.current || (st.vars.trigger as HTMLElement)?.classList?.contains('portfolio-item')) {
          st.kill()
        }
      })
    }
  }, [activeFilter, filtered])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const number = card.querySelector('.portfolio-number') as HTMLElement
    if (!number) return

    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    const moveX = (x / (rect.width / 2)) * 20
    const moveY = (y / (rect.height / 2)) * 20

    gsap.to(number, {
      x: moveX,
      y: moveY,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto'
    })
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const number = card.querySelector('.portfolio-number') as HTMLElement
    if (number) {
      gsap.to(number, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto'
      })
    }
  }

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

        <div className="portfolio-grid" ref={gridRef}>
          {filtered.map((item, i) => (
            <div
              key={item.title}
              className="portfolio-item"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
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
                <span
                  className="portfolio-number"
                  style={{
                    fontSize: '3rem',
                    opacity: 0.3,
                    color: 'white',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    display: 'inline-block',
                  }}
                >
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
