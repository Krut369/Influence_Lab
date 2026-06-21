import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProcessAnimation from './ProcessAnimation'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { number: '01', title: 'Discover', description: 'We dive deep into your vision, goals, audience, and brand DNA to understand what success looks like.' },
  { number: '02', title: 'Strategy', description: 'We craft a creative direction and production plan tailored to your objectives and budget.' },
  { number: '03', title: 'Production', description: 'Lights, camera, action. Our team captures stunning content with cinematic precision and creative flair.' },
  { number: '04', title: 'Post Production', description: 'Expert editing, color grading, motion graphics, and sound design bring everything together.' },
  { number: '05', title: 'Delivery', description: 'Final assets delivered in all formats needed. We support your launch and measure impact.' },
]

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState<string>('01')

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // 1. Scroll-linked SVG line drawing
      const path = document.getElementById('process-active-path') as SVGPathElement | null
      if (path) {
        // Measure exact path length dynamically
        const pathLength = path.getTotalLength()
        path.style.strokeDasharray = `${pathLength}`
        path.style.strokeDashoffset = `${pathLength}`

        gsap.to(path, {
          strokeDashoffset: 0,
          scrollTrigger: {
            trigger: '.process-timeline',
            start: 'top 50%',
            end: 'bottom 50%',
            scrub: 0.5,
          }
        })
      }

      // 2. Active stages expansion and glow
      const stepsEls = document.querySelectorAll('.process-step')
      stepsEls.forEach((step, i) => {
        const stepNum = steps[i].number

        ScrollTrigger.create({
          trigger: step,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => {
            setActiveStep(stepNum)
            step.classList.add('active')
            const dot = step.querySelector('.process-step-dot') as HTMLElement
            if (dot) {
              gsap.to(dot, {
                scale: 1.4,
                backgroundColor: 'var(--accent)',
                borderColor: 'var(--accent)',
                boxShadow: '0 0 15px var(--glow-amber), 0 0 30px rgba(245, 161, 27, 0.3)',
                duration: 0.4
              })
            }
          },
          onLeave: () => {
            step.classList.remove('active')
            const dot = step.querySelector('.process-step-dot') as HTMLElement
            if (dot) {
              gsap.to(dot, {
                scale: 1,
                backgroundColor: 'var(--surface-dark)',
                borderColor: 'var(--secondary)',
                boxShadow: '0 0 0 4px rgba(94, 53, 143, 0.1)',
                duration: 0.4
              })
            }
          },
          onEnterBack: () => {
            setActiveStep(stepNum)
            step.classList.add('active')
            const dot = step.querySelector('.process-step-dot') as HTMLElement
            if (dot) {
              gsap.to(dot, {
                scale: 1.4,
                backgroundColor: 'var(--accent)',
                borderColor: 'var(--accent)',
                boxShadow: '0 0 15px var(--glow-amber), 0 0 30px rgba(245, 161, 27, 0.3)',
                duration: 0.4
              })
            }
          },
          onLeaveBack: () => {
            step.classList.remove('active')
            const dot = step.querySelector('.process-step-dot') as HTMLElement
            if (dot) {
              gsap.to(dot, {
                scale: 1,
                backgroundColor: 'var(--surface-dark)',
                borderColor: 'var(--secondary)',
                boxShadow: '0 0 0 4px rgba(94, 53, 143, 0.1)',
                duration: 0.4
              })
            }
          }
        })

        // Content reveal on scroll
        gsap.fromTo(step,
          {
            opacity: 0,
            y: 40
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        )
      })
    }, section)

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

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  return (
    <section className="section process" id="process" ref={sectionRef}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto', marginBottom: 'var(--space-3xl)' }}>
          <h2 className="reveal">
            From Vision{' '}
            <span className="headline-accent">To Impact.</span>
          </h2>
        </div>

        <div className="process-timeline">
          {/* Scroll-Linked SVG Path for Timeline */}
          <div className="process-line-svg-wrap">
            <svg className="process-line-svg" preserveAspectRatio="none" viewBox="0 0 10 100">
              <path d="M 5 0 L 5 100" stroke="rgba(94, 53, 143, 0.08)" strokeWidth="2" vectorEffect="non-scaling-stroke" fill="none" />
              <path
                id="process-active-path"
                d="M 5 0 L 5 100"
                stroke="var(--secondary)"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                fill="none"
              />
            </svg>
          </div>

          {steps.map((step, i) => {
            const isCurrentActive = activeStep === step.number
            return (
              <div
                key={step.number}
                className={`process-step ${isCurrentActive ? 'active' : ''}`}
                style={{ opacity: 0 }}
              >
                <div className="process-step-content">
                  <div className="process-step-number">{step.number}</div>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
                <div className="process-step-dot" />
                <div className="process-step-visual-wrap">
                  <ProcessAnimation stepNumber={step.number} isActive={isCurrentActive} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

