import { useEffect, useRef } from 'react'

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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 100)
            })
            // Animate steps
            const stepsEls = entry.target.querySelectorAll('.process-step')
            stepsEls.forEach((step, i) => {
              setTimeout(() => {
                step.classList.add('active');
                (step as HTMLElement).style.opacity = '1';
                (step as HTMLElement).style.transform = 'translateX(0)'
              }, i * 200)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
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
          <div className="process-line">
            <div className="process-line-progress" />
          </div>

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="process-step"
              style={{
                opacity: 0,
                transform: `translateX(${i % 2 === 0 ? '-40px' : '40px'})`,
                transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)',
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
