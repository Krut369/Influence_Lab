import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const statements = [
  { text: 'Every brand wants attention.', delay: 0 },
  { text: 'Few create impact.', delay: 0.3 },
  { text: 'Almost none create influence.', delay: 0.6 },
]

export default function TheProblem() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const lines = section.querySelectorAll('.problem-line')

      // Pin the section and reveal lines sequentially
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 1,
        },
      })

      lines.forEach((line, i) => {
        const words = line.querySelectorAll('.problem-word')

        tl.fromTo(
          words,
          {
            opacity: 0,
            y: 40,
            filter: 'blur(8px)',
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
          },
          i * 0.8
        )

        // Fade out previous lines slightly
        if (i > 0) {
          tl.to(
            lines[i - 1],
            {
              opacity: 0.2,
              y: -20,
              duration: 0.4,
              ease: 'power2.inOut',
            },
            i * 0.8
          )
        }
      })

      // Final emphasis on last line
      tl.to(
        lines[lines.length - 1],
        {
          scale: 1.02,
          duration: 0.3,
        },
        '+=0.2'
      )
    }, section)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section className="act-problem" id="problem" ref={sectionRef}>
      <div className="problem-bg">
        <div className="problem-gradient-1" />
        <div className="problem-gradient-2" />
      </div>

      <div className="problem-content">
        <div className="problem-statements">
          {statements.map((statement, i) => (
            <div key={i} className="problem-line">
              {statement.text.split(' ').map((word, wi) => {
                const cleanWord = word.toLowerCase();
                const isHighlight = cleanWord.includes('impact') || cleanWord.includes('influence');
                return (
                  <span key={wi} className={`problem-word ${isHighlight ? 'headline-accent' : ''}`}>
                    {word}
                    {wi < statement.text.split(' ').length - 1 ? '\u00A0' : ''}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        <div className="problem-accent-line" />
      </div>
    </section>
  )
}
