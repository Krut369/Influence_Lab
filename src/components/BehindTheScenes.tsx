import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const btsItems = [
  {
    icon: '🎬',
    title: 'Director\'s Monitor',
    desc: 'Real-time look at how we frame, light, and direct our cinematic narrative productions.',
  },
  {
    icon: '🎚️',
    title: 'Audio Suite',
    desc: 'Where soundscapes, sound effects, and voice-overs are balanced to create emotional depth.',
  },
  {
    icon: '💻',
    title: 'Post-Production Lab',
    desc: 'Our editing workstation where rough cuts are refined and color grading transforms the mood.',
  },
  {
    icon: '💡',
    title: 'Lighting Rig',
    desc: 'Exploring how lighting setups create cinematic mood, focus, and depth in every scene.',
  },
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
            // Animate items
            const items = entry.target.querySelectorAll('.bts-item')
            items.forEach((item, i) => {
              setTimeout(() => {
                (item as HTMLElement).style.opacity = '1';
                (item as HTMLElement).style.transform = 'translateY(0)'
              }, i * 150)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    card.style.setProperty('--glow-x', `${x}px`)
    card.style.setProperty('--glow-y', `${y}px`)

    const normX = (x / rect.width) - 0.5
    const normY = (y / rect.height) - 0.5
    const rotateX = -normY * 12
    const rotateY = normX * 12

    gsap.to(card, {
      rotateX,
      rotateY,
      scale: 1.02,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: 'auto'
    })

    const icon = card.querySelector('.bts-icon')
    if (icon) {
      const moveX = normX * 15
      const moveY = normY * 15
      gsap.to(icon, {
        x: moveX,
        y: moveY,
        z: 30,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto'
      })
    }
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.5,
      ease: 'power2.out',
      overwrite: 'auto'
    })

    const icon = card.querySelector('.bts-icon')
    if (icon) {
      gsap.to(icon, {
        x: 0,
        y: 0,
        z: 0,
        duration: 0.5,
        ease: 'power2.out',
        overwrite: 'auto'
      })
    }
  }

  return (
    <section className="section bts" id="bts" ref={sectionRef} style={{ perspective: '1000px' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto', marginBottom: 'var(--space-3xl)' }}>
          <span className="eyebrow reveal">✦ Act XI — Behind The Scenes</span>
          <h2 className="reveal">
            Crafting The{' '}
            <span className="headline-accent">Magic.</span>
          </h2>
        </div>

        <div className="bts-grid">
          {btsItems.map((item, i) => (
            <div
              key={item.title}
              className="bts-item"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                opacity: 0,
                transform: 'translateY(50px)',
                transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)',
                transitionDelay: `${i * 0.15}s`,
              }}
            >
              <div className="bts-glow-overlay" />
              <div className="bts-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
