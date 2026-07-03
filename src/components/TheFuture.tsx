import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function TheFuture() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 1,
        },
      })

      // Reveal headline
      tl.fromTo(
        '.future-headline',
        { opacity: 0, y: 80, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' }
      )

      // Reveal subtitle
      tl.fromTo(
        '.future-sub',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      )

      // Float and scale up HUD shapes
      tl.fromTo(
        '.future-shape',
        { opacity: 0, scale: 0.6 },
        { opacity: 0.85, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
        '-=0.5'
      )

      // Reveal narrative
      tl.fromTo(
        '.future-narrative',
        { opacity: 0, y: 30 },
        { opacity: 0.7, y: 0, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      )
    }, section)

    // Interactive 3D Parallax Mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const x = (clientX - window.innerWidth / 2) / (window.innerWidth / 2)
      const y = (clientY - window.innerHeight / 2) / (window.innerHeight / 2)

      // Shift elements in opposition to cursor
      gsap.to('.future-shape-1', { x: x * 50, y: y * 50, duration: 1, ease: 'power2.out' })
      gsap.to('.future-shape-2', { x: -x * 70, y: -y * 70, duration: 1, ease: 'power2.out' })
      gsap.to('.future-shape-3', { x: x * 35, y: -y * 35, duration: 1, ease: 'power2.out' })
      gsap.to('.future-shape-4', { x: -x * 45, y: y * 45, duration: 1, ease: 'power2.out' })
      
      // Rotate coordinates slightly for 3D depth
      gsap.to('.future-content', { rotateY: x * 8, rotateX: -y * 8, duration: 1, ease: 'power2.out' })
    }

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (!isTouchDevice) {
      window.addEventListener('mousemove', handleMouseMove)
    }

    return () => {
      ctx.revert()
      if (!isTouchDevice) {
        window.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [])

  return (
    <section className="act-future" id="future" ref={sectionRef} style={{ perspective: '1000px' }}>
      <div className="future-bg">
        <div className="future-aurora" />
        <div className="future-aurora future-aurora-2" />
      </div>

      {/* Floating interactive vector HUD designs */}
      <div className="future-shapes">
        {/* HUD 1: Viewfinder Aperture Reticle */}
        <div className="future-shape future-shape-1">
          <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
            <circle cx="50" cy="50" r="42" stroke="var(--primary)" strokeWidth="0.75" strokeDasharray="4,4" fill="none" className="animate-spin-slow" />
            <circle cx="50" cy="50" r="32" stroke="var(--accent)" strokeWidth="1.5" fill="none" opacity="0.8" />
            <line x1="50" y1="5" x2="50" y2="95" stroke="var(--primary)" strokeWidth="0.5" strokeDasharray="2,3" opacity="0.4" />
            <line x1="5" y1="50" x2="95" y2="50" stroke="var(--primary)" strokeWidth="0.5" strokeDasharray="2,3" opacity="0.4" />
            <rect x="46" y="46" width="8" height="8" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
            <text x="50" y="24" fontSize="4.5" fontFamily="monospace" fill="var(--primary)" textAnchor="middle" letterSpacing="0.1em" opacity="0.8">AUTO-TRACK</text>
            <text x="50" y="82" fontSize="5" fontFamily="monospace" fill="var(--accent)" textAnchor="middle" letterSpacing="0.1em" fontWeight="bold">F/1.2 • 50mm</text>
          </svg>
        </div>

        {/* HUD 2: Holographic Core Star-Node Network */}
        <div className="future-shape future-shape-2">
          <svg viewBox="0 0 100 100" className="w-full h-full text-secondary">
            <circle cx="50" cy="50" r="28" stroke="var(--secondary)" strokeWidth="1" fill="rgba(122, 92, 62, 0.04)" />
            <circle cx="50" cy="50" r="8" fill="var(--accent)" className="animate-pulse" />
            <g className="animate-spin-slow" style={{ transformOrigin: '50px 50px', animationDuration: '22s' }}>
              <line x1="50" y1="50" x2="50" y2="15" stroke="var(--secondary)" strokeWidth="1.25" strokeDasharray="3,3" />
              <line x1="50" y1="50" x2="80" y2="68" stroke="var(--secondary)" strokeWidth="1.25" strokeDasharray="3,3" />
              <line x1="50" y1="50" x2="20" y2="68" stroke="var(--secondary)" strokeWidth="1.25" strokeDasharray="3,3" />
              <circle cx="50" cy="15" r="4" fill="var(--secondary)" />
              <circle cx="80" cy="68" r="5" fill="var(--accent)" className="animate-ping-slow" />
              <circle cx="80" cy="68" r="3.5" fill="var(--accent)" />
              <circle cx="20" cy="68" r="4" fill="var(--secondary)" />
            </g>
          </svg>
        </div>

        {/* HUD 3: Frequency / Waveform Radar */}
        <div className="future-shape future-shape-3">
          <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
            <circle cx="50" cy="50" r="44" stroke="var(--primary)" strokeWidth="0.75" fill="none" opacity="0.25" />
            <path d="M 15 50 Q 32.5 15, 50 50 T 85 50" stroke="var(--accent)" strokeWidth="1.75" fill="none" className="animate-draw-path" />
            <path d="M 15 50 Q 32.5 85, 50 50 T 85 50" stroke="var(--secondary)" strokeWidth="1.25" fill="none" className="animate-draw-path" style={{ animationDelay: '-2s' }} />
            <circle cx="50" cy="50" r="2.5" fill="var(--secondary)" />
          </svg>
        </div>

        {/* HUD 4: Cybernetic Geometric Orbit Grid */}
        <div className="future-shape future-shape-4">
          <svg viewBox="0 0 100 100" className="w-full h-full text-secondary">
            <g className="animate-spin-slow" style={{ transformOrigin: '50px 50px', animationDuration: '30s' }}>
              <rect x="24" y="24" width="52" height="52" rx="8" stroke="var(--secondary)" strokeWidth="1.25" fill="none" opacity="0.8" />
              <rect x="32" y="32" width="36" height="36" rx="6" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3,2" fill="none" opacity="0.7" />
              <circle cx="50" cy="50" r="14" stroke="var(--secondary)" strokeWidth="1" fill="none" opacity="0.5" />
            </g>
            <circle cx="50" cy="50" r="3" fill="var(--accent)" />
          </svg>
        </div>
      </div>

      <div className="future-content" style={{ transformStyle: 'preserve-3d', transition: 'transform 0.1s ease' }}>
        <h2 className="future-headline cinematic-text">
          The Future Of Influence
          <br />
          <span className="headline-accent">Is Visual.</span>
        </h2>

        <p className="future-sub">
          We're building the next generation of visual storytelling — where
          technology meets artistry, and every frame tells a story worth
          remembering.
        </p>

        <p className="future-narrative">
          From immersive AR experiences to AI-enhanced post-production, Influence
          Lab is at the frontier of creative innovation. The brands that will
          define the next decade are the ones investing in visual influence today.
        </p>
      </div>
    </section>
  )
}

