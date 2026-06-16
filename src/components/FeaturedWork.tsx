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

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [playingIndex, setPlayingIndex] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const touchStartX = useRef(0)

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

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Automatically pause video when index changes
  useEffect(() => {
    setPlayingIndex(null)
  }, [activeIndex])

  const handlePlay = (idx: number) => {
    setPlayingIndex(idx)
  }

  const handleCardClick = (idx: number) => {
    if (idx !== activeIndex) {
      setActiveIndex(idx)
    }
  }

  // Swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current
    if (deltaX > 50) {
      // Swipe right -> prev
      setActiveIndex((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length)
    } else if (deltaX < -50) {
      // Swipe left -> next
      setActiveIndex((prev) => (prev + 1) % portfolioItems.length)
    }
  }

  const getCardStyles = (index: number) => {
    const length = portfolioItems.length
    const diff = (index - activeIndex + length) % length
    
    let offset = diff
    if (offset > length / 2) {
      offset -= length
    }

    if (offset === 0) {
      return {
        transform: 'translateX(-50%) translateY(0) scale(1.1)',
        opacity: 1,
        zIndex: 10,
        pointerEvents: 'auto' as const,
      }
    } else if (offset === -1) {
      return {
        transform: isMobile 
          ? 'translateX(-105%) translateY(5%) scale(0.75)' 
          : 'translateX(-130%) translateY(5%) scale(0.85)',
        opacity: 0.35,
        zIndex: 5,
        pointerEvents: 'auto' as const,
      }
    } else if (offset === 1) {
      return {
        transform: isMobile 
          ? 'translateX(5%) translateY(5%) scale(0.75)' 
          : 'translateX(30%) translateY(5%) scale(0.85)',
        opacity: 0.35,
        zIndex: 5,
        pointerEvents: 'auto' as const,
      }
    } else {
      return {
        transform: offset < 0 
          ? (isMobile ? 'translateX(-150%) scale(0.6)' : 'translateX(-180%) scale(0.6)')
          : (isMobile ? 'translateX(50%) scale(0.6)' : 'translateX(80%) scale(0.6)'),
        opacity: 0,
        zIndex: 1,
        pointerEvents: 'none' as const,
      }
    }
  }

  return (
    <section className="section featured-work" id="work" ref={sectionRef}>
      <div className="container">
        <div className="featured-work-header" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div>
            <span className="eyebrow reveal">✦ Act V — Our Work</span>
            <h2 className="reveal">
              Our Work Speaks{' '}
              <span className="headline-accent">Louder Than Words.</span>
            </h2>
          </div>
        </div>
      </div>

      {/* 3D Cover Flow Slider Wrapper */}
      <div 
        className="portfolio-slider-outer"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="portfolio-slider-track">
          {portfolioItems.map((item, i) => {
            const isPlaying = playingIndex === i
            const isActive = activeIndex === i
            const cardStyle = getCardStyles(i)
            
            return (
              <div
                key={item.title}
                className={`portfolio-slider-card ${isActive ? 'active' : ''}`}
                style={{ 
                  background: item.gradient,
                  transform: cardStyle.transform,
                  opacity: cardStyle.opacity,
                  zIndex: cardStyle.zIndex,
                  pointerEvents: cardStyle.pointerEvents
                }}
                onClick={() => handleCardClick(i)}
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
                      {isActive && (
                        <button
                          className="portfolio-video-play-btn"
                          onClick={(e) => {
                            e.stopPropagation() // Don't trigger slide change
                            handlePlay(i)
                          }}
                          aria-label="Play video"
                        >
                          <div className="portfolio-play-icon-wrap">
                            <svg viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </button>
                      )}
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

      {/* Slider Controls */}
      <div className="portfolio-slider-controls">
        <button 
          className="portfolio-slider-arrow" 
          onClick={() => setActiveIndex((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length)}
          aria-label="Previous slide"
        >
          <svg viewBox="0 0 24 24">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>

        <div className="portfolio-slider-dots">
          {portfolioItems.map((_, i) => (
            <button
              key={i}
              className={`portfolio-slider-dot ${activeIndex === i ? 'active' : ''}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button 
          className="portfolio-slider-arrow" 
          onClick={() => setActiveIndex((prev) => (prev + 1) % portfolioItems.length)}
          aria-label="Next slide"
        >
          <svg viewBox="0 0 24 24">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>
      </div>
    </section>
  )
}
