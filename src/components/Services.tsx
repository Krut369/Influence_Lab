import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Cinematic Video Editing',
    items: ['Hollywood-Grade Post Production', 'Color Grading & Sound Design', 'Narrative Storytelling'],
    emoji: '🎬',
    bg: 'var(--card-cream)',
  },
  {
    title: 'Film & Commercial Production',
    items: ['Brand Commercials', 'Corporate Films', 'Documentaries & Short Films'],
    emoji: '🎥',
    bg: 'var(--card-blue)',
  },
  {
    title: 'Photography',
    items: ['Editorial & Commercial Shoots', 'Event Photography', 'Product & Lifestyle'],
    emoji: '📸',
    bg: 'var(--card-pink)',
  },
  {
    title: 'Live Broadcasting',
    items: ['Multi-Camera Live Streaming', 'Virtual Events & Conferences', 'Real-Time Graphics Overlay'],
    emoji: '📡',
    bg: 'var(--card-green)',
  },
  {
    title: 'Drone Cinematography',
    items: ['Aerial Video & Photography', 'FPV Cinematic Sequences', 'Real Estate & Construction'],
    emoji: '🚁',
    bg: 'var(--card-yellow)',
  },
  {
    title: 'Motion Graphics',
    items: ['Animated Explainer Videos', 'Product Demos', 'Title Sequences & VFX'],
    emoji: '✨',
    bg: 'var(--card-purple)',
  },
  {
    title: 'Branding & Design',
    items: ['Visual Identity Systems', 'Brand Guidelines & Strategy', 'Packaging & Print Design'],
    emoji: '🎨',
    bg: 'var(--card-orange)',
  },
  {
    title: 'Social Media Content',
    items: ['Reels & Stories Production', 'Platform-Optimized Content', 'Viral Campaign Strategy'],
    emoji: '📱',
    bg: 'var(--card-teal)',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]

    cards.forEach((card, i) => {
      // Each card scales down and fades slightly as the NEXT card scrolls over it
      if (i < cards.length - 1) {
        ScrollTrigger.create({
          trigger: cards[i + 1],
          start: 'top bottom',
          end: 'top 15%',
          scrub: 0.5,
          onUpdate: (self) => {
            const progress = self.progress
            const scale = 1 - (progress * 0.05)
            const brightness = 1 - (progress * 0.15)
            card.style.transform = `scale(${scale})`
            card.style.filter = `brightness(${brightness})`
          }
        })
      }
    })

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

    if (sectionRef.current) {
      const header = sectionRef.current.querySelector('.services-stack-header')
      if (header) observer.observe(header)
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
      observer.disconnect()
    }
  }, [])

  return (
    <section className="services-stack-section" id="services" ref={sectionRef}>
      {/* Header */}
      <div className="container services-stack-header">
        <span className="eyebrow reveal">✦ Act IV — What We Do</span>
        <h2 className="reveal">
          Everything Your Brand Needs{' '}
          <span className="headline-accent">To Be Seen.</span>
        </h2>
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
              style={{ backgroundColor: service.bg }}
            >
              <div className="services-stack-card-inner">
                <div className="services-stack-card-content">
                  <span className="services-stack-card-number">0{i + 1}</span>
                  <h3 className="services-stack-card-title">{service.title}</h3>
                  <ul className="services-stack-card-list">
                    {service.items.map((item) => (
                      <li key={item}>– {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="services-stack-card-visual">
                  <div className="services-stack-card-illustration">
                    <span className="services-stack-card-emoji">{service.emoji}</span>
                    <div className="services-stack-card-ring services-stack-card-ring--1" />
                    <div className="services-stack-card-ring services-stack-card-ring--2" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
