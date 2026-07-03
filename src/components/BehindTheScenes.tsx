import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Users, Video, Palette, Code, Scissors, Sparkles } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const capabilities = [
  {
    Icon: Users,
    title: 'Pre-Production',
    description: 'Crafting the strategy, scouting locations, casting, and creative direction to build everything from the ground up.',
    accent: '#D6C6A7',
    iconBg: 'rgba(214, 198, 167, 0.12)',
    numColor: '#B08968',
    glowColor: 'rgba(214, 198, 167, 0.15)',
  },
  {
    Icon: Video,
    title: 'On-Set Production',
    description: 'Multi-camera setup, cinematic lighting, and precision capture tailored to your vision on set or in the studio.',
    accent: '#B08968',
    iconBg: 'rgba(176, 137, 104, 0.12)',
    numColor: '#7A5C3E',
    glowColor: 'rgba(176, 137, 104, 0.15)',
  },
  {
    Icon: Palette,
    title: 'Look & Color',
    description: 'Professional color grading and correction that transforms raw footage into a cinematic experience.',
    accent: '#7A5C3E',
    iconBg: 'rgba(122, 92, 62, 0.12)',
    numColor: '#D6C6A7',
    glowColor: 'rgba(122, 92, 62, 0.15)',
  },
  {
    Icon: Code,
    title: 'Sound Design',
    description: 'Sound editing, scoring, and mixing that adds emotion, depth, and clarity to every frame.',
    accent: '#D6C6A7',
    iconBg: 'rgba(214, 198, 167, 0.12)',
    numColor: '#B08968',
    glowColor: 'rgba(214, 198, 167, 0.15)',
  },
  {
    Icon: Scissors,
    title: 'Edit & Story',
    description: 'Montage, transitions, pacing, and story-structure that turns raw clips into powerful visual narratives.',
    accent: '#B08968',
    iconBg: 'rgba(176, 137, 104, 0.12)',
    numColor: '#7A5C3E',
    glowColor: 'rgba(176, 137, 104, 0.15)',
  },
  {
    Icon: Sparkles,
    title: 'Motion Lab',
    description: 'Motion graphics, VFX, and animation that adds the final layer of impact and brand expression.',
    accent: '#7A5C3E',
    iconBg: 'rgba(122, 92, 62, 0.12)',
    numColor: '#D6C6A7',
    glowColor: 'rgba(122, 92, 62, 0.15)',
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
              <div
                key={cap.title}
                className="bts-card"
                style={{
                  opacity: 0,
                  '--card-accent': cap.accent,
                  '--card-icon-bg': cap.iconBg,
                  '--card-num-color': cap.numColor,
                  '--card-glow-color': cap.glowColor,
                } as React.CSSProperties}
              >
                <div className="bts-card-number">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="bts-card-icon">
                  <IconComponent size={20} strokeWidth={1.8} color="currentColor" />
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
