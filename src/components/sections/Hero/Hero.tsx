import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Counter hook for animated stat counting
function useCountUp(target: number, suffix: string, duration = 2.0) {
  const [display, setDisplay] = useState(`0${suffix}`)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || hasAnimated.current) return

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
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, suffix, duration])

  return { display, ref }
}

export default function Hero({ startAnimation = true }: { startAnimation?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const ctaRef1 = useRef<HTMLAnchorElement>(null)
  const ctaRef2 = useRef<HTMLAnchorElement>(null)
  const widgetRef = useRef<HTMLDivElement>(null)

  const [timecode, setTimecode] = useState('00:00:35:09')
  const [isZoomed, setIsZoomed] = useState(false)
  const [isBooted, setIsBooted] = useState(false)
  const [isBooting, setIsBooting] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const triggerBoot = useCallback(() => {
    if (isBooted || isBooting) return
    setIsBooting(true)
    setTimeout(() => {
      setIsBooted(true)
      setIsBooting(false)
    }, 1200) // 1.2s boot sequence
  }, [isBooted, isBooting])

  // Play/pause video based on boot & zoom state
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isBooted && isZoomed) {
      video.play().catch(() => {})
    } else {
      video.pause()
      video.currentTime = 0 // Reset to the shutter frame when zoomed out
      setTimecode('00:00:35:09') // Reset timecode to static value
    }
  }, [isBooted, isZoomed])

  const stat1 = useCountUp(100, '+')
  const stat2 = useCountUp(50, '+')
  const stat3 = useCountUp(10, 'M+')
  const stat4 = useCountUp(5, '+', 1.5)

  const stats = [
    { ...stat1, label: 'Projects Delivered' },
    { ...stat2, label: 'Happy Clients' },
    { ...stat3, label: 'Views Generated' },
    { ...stat4, label: 'Years Experience' },
  ]

  // Viewfinder ticking timecode effect (24 FPS)
  useEffect(() => {
    if (!isBooted || !isZoomed) return // Only tick if booted and zoomed in

    let [hours, minutes, seconds, frames] = timecode.split(':').map(Number)

    const interval = setInterval(() => {
      frames++
      if (frames >= 24) {
        frames = 0
        seconds++
        if (seconds >= 60) {
          seconds = 0
          minutes++
          if (minutes >= 60) {
            minutes = 0
            hours++
          }
        }
      }

      const pad = (n: number) => String(n).padStart(2, '0')
      setTimecode(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`)
    }, 41.67)

    return () => clearInterval(interval)
  }, [isBooted, isZoomed])

  // Magnetic CTA effect
  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    const btns = [ctaRef1.current, ctaRef2.current].filter(Boolean) as HTMLElement[]

    const handleMouseMove = (e: MouseEvent) => {
      btns.forEach((btn) => {
        const rect = btn.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = e.clientX - cx
        const dy = e.clientY - cy
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < 120) {
          const force = (120 - dist) / 120
          gsap.to(btn, {
            x: dx * force * 0.25,
            y: dy * force * 0.25,
            duration: 0.4,
            ease: 'power2.out',
          })
        } else {
          gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
        }
      })
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    if (!startAnimation) return

    const tl = gsap.timeline({ delay: 0.3 })

    // 1. Reveal words of heading staggeredly
    tl.to('.hero-word-inner', {
      y: 0,
      duration: 1.0,
      ease: 'power4.out',
      stagger: 0.06,
    })

    // 2. Fade in sub-text
    tl.fromTo(
      '.hero-sub',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.6
    )

    // 2.5 Fade in Camera widget
    tl.fromTo(
      '.camera-widget',
      { opacity: 0, scale: 0.9, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'power3.out' },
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
        <div className="hero-bg-overlay" />
        <div className="hero-bg-gradient" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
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
                          transform: 'translateY(100%)',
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

          <p className="hero-sub" style={{ opacity: 0 }}>
            We create cinematic content, branding, and digital experiences that
            transform ideas into unforgettable influence.
          </p>

          <div className="hero-actions" style={{ opacity: 0 }}>
            <a
              href="#work"
              className="btn btn-primary hero-cta-magnetic"
              ref={ctaRef1}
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
              className="btn btn-glass hero-btn-glass hero-cta-magnetic"
              ref={ctaRef2}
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
          {/* Camera Zoom Widget */}
          <div 
            className={`camera-widget ${isZoomed ? 'is-zoomed' : ''}`} 
            style={{ opacity: 0 }} 
            ref={widgetRef}
            onMouseEnter={() => {
              triggerBoot()
              setIsZoomed(true)
            }}
            onMouseLeave={() => setIsZoomed(false)}
          >
              {/* The wrapper that scales mathematically */}
            <div className="camera-zoom-wrapper">
              
              {/* Camera Body Hardware (Using camera.png background image) */}
              <div className="camera-hardware-bg" />

              {/* The Viewfinder Screen */}
              <div className="camera-viewfinder">
                <video 
                  ref={videoRef}
                  className="camera-video" 
                  src="/primary_purple_D_C_A_.mp4" 
                  loop 
                  muted 
                  playsInline 
                />
                
                {/* Digital Viewfinder HUD */}
                <div className="camera-hud">
                  <div className="hud-grid" />
                  <div className="hud-crosshair" />
                  
                  <div className="hud-corner hud-tl" />
                  <div className="hud-corner hud-tr" />
                  <div className="hud-corner hud-bl" />
                  <div className="hud-corner hud-br" />

                  <div className="hud-top">
                    <div className="hud-rec">
                      <span className={`hud-red-dot ${isBooted ? 'is-blinking' : ''}`} /> REC
                    </div>
                    <div className="hud-tech">HD 1080p • 24fps</div>
                  </div>
                  
                  <div className="hud-bottom">
                    <div className="hud-tech">ISO 800 • f/1.4 • 1/48</div>
                    <div style={{ fontWeight: 'bold', letterSpacing: '2px' }}>{timecode}</div>
                  </div>
                </div>

                {/* Glitch / Static boot sequence overlay */}
                {isBooting && (
                  <div className="viewfinder-booting">
                    <div className="screen-static" />
                    <div className="screen-scanlines" />
                    <div className="boot-terminal-text">SYSTEM BOOTING...</div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        <div className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero-stat" style={{ opacity: 0 }}>
              <div className="hero-stat-number" ref={stat.ref}>{stat.display}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll-indicator" style={{ opacity: 0 }}>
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

