import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Film, Radio, Camera, Sparkles, Rocket, Target } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const milestones = [
  { year: '2019', title: 'Founded', desc: 'Influence Lab born from a passion for cinematic storytelling' },
  { year: '2020', title: 'First Campaign', desc: 'Delivered our first major brand commercial' },
  { year: '2021', title: '50 Projects', desc: 'Crossed 50 projects across film, events, and branding' },
  { year: '2023', title: 'Global Reach', desc: 'Expanded to serve clients across continents' },
  { year: '2025', title: 'Today', desc: '100+ projects, 10M+ views, and counting' },
]

const features = [
  { Icon: Film, label: 'Cinematic Quality' },
  { Icon: Radio, label: 'Live Broadcasting' },
  { Icon: Camera, label: 'Photography' },
  { Icon: Sparkles, label: 'Brand Strategy' },
  { Icon: Rocket, label: 'Digital-First' },
  { Icon: Target, label: 'Results-Driven' },
]


export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 100)
            })
          }
        })
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    const ctx = gsap.context(() => {
      // Horizontal scroll for timeline
      const timeline = timelineRef.current
      if (timeline) {
        const track = timeline.querySelector('.timeline-track') as HTMLElement
        if (track) {
          gsap.to(track, {
            x: () => -(track.scrollWidth - timeline.clientWidth),
            ease: 'none',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 60%',
              end: () => `+=${track.scrollWidth - timeline.clientWidth}`,
              scrub: 1,
            },
          })
        }
      }
    }, sectionRef)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  return (
    <section className="section act-about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrap reveal-left">
            <video
              className="about-image"
              src="/All Scenes.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />
            <div className="about-image-overlay" />
            <div className="about-image-float">
              <div className="hero-stat-number">5+</div>
              <div className="hero-stat-label">Years of Excellence</div>
            </div>
          </div>

          <div className="about-content">
            <h2 className="reveal" style={{ marginBottom: 'var(--space-xl)' }}>
              We Don't Just Create Content.{' '}
              <span className="headline-accent">We Create Impact.</span>
            </h2>
            <div className="about-text">
              <p className="reveal">
                Influence Lab is a premium visual storytelling and media production company.
                We believe in the power of visual narratives to transform brands, inspire audiences,
                and create lasting impact.
              </p>
              <p className="reveal">
                From cinematic films and live broadcasts to photography, design, and digital
                storytelling — every project is crafted with intention, precision, and creative
                excellence. We are the team behind campaigns that move people.
              </p>
            </div>
            <div className="about-features reveal">
              {features.map((f) => {
                const IconComponent = f.Icon
                return (
                  <div key={f.label} className="about-feature">
                    <span className="about-feature-icon">
                      <IconComponent size={14} strokeWidth={2.5} />
                    </span>
                    {f.label}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Horizontal Timeline */}
        <div className="timeline-section" ref={timelineRef}>
          <div className="timeline-track">
            {milestones.map((m, i) => (
              <div key={m.year} className="timeline-card">
                <div className="timeline-card-year">{m.year}</div>
                {/* <div className="timeline-card-dot" /> */}
                <h4 className="timeline-card-title">{m.title}</h4>
                <p className="timeline-card-desc">{m.desc}</p>
              </div>
            ))}
          </div>
          <div className="timeline-line" />
        </div>
      </div>
    </section>
  )
}
