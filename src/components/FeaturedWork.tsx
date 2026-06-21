import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)


const portfolioItems = [
  {
    title: 'Nike Air Max Campaign',
    category: 'Commercials',
    gradient: 'linear-gradient(135deg, #3B1B54 0%, #5E358F 100%)', // Deep violet-purple to primary
  },
  {
    title: 'Samsung Galaxy Launch',
    category: 'Brand Campaigns',
    gradient: 'linear-gradient(135deg, #5C3C15 0%, #9C6628 100%)', // Warm bronze to golden amber
  },
  {
    title: 'Red Bull Extreme Series',
    category: 'Events',
    gradient: 'linear-gradient(135deg, #4A276A 0%, #764A9C 100%)', // Muted violet-plum
  },
  {
    title: 'Adobe Creative Summit',
    category: 'Corporate',
    gradient: 'linear-gradient(135deg, #6B4912 0%, #A67528 100%)', // Warm gold to bright amber
  },
  {
    title: 'Spotify Wrapped BTS',
    category: 'Social',
    gradient: 'linear-gradient(135deg, #2A103D 0%, #4D2678 100%)', // Rich dark purple to lavender
  },
  {
    title: 'BMW i Series Editorial',
    category: 'Photography',
    gradient: 'linear-gradient(135deg, #502A0B 0%, #8A4C18 100%)', // Deep terracotta-bronze
  },
  {
    title: 'Google I/O Broadcast',
    category: 'Events',
    gradient: 'linear-gradient(135deg, #31114A 0%, #562D7E 100%)', // Deep amethyst-purple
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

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

  // Autoplay loop
  useEffect(() => {
    if (playingIndex !== null) return

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % portfolioItems.length)
    }, 3500)

    return () => clearInterval(timer)
  }, [playingIndex])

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
        transform: 'translateX(-50%) translateY(0) translateZ(100px) scale(1.1)',
        opacity: 1,
        zIndex: 10,
        pointerEvents: 'auto' as const,
      }
    } else if (offset === -1) {
      return {
        transform: isMobile 
          ? 'translateX(-120%) translateY(5%) translateZ(-100px) scale(0.75) rotateY(20deg)' 
          : 'translateX(-145%) translateY(5%) translateZ(-100px) scale(0.85) rotateY(25deg)',
        opacity: 0.35,
        zIndex: 5,
        pointerEvents: 'auto' as const,
      }
    } else if (offset === 1) {
      return {
        transform: isMobile 
          ? 'translateX(20%) translateY(5%) translateZ(-100px) scale(0.75) rotateY(-20deg)' 
          : 'translateX(45%) translateY(5%) translateZ(-100px) scale(0.85) rotateY(-25deg)',
        opacity: 0.35,
        zIndex: 5,
        pointerEvents: 'auto' as const,
      }
    } else {
      return {
        transform: offset < 0 
          ? (isMobile 
              ? 'translateX(-160%) translateY(5%) translateZ(-200px) scale(0.6) rotateY(30deg)' 
              : 'translateX(-190%) translateY(5%) translateZ(-200px) scale(0.6) rotateY(35deg)')
          : (isMobile 
              ? 'translateX(60%) translateY(5%) translateZ(-200px) scale(0.6) rotateY(-30deg)' 
              : 'translateX(90%) translateY(5%) translateZ(-200px) scale(0.6) rotateY(-35deg)'),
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
    </section>
  )
}
