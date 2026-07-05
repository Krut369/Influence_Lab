import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import "./TheFuture.css"

gsap.registerPlugin(ScrollTrigger)

export default function TheFuture() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Smooth Apple-style zoom entrance reveal for the glass deck card
      gsap.fromTo(
        ".future-glass-deck",
        { opacity: 0, scale: 0.92, y: 60 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true
          }
        }
      );

      // Stagger reveal the 3 future innovation pillars inside the card
      gsap.fromTo(
        ".future-pillar",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".future-pillars-grid",
            start: "top 80%",
            once: true
          }
        }
      );

      // Float HUD shapes in background
      gsap.fromTo(
        ".future-shape",
        { opacity: 0, scale: 0.7 },
        {
          opacity: 0.45,
          scale: 1,
          duration: 1.0,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true
          }
        }
      );
    }, section)

    // Interactive Mouse Move Parallax Depth effect for desktop cursor
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const x = (clientX - window.innerWidth / 2) / (window.innerWidth / 2)
      const y = (clientY - window.innerHeight / 2) / (window.innerHeight / 2)

      // Move shapes in opposite directions to create parallax layers
      gsap.to('.future-shape-1', { x: x * 40, y: y * 40, duration: 0.8, ease: 'power2.out' })
      gsap.to('.future-shape-2', { x: -x * 50, y: -y * 50, duration: 0.8, ease: 'power2.out' })
      gsap.to('.future-shape-3', { x: x * 30, y: -y * 30, duration: 0.8, ease: 'power2.out' })
      gsap.to('.future-shape-4', { x: -x * 35, y: y * 35, duration: 0.8, ease: 'power2.out' })
      
      // Rotate the glass deck slightly on cursor sway for 3D card tilt
      gsap.to('.future-glass-deck', { rotateY: x * 4, rotateX: -y * 4, duration: 0.8, ease: 'power2.out' })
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
    <section className="act-future" id="future" ref={sectionRef} style={{ perspective: '1200px' }}>
      {/* Background spotlights */}
      <div className="future-bg">
        <div className="future-aurora" />
        <div className="future-aurora future-aurora-2" />
      </div>

      {/* Floating interactive vector HUD designs in the background */}
      <div className="future-shapes">
        {/* HUD 1: Viewfinder Aperture Reticle */}
        <div className="future-shape future-shape-1">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="42" stroke="var(--primary-purple)" strokeWidth="0.75" strokeDasharray="4,4" fill="none" className="animate-spin-slow" />
            <circle cx="50" cy="50" r="32" stroke="var(--light-purple)" strokeWidth="1.5" fill="none" opacity="0.8" />
            <line x1="50" y1="5" x2="50" y2="95" stroke="var(--primary-purple)" strokeWidth="0.5" strokeDasharray="2,3" opacity="0.4" />
            <line x1="5" y1="50" x2="95" y2="50" stroke="var(--primary-purple)" strokeWidth="0.5" strokeDasharray="2,3" opacity="0.4" />
            <rect x="46" y="46" width="8" height="8" stroke="var(--light-purple)" strokeWidth="1.5" fill="none" />
            <text x="50" y="24" fontSize="4.5" fontFamily="monospace" fill="var(--primary-purple)" textAnchor="middle" letterSpacing="0.1em" opacity="0.8">AUTO-TRACK</text>
            <text x="50" y="82" fontSize="5" fontFamily="monospace" fill="var(--light-purple)" textAnchor="middle" letterSpacing="0.1em" fontWeight="bold">F/1.2 • 50mm</text>
          </svg>
        </div>

        {/* HUD 2: Holographic Core Star-Node Network */}
        <div className="future-shape future-shape-2">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="28" stroke="var(--primary-purple)" strokeWidth="1" fill="rgba(122, 92, 62, 0.02)" />
            <circle cx="50" cy="50" r="8" fill="var(--light-purple)" className="animate-pulse" />
            <g className="animate-spin-slow" style={{ transformOrigin: '50px 50px', animationDuration: '22s' }}>
              <line x1="50" y1="50" x2="50" y2="15" stroke="var(--primary-purple)" strokeWidth="1.25" strokeDasharray="3,3" />
              <line x1="50" y1="50" x2="80" y2="68" stroke="var(--primary-purple)" strokeWidth="1.25" strokeDasharray="3,3" />
              <line x1="50" y1="50" x2="20" y2="68" stroke="var(--primary-purple)" strokeWidth="1.25" strokeDasharray="3,3" />
              <circle cx="50" cy="15" r="4" fill="var(--primary-purple)" />
              <circle cx="80" cy="68" r="5" fill="var(--light-purple)" className="animate-ping-slow" />
              <circle cx="80" cy="68" r="3.5" fill="var(--light-purple)" />
              <circle cx="20" cy="68" r="4" fill="var(--primary-purple)" />
            </g>
          </svg>
        </div>

        {/* HUD 3: Frequency / Waveform Radar */}
        <div className="future-shape future-shape-3">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="44" stroke="var(--primary-purple)" strokeWidth="0.75" fill="none" opacity="0.25" />
            <path d="M 15 50 Q 32.5 15, 50 50 T 85 50" stroke="var(--light-purple)" strokeWidth="1.75" fill="none" className="animate-draw-path" />
            <path d="M 15 50 Q 32.5 85, 50 50 T 85 50" stroke="var(--soft-purple)" strokeWidth="1.25" fill="none" className="animate-draw-path" style={{ animationDelay: '-2s' }} />
            <circle cx="50" cy="50" r="2.5" fill="var(--soft-purple)" />
          </svg>
        </div>

        {/* HUD 4: Cybernetic Geometric Orbit Grid */}
        <div className="future-shape future-shape-4">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <g className="animate-spin-slow" style={{ transformOrigin: '50px 50px', animationDuration: '30s' }}>
              <rect x="24" y="24" width="52" height="52" rx="8" stroke="var(--primary-purple)" strokeWidth="1.25" fill="none" opacity="0.8" />
              <rect x="32" y="32" width="36" height="36" rx="6" stroke="var(--light-purple)" strokeWidth="1" strokeDasharray="3,2" fill="none" opacity="0.7" />
              <circle cx="50" cy="50" r="14" stroke="var(--primary-purple)" strokeWidth="1" fill="none" opacity="0.5" />
            </g>
            <circle cx="50" cy="50" r="3" fill="var(--light-purple)" />
          </svg>
        </div>
      </div>

      {/* Main Glassmorphic Visual Card Deck */}
      <div className="future-glass-deck">
        <h2 className="future-headline">
          The Future Of Influence
          <br />
          <span className="headline-accent">Is Visual.</span>
        </h2>

        <p className="future-sub">
          We're building the next generation of visual storytelling – where
          technology meets artistry, and every frame they stay worth remembering.
        </p>

        <p className="future-narrative">
          From immersive AR experiences to AI-enhanced post-production, Influence
          Lab is at the frontier of creative innovation. The brands that will
          define the next decade are the ones investing in visual influence today.
        </p>

        {/* Central visual divider line with diamond dot */}
        <div className="future-divider">
          <span className="future-divider-line" />
          <span className="future-divider-dot" />
          <span className="future-divider-line" />
        </div>

        {/* 3-Column Innovation Pillars */}
        <div className="future-pillars-grid">
          {/* Pillar 1: Immersive VR/AR */}
          <div className="future-pillar">
            <div className="future-pillar-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>
            <h5>Spatial Storytelling</h5>
            <p>Immersive AR/VR environments and mixed reality media systems.</p>
          </div>

          {/* Pillar 2: AI Post-Production */}
          <div className="future-pillar">
            <div className="future-pillar-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3.5" />
                <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
                <circle cx="12" cy="2" r="1" fill="currentColor" />
                <circle cx="12" cy="22" r="1" fill="currentColor" />
                <circle cx="2" cy="12" r="1" fill="currentColor" />
                <circle cx="22" cy="12" r="1" fill="currentColor" />
              </svg>
            </div>
            <h5>Cognitive Post-Production</h5>
            <p>Al-assisted color correction, voice mastering, and auto-assemblies.</p>
          </div>

          {/* Pillar 3: Real-Time Sets */}
          <div className="future-pillar">
            <div className="future-pillar-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 6v6l3.5 2" />
                <circle cx="12" cy="6" r="0.75" fill="currentColor" />
                <circle cx="18" cy="12" r="0.75" fill="currentColor" />
                <circle cx="12" cy="18" r="0.75" fill="currentColor" />
                <circle cx="6" cy="12" r="0.75" fill="currentColor" />
              </svg>
            </div>
            <h5>Real-Time Workflows</h5>
            <p>Real-time rendering, virtual production sets, and dynamic previews.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
