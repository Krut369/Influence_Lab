import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clapperboard, Video, Palette, Volume2, Scissors, Sparkles } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const capabilities = [
  {
    Icon: Clapperboard,
    title: 'Pre-Production',
    description: 'Scripting, storyboarding, location scouting, and creative direction that sets the foundation.',
  },
  {
    Icon: Video,
    title: 'On-Set Production',
    description: 'Multi-camera setups, cinematic lighting, and professional crew delivering Hollywood-quality footage.',
  },
  {
    Icon: Palette,
    title: 'Color Suite',
    description: 'Professional color grading and correction that transforms raw footage into visual masterpieces.',
  },
  {
    Icon: Volume2,
    title: 'Sound Stage',
    description: 'Sound design, scoring, and mixing that adds emotional depth to every frame.',
  },
  {
    Icon: Scissors,
    title: 'Edit Bay',
    description: 'Narrative editing, pacing, and post-production that weaves raw material into compelling stories.',
  },
  {
    Icon: Sparkles,
    title: 'Motion Lab',
    description: 'Motion graphics, VFX, and animation that add the finishing polish to every project.',
  },
]


export default function BehindTheScenes() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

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

    observer.observe(section)

    const ctx = gsap.context(() => {
      // Staggered card reveal
      const cards = section.querySelectorAll('.bts-card')
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  return (
    <section className="act-bts section" id="behind-scenes" ref={sectionRef}>
      <div className="container">
        <div className="bts-header">
          <h2 className="reveal">
            Inside The{' '}
            <span className="headline-accent">Creative Engine.</span>
          </h2>
          <p className="reveal bts-sub">
            From concept to delivery, every project flows through our
            purpose-built production pipeline.
          </p>
        </div>

        <div className="bts-grid">
          {capabilities.map((cap, i) => {
            const IconComponent = cap.Icon
            return (
              <div key={cap.title} className="bts-card" style={{ opacity: 0 }}>
                <div className="bts-card-number">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="bts-card-icon">
                  <IconComponent size={24} strokeWidth={1.5} color="var(--primary)" />
                </div>
                <h4 className="bts-card-title">{cap.title}</h4>
                <p className="bts-card-desc">{cap.description}</p>
                <div className="bts-card-glow" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
