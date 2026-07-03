import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import discoverAnim from '../animations/discover.json'
import strategyAnim from '../animations/strategy.json'
import productionAnim from '../animations/production.json'
import postProductionAnim from '../animations/post-production.json'
import deliveryAnim from '../animations/delivery.json'

interface ElementData {
  type: string
  id?: string
  cx?: number
  cy?: number
  r?: number
  x?: number
  y?: number
  width?: number
  height?: number
  rx?: number
  ry?: number
  d?: string
  x1?: number
  y1?: number
  x2?: number
  y2?: number
  points?: string
  stroke?: string
  strokeWidth?: number
  strokeDasharray?: string
  strokeDashoffset?: string
  strokeLinecap?: 'round' | 'inherit' | 'butt' | 'square' | undefined
  strokeLinejoin?: 'round' | 'inherit' | 'miter' | 'bevel' | undefined
  fill?: string
  opacity?: number
  className?: string
}

interface AnimationData {
  name: string
  viewBox: string
  elements: ElementData[]
}

const animationMap: Record<string, AnimationData> = {
  discover: discoverAnim as AnimationData,
  strategy: strategyAnim as AnimationData,
  production: productionAnim as AnimationData,
  postProduction: postProductionAnim as AnimationData,
  delivery: deliveryAnim as AnimationData,
}

function FeatureAnimation({ name }: { name: string }) {
  const animData = animationMap[name]
  if (!animData) return null

  return (
    <svg
      viewBox={animData.viewBox}
      className="feature-anim-svg"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', overflow: 'visible' }}
    >
      {animData.elements.map((el, index) => {
        const commonProps = {
          key: el.id || index,
          id: el.id,
          stroke: 'currentColor',
          strokeWidth: el.strokeWidth ? el.strokeWidth * 1.5 : 2.5,
          strokeDasharray: el.strokeDasharray,
          strokeDashoffset: el.strokeDashoffset,
          fill: el.fill === 'none' ? 'none' : 'currentColor',
          opacity: el.opacity,
          className: `${el.className || ''} active-play`,
        }

        switch (el.type) {
          case 'circle':
            return (
              <circle
                cx={el.cx}
                cy={el.cy}
                r={el.r}
                {...commonProps}
              />
            )
          case 'rect':
            return (
              <rect
                x={el.x}
                y={el.y}
                width={el.width}
                height={el.height}
                rx={el.rx}
                ry={el.ry}
                {...commonProps}
              />
            )
          case 'path':
            return (
              <path
                d={el.d}
                strokeLinecap={el.strokeLinecap}
                strokeLinejoin={el.strokeLinejoin}
                {...commonProps}
              />
            )
          case 'line':
            return (
              <line
                x1={el.x1}
                y1={el.y1}
                x2={el.x2}
                y2={el.y2}
                {...commonProps}
              />
            )
          case 'polygon':
            return (
              <polygon
                points={el.points}
                {...commonProps}
              />
            )
          default:
            return null
        }
      })}
    </svg>
  )
}

gsap.registerPlugin(ScrollTrigger)

const milestones = [
  { year: '2019', title: 'Founded', desc: 'Influence Lab born from a passion for cinematic storytelling', color: '#D6C6A7', glowColor: 'rgba(214, 198, 167, 0.12)' },
  { year: '2020', title: 'First Campaign', desc: 'Delivered our first major brand commercial', color: '#B08968', glowColor: 'rgba(176, 137, 104, 0.12)' },
  { year: '2021', title: '50 Projects', desc: 'Crossed 50 projects across film, events, and branding', color: '#7A5C3E', glowColor: 'rgba(122, 92, 62, 0.12)' },
  { year: '2023', title: 'Global Reach', desc: 'Expanded to serve clients across continents', color: '#D6C6A7', glowColor: 'rgba(214, 198, 167, 0.12)' },
  { year: '2025', title: 'Today', desc: '100+ projects, 10M+ views, and counting', color: '#B08968', glowColor: 'rgba(176, 137, 104, 0.12)' },
]

const features = [
  { animName: 'production', label: 'Cinematic Quality' },
  { animName: 'delivery', label: 'Live Broadcasting' },
  { animName: 'discover', label: 'Photography' },
  { animName: 'strategy', label: 'Brand Strategy' },
  { animName: 'postProduction', label: 'Digital-First' },
  { animName: 'strategy', label: 'Results-Driven' },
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
            <h2 className="reveal">
              We Don't Just Create Content.{" "}
              <span className="headline-accent">We Create Impact.</span>
            </h2>
            <div className="about-divider reveal">
              <span className="about-divider-line"></span>
              <span className="about-divider-diamond"></span>
              <span className="about-divider-line"></span>
            </div>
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
                return (
                  <div key={f.label} className="about-feature">
                    <span className="about-feature-icon">
                      <FeatureAnimation name={f.animName} />
                    </span>
                    <span className="about-feature-label">{f.label}</span>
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
              <div
                key={m.year}
                className="timeline-card"
                style={{
                  '--card-accent': m.color,
                  '--card-glow-color': m.glowColor,
                } as React.CSSProperties}
              >
                <div className="timeline-card-year">{m.year}</div>
                {/* <div className="timeline-card-dot" /> */}
                <h4 className="timeline-card-title">{m.title}</h4>
                <p className="timeline-card-desc">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
