import { useState, useEffect, useRef } from 'react'

const portfolioItems = [
  {
    title: 'Nike Air Max Campaign',
    category: 'Commercials',
    gradient: 'linear-gradient(135deg, #4A3E56 0%, #6E5C7D 100%)', // Muted Rose/Mauve
  },
  {
    title: 'Samsung Galaxy Launch',
    category: 'Brand Campaigns',
    gradient: 'linear-gradient(135deg, #2E3E34 0%, #465E50 100%)', // Sage/Olive
  },
  {
    title: 'Red Bull Extreme Series',
    category: 'Events',
    gradient: 'linear-gradient(135deg, #2A3B4C 0%, #3D5875 100%)', // Slate Blue
  },
  {
    title: 'Adobe Creative Summit',
    category: 'Corporate',
    gradient: 'linear-gradient(135deg, #5C4B37 0%, #876E51 100%)', // Dusty Gold
  },
  {
    title: 'Spotify Wrapped BTS',
    category: 'Social',
    gradient: 'linear-gradient(135deg, #373A5E 0%, #52578C 100%)', // Muted Indigo
  },
  {
    title: 'BMW i Series Editorial',
    category: 'Photography',
    gradient: 'linear-gradient(135deg, #5C372E 0%, #875146 100%)', // Terracotta
  },
  {
    title: 'Google I/O Broadcast',
    category: 'Events',
    gradient: 'linear-gradient(135deg, #1C2E24 0%, #2E4C3C 100%)', // Deep Forest
  }
]

// Duplicate the array to create a seamless infinite loop marquee
const duplicatedItems = [...portfolioItems, ...portfolioItems]

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLElement>(null)
  const [playingIndex, setPlayingIndex] = useState<number | null>(null)

  useEffect(() => {
    // Header reveal scroll animation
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
    return () => observer.disconnect()
  }, [])

  const handlePlay = (idx: number) => {
    setPlayingIndex(idx)
  }

  return (
    <section className="section featured-work" id="work" ref={sectionRef}>
      <div className="container">
        <div className="featured-work-header" style={{ marginBottom: 'var(--space-xl)' }}>
          <div>
            <span className="eyebrow reveal">✦ Act V — Our Work</span>
            <h2 className="reveal">
              Our Work Speaks{' '}
              <span className="headline-accent">Louder Than Words.</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Infinite Marquee Slider */}
      <div className="portfolio-marquee-wrap">
        <div className="portfolio-marquee">
          {duplicatedItems.map((item, i) => {
            const isPlaying = playingIndex === i
            return (
              <div
                key={`${item.title}-${i}`}
                className="portfolio-card"
                style={{ background: item.gradient }}
              >
                <div className="portfolio-video-box">
                  {isPlaying ? (
                    <iframe
                      className="portfolio-video-iframe"
                      src="https://www.youtube.com/embed/qWbSN7shtM4?autoplay=1&mute=0&rel=0"
                      title={item.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    <>
                      <img
                        className="portfolio-video-thumbnail"
                        src="https://img.youtube.com/vi/qWbSN7shtM4/maxresdefault.jpg"
                        alt={item.title}
                        loading="lazy"
                      />
                      <button
                        className="portfolio-video-play-btn"
                        onClick={() => handlePlay(i)}
                        aria-label="Play video"
                      >
                        <div className="portfolio-play-icon-wrap">
                          <svg viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </button>
                    </>
                  )}
                </div>
                <div className="portfolio-card-info">
                  <span className="portfolio-card-category">{item.category}</span>
                  <span className="portfolio-card-title">{item.title}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
