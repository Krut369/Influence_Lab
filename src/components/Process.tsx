import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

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

  useEffect(() => {
    // 1. Scroll-linked SVG line drawing
    const path = document.getElementById('process-active-path') as SVGPathElement | null
    if (path) {
      const pathLength = 100 // Using percentage-based viewBox path drawing
      path.style.strokeDasharray = `${pathLength}`
      path.style.strokeDashoffset = `${pathLength}`

      gsap.to(path, {
        strokeDashoffset: 0,
        scrollTrigger: {
          trigger: '.process-timeline',
          start: 'top 60%',
          end: 'bottom 60%',
          scrub: 0.5,
        }
      })
    }

    // 2. Active stages expansion and glow
    const stepsEls = document.querySelectorAll('.process-step')
    stepsEls.forEach((step, i) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 60%',
        end: 'bottom 60%',
        onEnter: () => {
          step.classList.add('active')
          const dot = step.querySelector('.process-step-dot') as HTMLElement
          if (dot) {
            gsap.to(dot, {
              scale: 1.4,
              backgroundColor: 'var(--secondary)',
              boxShadow: '0 0 15px var(--secondary), 0 0 30px var(--accent)',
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
              backgroundColor: 'white',
              boxShadow: '0 0 0 4px rgba(94, 53, 143, 0.1)',
              duration: 0.4
            })
          }
        },
        onEnterBack: () => {
          step.classList.add('active')
          const dot = step.querySelector('.process-step-dot') as HTMLElement
          if (dot) {
            gsap.to(dot, {
              scale: 1.4,
              backgroundColor: 'var(--secondary)',
              boxShadow: '0 0 15px var(--secondary), 0 0 30px var(--accent)',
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
              backgroundColor: 'white',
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
          x: i % 2 === 0 ? -40 : 40
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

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

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => {
      observer.disconnect()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section className="section process" id="process" ref={sectionRef}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto', marginBottom: 'var(--space-3xl)' }}>
          <span className="eyebrow reveal">✦ Act X — Our Process</span>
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

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="process-step"
              style={{
                opacity: 0,
              }}
            >
              <div className="process-step-content">
                <div className="process-step-number">{step.number}</div>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
              <div className="process-step-dot" />
              <div className="process-step-spacer" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
