import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Cinematic Video Editing',
    items: ['Hollywood-Grade Post Production', 'Color Grading & Sound Design', 'Narrative Storytelling'],
    accent: '#D6C6A7',
    iconBg: 'rgba(214, 198, 167, 0.12)',
    numColor: '#B08968',
  },
  {
    title: 'Film & Commercial Production',
    items: ['Brand Commercials', 'Corporate Films', 'Documentaries & Short Films'],
    accent: '#B08968',
    iconBg: 'rgba(176, 137, 104, 0.12)',
    numColor: '#7A5C3E',
  },
  {
    title: 'Photography',
    items: ['Editorial & Commercial Shoots', 'Event Photography', 'Product & Lifestyle'],
    accent: '#7A5C3E',
    iconBg: 'rgba(122, 92, 62, 0.12)',
    numColor: '#D6C6A7',
  },
  {
    title: 'Live Broadcasting',
    items: ['Multi-Camera Live Streaming', 'Virtual Events & Conferences', 'Real-Time Graphics Overlay'],
    accent: '#D6C6A7',
    iconBg: 'rgba(214, 198, 167, 0.12)',
    numColor: '#B08968',
  },
  {
    title: 'Drone Cinematography',
    items: ['Aerial Video & Photography', 'FPV Cinematic Sequences', 'Real Estate & Construction'],
    accent: '#B08968',
    iconBg: 'rgba(176, 137, 104, 0.12)',
    numColor: '#7A5C3E',
  },
  {
    title: 'Motion Graphics',
    items: ['Animated Explainer Videos', 'Product Demos', 'Title Sequences & VFX'],
    accent: '#7A5C3E',
    iconBg: 'rgba(122, 92, 62, 0.12)',
    numColor: '#D6C6A7',
  },
  {
    title: 'Branding & Design',
    items: ['Visual Identity Systems', 'Brand Guidelines & Strategy', 'Packaging & Print Design'],
    accent: '#D6C6A7',
    iconBg: 'rgba(214, 198, 167, 0.12)',
    numColor: '#B08968',
  },
  {
    title: 'Social Media Content',
    items: ['Reels & Stories Production', 'Platform-Optimized Content', 'Viral Campaign Strategy'],
    accent: '#B08968',
    iconBg: 'rgba(176, 137, 104, 0.12)',
    numColor: '#7A5C3E',
  },
  {
    title: 'Digital Marketing',
    items: ['Search Engine Optimization (SEO)', 'Social Media Campaigns (SMM)', 'Performance & PPC Marketing'],
    accent: '#7A5C3E',
    iconBg: 'rgba(122, 92, 62, 0.12)',
    numColor: '#D6C6A7',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const [playingServiceIndex, setPlayingServiceIndex] = useState<number | null>(null)

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]

    const ctx = gsap.context(() => {
      // Staggered entrance animation on scroll-in: cards slide up with dynamic rotations (assembling deck)
      gsap.fromTo(cards.map(c => c.querySelector('.services-stack-card')),
        { 
          opacity: 0, 
          y: 100, 
          rotation: () => (Math.random() - 0.5) * 8 
        },
        {
          opacity: 1,
          y: 0,
          rotation: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'y,rotation,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      )

      cards.forEach((card, i) => {
        const cardInner = card.querySelector('.services-stack-card') as HTMLDivElement
        if (cardInner) {
          cardInner.style.transformOrigin = 'top center'
        }

        // Each card scales down slightly as the NEXT card scrolls over it
        if (i < cards.length - 1) {
          gsap.to(cardInner, {
            scale: 0.96,
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top 15%',
              scrub: true,
            }
          })
        }
      })
    }, sectionRef)

    // Reveal header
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
    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    // Calculate normalized rotation values
    const tiltX = (y - centerY) / centerY * -6 // pitch
    const tiltY = (x - centerX) / centerX * 6 // yaw
    
    gsap.to(card, {
      rotateX: tiltX,
      rotateY: tiltY,
      transformPerspective: 1000,
      ease: 'power2.out',
      duration: 0.3
    })
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    gsap.to(card, {
      scale: 1.01,
      y: -10,
      boxShadow: '0 24px 48px rgba(122, 92, 62, 0.15)',
      borderColor: 'var(--card-accent)',
      duration: 0.4,
      ease: 'power2.out'
    })
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      y: 0,
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
      borderColor: '#e2e8f0',
      duration: 0.6,
      ease: 'power2.out'
    })
  }

  return (
    <section className="services-stack-section" id="services" ref={sectionRef}>
      {/* Header */}
      <div className="container services-stack-header">
        <div className="services-eyebrow-container reveal">
          <div className="services-eyebrow-line" />
          <span className="services-eyebrow-text">✦ OUR SERVICES ✦</span>
          <div className="services-eyebrow-line" />
        </div>
        <h2 className="reveal">
          Everything Your Brand Needs
          <span className="headline-accent">To Be Seen.</span>
        </h2>
        <div className="services-divider-container reveal">
          <div className="services-eyebrow-line" />
          <span className="services-divider-diamond">✦</span>
          <div className="services-eyebrow-line" />
        </div>
      </div>

      {/* Stacking cards */}
      <div className="services-stack-container">
        {services.map((service, i) => (
          <div
            key={service.title}
            className="services-stack-card-wrap"
            style={{ '--card-index': i } as React.CSSProperties}
            ref={(el) => { cardsRef.current[i] = el }}
          >
            <div
              className="services-stack-card"
              style={{
                '--card-accent': service.accent,
                '--card-icon-bg': service.iconBg,
                '--card-num-color': service.numColor,
              } as React.CSSProperties}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={handleMouseMove}
            >
              <div className="services-stack-card-inner">
                <div className="services-stack-card-content">
                  <span className="services-stack-card-number">
                    {i + 1 < 10 ? `0${i + 1}` : i + 1}
                  </span>
                  <h3 className="services-stack-card-title">{service.title}</h3>
                  <ul className="services-stack-card-list">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="services-stack-card-visual">
                  <div className="services-video-box">
                    {playingServiceIndex === i ? (
                      <iframe
                        className="services-video-iframe"
                        src="https://www.youtube.com/embed/qWbSN7shtM4?autoplay=1&mute=0&rel=0"
                        title={service.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    ) : (
                      <>
                        <img
                          className="services-video-thumbnail"
                          src="https://img.youtube.com/vi/qWbSN7shtM4/maxresdefault.jpg"
                          alt={service.title}
                          loading="lazy"
                        />
                        <button
                          className="services-video-play-btn"
                          onClick={() => setPlayingServiceIndex(i)}
                          aria-label="Play video"
                        >
                          <div className="services-play-icon-wrap">
                            <svg viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Centered CTA line */}
      <div className="services-footer-cta reveal" style={{ textAlign: 'center', marginTop: '5rem' }}>
        <a
          href="#contact"
          className="btn btn-outline hero-cta-magnetic"
          onClick={(e) => {
            e.preventDefault()
            document
              .querySelector('#contact')
              ?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <span className="btn-text">Ready to start? Let's talk</span>
          <span className="btn-arrow">→</span>
        </a>
      </div>
    </section>
  )
}
