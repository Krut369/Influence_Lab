import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Cinematic Video Editing',
    items: ['Hollywood-Grade Post Production', 'Color Grading & Sound Design', 'Narrative Storytelling'],
    emoji: '🎬',
    bg: '#FDF8EC',
  },
  {
    title: 'Film & Commercial Production',
    items: ['Brand Commercials', 'Corporate Films', 'Documentaries & Short Films'],
    emoji: '🎥',
    bg: '#F0F4FF',
  },
  {
    title: 'Photography',
    items: ['Editorial & Commercial Shoots', 'Event Photography', 'Product & Lifestyle'],
    emoji: '📸',
    bg: '#FDF2F8',
  },
  {
    title: 'Live Broadcasting',
    items: ['Multi-Camera Live Streaming', 'Virtual Events & Conferences', 'Real-Time Graphics Overlay'],
    emoji: '📡',
    bg: '#ECFDF5',
  },
  {
    title: 'Drone Cinematography',
    items: ['Aerial Video & Photography', 'FPV Cinematic Sequences', 'Real Estate & Construction'],
    emoji: '🚁',
    bg: '#FEF9C3',
  },
  {
    title: 'Motion Graphics',
    items: ['Animated Explainer Videos', 'Product Demos', 'Title Sequences & VFX'],
    emoji: '✨',
    bg: '#F5F3FF',
  },
  {
    title: 'Branding & Design',
    items: ['Visual Identity Systems', 'Brand Guidelines & Strategy', 'Packaging & Print Design'],
    emoji: '🎨',
    bg: '#FFF7ED',
  },
  {
    title: 'Social Media Content',
    items: ['Reels & Stories Production', 'Platform-Optimized Content', 'Viral Campaign Strategy'],
    emoji: '📱',
    bg: '#F0FDFA',
  },
  {
    title: 'Digital Marketing',
    items: ['Search Engine Optimization (SEO)', 'Social Media Campaigns (SMM)', 'Performance & PPC Marketing'],
    emoji: '📈',
    bg: '#FFFBEB',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]

    // Staggered entrance animation on scroll-in
    gsap.fromTo(cards.map(c => c.querySelector('.services-stack-card')),
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-stack-section',
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    )

    cards.forEach((card, i) => {
      // Each card dims slightly as the NEXT card scrolls over it, keeping horizontal width aligned
      if (i < cards.length - 1) {
        ScrollTrigger.create({
          trigger: cards[i + 1],
          start: 'top bottom',
          end: 'top 15%',
          scrub: 0.5,
          onUpdate: (self) => {
            const progress = self.progress
            const brightness = 1 - (progress * 0.18)
            const cardInner = card.querySelector('.services-stack-card') as HTMLDivElement
            if (cardInner) {
              cardInner.style.filter = `brightness(${brightness})`
            }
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

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    gsap.to(card, {
      scale: 1.02,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto'
    })
    const emoji = card.querySelector('.services-stack-card-emoji')
    if (emoji) {
      gsap.to(emoji, {
        y: -10,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        overwrite: 'auto'
      })
    }
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    gsap.to(card, {
      scale: 1,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto'
    })
    const emoji = card.querySelector('.services-stack-card-emoji')
    if (emoji) {
      gsap.killTweensOf(emoji)
      gsap.to(emoji, {
        y: 0,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto'
      })
    }
  }

  return (
    <section className="services-stack-section" id="services" ref={sectionRef}>
      {/* Header */}
      <div className="container services-stack-header">
        <span className="eyebrow reveal">✦ Act IV — What We Do</span>
        <h2 className="reveal">
          Everything Your Brand Needs{' '}
          <span className="headline-accent">To Be Seen.</span>
        </h2>
        <br />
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
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="services-stack-card-inner">
                <div className="services-stack-card-content">
                  <span className="services-stack-card-number">
                    {i + 1 < 10 ? `0${i + 1}` : i + 1}
                  </span>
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
