import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./FeaturedWork.css";

gsap.registerPlugin(ScrollTrigger);

const portfolioItems = [
  {
    title: 'Samsung Galaxy Launch',
    category: 'Brand Campaigns',
    youtubeId: 'ig0Eiyc9WtA',
    accent: '#B08968',
    iconBg: 'rgba(176, 137, 104, 0.12)',
    desc: 'Cinematic product unveiling that captured global attention through dynamic camera work and custom soundscapes.',
    challenge: 'Deliver a visually arresting launch video that differentiates the new model in a saturated tech landscape.',
    solution: 'Engineered a virtual production environment combining real-time camera tracking and high-contrast styling.',
    result: '+240% Pre-orders, 12M+ views in the first 48 hours.'
  },
  {
    title: 'Nike Air Max Campaign',
    category: 'Commercials',
    youtubeId: 'PTNE-i98CDI',
    accent: '#D6C6A7',
    iconBg: 'rgba(214, 198, 167, 0.12)',
    desc: 'High-energy editorial spots combining streetwear aesthetics with fluid motion design overlays.',
    challenge: 'Reach young urban creators by subverting traditional athletic commercial formats.',
    solution: 'Mixed rapid FPV drone footage with handheld camera textures and custom typography loops.',
    result: '4.8M Organic views, +35% direct-to-consumer search.'
  },
  {
    title: 'Red Bull Extreme Series',
    category: 'Events',
    youtubeId: 'jO9HE_40DTw',
    accent: '#7A5C3E',
    iconBg: 'rgba(122, 92, 62, 0.12)',
    desc: 'Multi-cam broadcast and editorial capture of extreme sporting activities in remote areas.',
    challenge: 'Stream live sports from low-connectivity terrain while maintaining premium 4K production values.',
    solution: 'Deployed mobile satellite transceivers and live drone telemetry systems alongside FPV feeds.',
    result: '10M+ Live viewers globally, Awarded Best Action Broadcast 2025.'
  },
  {
    title: 'Adobe Creative Summit',
    category: 'Corporate',
    youtubeId: 'ig0Eiyc9WtA',
    accent: '#D6C6A7',
    iconBg: 'rgba(214, 198, 167, 0.12)',
    desc: 'Cinematic opener and highlight reels highlighting creative agency design system futures.',
    challenge: 'Create a video presentation that inspires digital artists without using corporate tropes.',
    solution: 'Developed a narrative-driven film following three creators from brainstorming to final launch.',
    result: '98% Attendee satisfaction, 2M+ impressions.'
  },
  {
    title: 'Spotify Wrapped BTS',
    category: 'Social',
    youtubeId: 'PTNE-i98CDI',
    accent: '#B08968',
    iconBg: 'rgba(176, 137, 104, 0.12)',
    desc: 'Intimate behind-the-scenes documentary format featuring leading music producers.',
    challenge: 'Reveal the authentic, unpolished creative process behind major chart-topping hits.',
    solution: 'Utilized unobtrusive prime lenses and warm ambient lighting to capture raw studio moments.',
    result: '+80% Social engagement, 500k shares.'
  },
  {
    title: 'BMW i Series Editorial',
    category: 'Photography',
    youtubeId: 'jO9HE_40DTw',
    accent: '#7A5C3E',
    iconBg: 'rgba(122, 92, 62, 0.12)',
    desc: 'High-contrast landscape and lifestyle photography showcasing electric automotive models.',
    challenge: 'Highlight electric performance against rugged, challenging natural elements.',
    solution: 'Captured editorial sequences in the Icelandic highlands during golden hour windows.',
    result: 'Featured on the cover of Shift Magazine, +15% regional inquiries.'
  },
  {
    title: 'Google I/O Broadcast',
    category: 'Events',
    youtubeId: 'ig0Eiyc9WtA',
    accent: '#D6C6A7',
    iconBg: 'rgba(214, 198, 167, 0.12)',
    desc: 'Real-time graphic elements overlay and multi-cam broadcast of developer keynote events.',
    challenge: 'Deliver a visually uniform developer keynote to millions of virtual attendees.',
    solution: 'Custom graphics engine pipelines synced to live camera tracking rigs in real-time.',
    result: '15M+ Concurrent viewers, Zero stream degradation.'
  }
];

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const touchStartX = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".portfolio-slider-stage",
        { opacity: 0, scale: 0.94, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".featured-work-container",
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      ctx.revert();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Automatically pause video when index changes
  useEffect(() => {
    setPlayingIndex(null);
  }, [activeIndex]);

  // Autoplay loop
  useEffect(() => {
    if (playingIndex !== null || hoveredIndex !== null || expandedIndex !== null) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % portfolioItems.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [playingIndex, hoveredIndex, expandedIndex]);

  const handlePlay = (idx: number) => {
    setPlayingIndex(idx);
  };

  const handleCardClick = (idx: number) => {
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    } else {
      setExpandedIndex(idx);
    }
  };

  // Swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 50) {
      // Swipe right -> prev
      setActiveIndex(
        (prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length,
      );
    } else if (deltaX < -50) {
      // Swipe left -> next
      setActiveIndex((prev) => (prev + 1) % portfolioItems.length);
    }
  };

  const getCardStyles = (index: number) => {
    const length = portfolioItems.length;
    const diff = (index - activeIndex + length) % length;

    let offset = diff;
    if (offset > length / 2) {
      offset -= length;
    }

    if (offset === 0) {
      return {
        transform: isMobile
          ? "translateX(-50%) translateY(0) translateZ(0) scale(1)"
          : "translateX(-50%) translateY(0) translateZ(120px) scale(1.12)",
        opacity: 1,
        zIndex: 10,
        pointerEvents: "auto" as const,
      };
    } else if (offset === -1) {
      return {
        transform: isMobile
          ? "translateX(-115%) translateY(5%) translateZ(-80px) scale(0.68) rotateY(15deg)"
          : "translateX(-145%) translateY(5%) translateZ(-100px) scale(0.85) rotateY(25deg)",
        opacity: isMobile ? 0.2 : 0.35,
        zIndex: 5,
        pointerEvents: "auto" as const,
      };
    } else if (offset === 1) {
      return {
        transform: isMobile
          ? "translateX(15%) translateY(5%) translateZ(-80px) scale(0.68) rotateY(-15deg)"
          : "translateX(45%) translateY(5%) translateZ(-100px) scale(0.85) rotateY(-25deg)",
        opacity: isMobile ? 0.2 : 0.35,
        zIndex: 5,
        pointerEvents: "auto" as const,
      };
    } else {
      return {
        transform:
          offset < 0
            ? isMobile
              ? "translateX(-160%) translateY(5%) translateZ(-200px) scale(0.5) rotateY(30deg)"
              : "translateX(-190%) translateY(5%) translateZ(-200px) scale(0.6) rotateY(35deg)"
            : isMobile
              ? "translateX(60%) translateY(5%) translateZ(-200px) scale(0.5) rotateY(-30deg)"
              : "translateX(90%) translateY(5%) translateZ(-200px) scale(0.6) rotateY(-35deg)",
        opacity: 0,
        zIndex: 1,
        pointerEvents: "none" as const,
      };
    }
  };

  return (
    <section className="featured-work" id="work" ref={sectionRef}>
      <div className="container">
        <div className="featured-work-header">
          <h2 className="reveal">
            Our Work Speaks <span className="headline-accent">Louder Than Words.</span>
          </h2>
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
            const isPlaying = playingIndex === i;
            const isActive = activeIndex === i;
            const isHovered = hoveredIndex === i;
            const cardStyle = getCardStyles(i);
            const showVideo = isPlaying || (isActive && isHovered);
            const ytId = item.youtubeId || 'ig0Eiyc9WtA';

            return (
              <div
                key={item.title}
                className={`portfolio-slider-card ${isActive ? 'active' : ''} ${showVideo ? 'video-showing' : ''}`}
                style={{ 
                  '--card-accent': item.accent,
                  '--card-icon-bg': item.iconBg,
                  transform: cardStyle.transform,
                  opacity: cardStyle.opacity,
                  zIndex: cardStyle.zIndex,
                  pointerEvents: cardStyle.pointerEvents
                } as React.CSSProperties}
                onClick={() => handleCardClick(i)}
                onMouseEnter={() => isActive && setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="portfolio-video-box">
                  {showVideo ? (
                    <iframe
                      className="portfolio-video-iframe"
                      src={
                        isPlaying
                          ? `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=0&rel=0`
                          : `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${ytId}`
                      }
                      title={item.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    <>
                      <img
                        className="portfolio-video-thumbnail"
                        src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                        alt={item.title}
                        loading="lazy"
                      />
                      {isActive && (
                        <button
                          className="portfolio-video-play-btn"
                          onClick={(e) => {
                            e.stopPropagation(); // Don't trigger slide change
                            handlePlay(i);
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
                  <span className="portfolio-card-category">
                    {item.category}
                  </span>
                  <span className="portfolio-card-title">{item.title}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Centered CTA line */}
      <div className="portfolio-footer-cta reveal" style={{ textAlign: 'center', marginTop: '4rem', marginBottom: '2rem' }}>
        <a
          href="#contact"
          className="btn btn-outline hero-cta-magnetic"
          onClick={(e) => {
            e.preventDefault()
            document
              .querySelector('#contact')
              ?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <span className="btn-text">See more of our work</span>
          <span className="btn-arrow">→</span>
        </a>
      </div>

      {/* Expanded Project Details Glass Modal */}
      {expandedIndex !== null && (
        <div className="portfolio-modal-overlay" onClick={() => setExpandedIndex(null)}>
          <div className="portfolio-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="portfolio-modal-close" onClick={() => setExpandedIndex(null)}>
              ✕
            </button>
            <div className="portfolio-modal-grid">
              <div className="portfolio-modal-video">
                <iframe
                  className="portfolio-modal-iframe"
                  src={`https://www.youtube.com/embed/${portfolioItems[expandedIndex].youtubeId || 'ig0Eiyc9WtA'}?autoplay=1&mute=0&rel=0`}
                  title={portfolioItems[expandedIndex].title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="portfolio-modal-content">
                <span className="portfolio-modal-category">{portfolioItems[expandedIndex].category}</span>
                <h3 className="portfolio-modal-title">{portfolioItems[expandedIndex].title}</h3>
                <p className="portfolio-modal-desc">{portfolioItems[expandedIndex].desc}</p>
                
                <div className="portfolio-modal-details">
                  <div className="portfolio-detail-item">
                    <h5>THE CHALLENGE</h5>
                    <p>{portfolioItems[expandedIndex].challenge}</p>
                  </div>
                  <div className="portfolio-detail-item">
                    <h5>OUR SOLUTION</h5>
                    <p>{portfolioItems[expandedIndex].solution}</p>
                  </div>
                  <div className="portfolio-detail-item">
                    <h5>KEY RESULT</h5>
                    <span className="portfolio-result-accent">{portfolioItems[expandedIndex].result}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
