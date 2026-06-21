import { useEffect, useRef } from 'react'

const testimonials = [
  {
    quote: "Influence Lab transformed our brand launch into an unforgettable cinematic experience. The quality of production exceeded every expectation we had.",
    name: 'Sarah Chen',
    role: 'CMO, TechVista',
    initials: 'SC',
    stars: 5,
    color: '#5E358F',
  },
  {
    quote: "Their live broadcasting capabilities are world-class. They covered our global event across 3 continents seamlessly. Truly impressive team.",
    name: 'Marcus Williams',
    role: 'Founder, Pulse Athletics',
    initials: 'MW',
    stars: 5,
    color: '#F5A11B',
  },
  {
    quote: "The drone cinematography and editing brought a new dimension to our property showcase. Every frame was a work of art.",
    name: 'Priya Sharma',
    role: 'Brand Director, Luxe Co.',
    initials: 'PS',
    stars: 5,
    color: '#7C3AED',
  },
  {
    quote: "From concept to final cut, they understood our vision perfectly. The corporate film they produced generated a 340% increase in investor engagement.",
    name: 'David Park',
    role: 'CEO, Horizon Ventures',
    initials: 'DP',
    stars: 5,
    color: '#D98B10',
  },
  {
    quote: "Our social media content has never performed better. Their team creates scroll-stopping reels that consistently outperform our benchmarks by 5x.",
    name: 'Aisha Rahman',
    role: 'Marketing Lead, Bloom',
    initials: 'AR',
    stars: 5,
    color: '#8B5CF6',
  },
  {
    quote: "The branding package they delivered was exceptional. Every element felt premium and cohesive — our entire team was blown away.",
    name: 'James Novak',
    role: 'Founder, Apex Studios',
    initials: 'JN',
    stars: 5,
    color: '#4C2A74',
  },
]

const row1 = [...testimonials, ...testimonials]
const row2 = [...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials.slice(3), ...testimonials.slice(0, 3)]

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('testimonials-visible')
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
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section testimonials-section" id="testimonials" ref={sectionRef}>
      <div className="container">
        <div className="testimonials-header">
          <h2 className="reveal">
            Don't Take Our Word.{' '}
            <span className="headline-accent">Take Theirs.</span>
          </h2>
        </div>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="testimonials-marquee-wrap">
        <div className="testimonials-marquee testimonials-marquee--left">
          {row1.map((t, i) => (
            <div key={`r1-${i}`} className="testimonial-card-v2">
              <div className="audio-waveform-decor">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <p className="testimonial-card-v2-quote">
                <span className="quote-mark quote-mark-open">&ldquo;</span>
                {t.quote}
                <span className="quote-mark quote-mark-close">&rdquo;</span>
              </p>
              <div className="testimonial-card-v2-stars">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <span key={s} className="testimonial-star">★</span>
                ))}
              </div>
              <div className="testimonial-card-v2-author">
                <div className="testimonial-avatar-v2" style={{ background: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <div className="testimonial-name-v2">{t.name}</div>
                  <div className="testimonial-role-v2">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="testimonials-marquee-wrap">
        <div className="testimonials-marquee testimonials-marquee--right">
          {row2.map((t, i) => (
            <div key={`r2-${i}`} className="testimonial-card-v2">
              <div className="audio-waveform-decor">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <p className="testimonial-card-v2-quote">
                <span className="quote-mark quote-mark-open">&ldquo;</span>
                {t.quote}
                <span className="quote-mark quote-mark-close">&rdquo;</span>
              </p>
              <div className="testimonial-card-v2-stars">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <span key={s} className="testimonial-star">★</span>
                ))}
              </div>
              <div className="testimonial-card-v2-author">
                <div className="testimonial-avatar-v2" style={{ background: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <div className="testimonial-name-v2">{t.name}</div>
                  <div className="testimonial-role-v2">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
