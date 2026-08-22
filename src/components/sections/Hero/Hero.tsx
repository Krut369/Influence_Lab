import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PerspectiveBackground } from '@/components/originkit/ui/hero-03/perspective-background'
import '@/components/originkit/hero-03.css'

gsap.registerPlugin(ScrollTrigger)

// Counter hook for animated stat counting
function useCountUp(target: number, suffix: string, duration = 2.0) {
  const [display, setDisplay] = useState(`${target}${suffix}`)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Immediately show target digits on load so they are never blank
    setDisplay(`${target}${suffix}`)

    if (hasAnimated.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const obj = { val: 0 }
          gsap.to(obj, {
            val: target,
            duration,
            ease: 'power2.out',
            onUpdate: () => {
              setDisplay(`${Math.round(obj.val)}${suffix}`)
            },
            onComplete: () => {
              setDisplay(`${target}${suffix}`)
              // Subtle scale pulse on completion
              gsap.fromTo(el, { scale: 1 }, { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' })
            },
          })
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, suffix, duration])

  return { display, ref }
}

export default function Hero({ startAnimation = true }: { startAnimation?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)

  const stat1 = useCountUp(15, '+')
  const stat2 = useCountUp(10, '+')
  const stat3 = useCountUp(5, '+')

  const stats = [
    { ...stat1, label: 'Projects Delivered' },
    { ...stat2, label: 'Happy Clients' },
    { ...stat3, label: 'Years Experience' },
  ]

  useEffect(() => {
    if (!startAnimation) return

    const tl = gsap.timeline({ delay: 0.3 })

    // 1. Reveal words of heading staggeredly
    tl.fromTo(
      '.hero-word-inner',
      { yPercent: 100 },
      {
        yPercent: 0,
        duration: 1.0,
        ease: 'power4.out',
        stagger: 0.06,
      }
    )

    // 2. Fade in sub-text
    tl.fromTo(
      '.hero-sub',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.6
    )

    // 2.5 Fade in logo on the right
    tl.fromTo(
      '.hero-logo-container',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.0, ease: 'power3.out' },
      0.5
    )

    // 3. Fade in CTA
    tl.fromTo(
      '.hero-actions',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.7
    )

    // 4. Cascade stats
    tl.fromTo(
      '.hero-stat',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        onComplete: () => {
          document
            .querySelectorAll('.hero-stat')
            .forEach((el) => el.classList.add('animate-in'))
        },
      },
      0.9
    )

    // 5. Scroll indicator
    tl.fromTo(
      '.hero-scroll-indicator',
      { opacity: 0 },
      { opacity: 0.5, duration: 0.6 },
      1.2
    )

    // 6. Float light leaks
    tl.fromTo(
      '.hero-light-leak',
      { opacity: 0, scale: 0.6 },
      { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out', stagger: 0.2 },
      0.4
    )
  }, [startAnimation])

  const headlineLines = [
    { words: ['Crafting'], className: 'hero-line-sm' },
    { words: ['Visual', 'Stories'], className: 'hero-line-lg' },
    { words: ['That', 'Move', 'People.'], className: 'hero-line-accent' },
  ]

  return (
    <section className="hero" ref={sectionRef} id="hero">
      {/* Background layers */}
      <div className="hero-bg">
        <PerspectiveBackground />
      </div>

      {/* Floating light leaks behind headline */}
      <div className="hero-light-leaks">
        <div className="hero-light-leak hero-light-leak-1" />
        <div className="hero-light-leak hero-light-leak-2" />
        <div className="hero-light-leak hero-light-leak-3" />
      </div>

      {/* Letterbox bars */}
      <div className="hero-letterbox hero-letterbox-top" />
      <div className="hero-letterbox hero-letterbox-bottom" />

      <div className="container hero-content">
        <div className="hero-left">
          <div className="hero-headline">
            <h1>
              {headlineLines.map((line, lineIdx) => (
                <span key={lineIdx} className={`hero-line ${line.className}`}>
                  {line.words.map((word, idx) => (
                    <span
                      key={idx}
                      className="hero-word-mask"
                      style={{
                        display: 'inline-block',
                        overflow: 'hidden',
                        marginRight: '0.25em',
                      }}
                    >
                      <span
                        className={`hero-word-inner ${lineIdx === 2 ? 'headline-accent' : ''}`}
                        style={{
                          display: 'inline-block',
                        }}
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>
          </div>

          <p className="hero-sub">
            We create cinematic content, branding, and digital experiences that
            transform ideas into unforgettable influence.
          </p>

          <div className="hero-actions">
            <a
              href="#work"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault()
                document
                  .querySelector('#work')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span className="btn-text">View Our Work</span>
              <span className="btn-arrow">→</span>
            </a>
            <a
              href="#contact"
              className="btn btn-glass hero-btn-glass"
              onClick={(e) => {
                e.preventDefault()
                document
                  .querySelector('#contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span className="btn-text">Start Your Project</span>
              <span className="btn-arrow">→</span>
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-logo-container">
            <img src="/logo.png" className="hero-logo-right" alt="Influence Lab Logo" />
          </div>
        </div>

        <div className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <div className="hero-stat-number" ref={stat.ref}>{stat.display}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="hero-scroll-camera">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M2 12h3M19 12h3M12 2v3M12 19v3" />
          </svg>
        </div>
        <span>Scroll to explore</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}

