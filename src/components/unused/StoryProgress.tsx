import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const chapters = [
  { act: '01', label: 'Opening', id: 'hero' },
  { act: '02', label: 'Problem', id: 'problem' },
  { act: '03', label: 'Story', id: 'about' },
  { act: '04', label: 'Services', id: 'services' },
  { act: '05', label: 'Work', id: 'work' },
  { act: '06', label: 'Studio', id: 'behind-scenes' },
  { act: '07', label: 'Voices', id: 'testimonials' },
  { act: '08', label: 'Impact', id: 'results' },
  { act: '09', label: 'Philosophy', id: 'philosophy' },
  { act: '10', label: 'Process', id: 'process' },
  { act: '11', label: 'Future', id: 'future' },
  { act: '12', label: 'Contact', id: 'contact' },
]

export default function StoryProgress() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sidebarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Track overall scroll progress
    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        setScrollProgress(self.progress)
        // Show sidebar after scrolling past hero
        if (self.progress > 0.02) {
          setIsVisible(true)
        } else {
          setIsVisible(false)
        }
      },
    })

    // Track which chapter is active
    chapters.forEach((chapter, i) => {
      const el = document.getElementById(chapter.id)
      if (!el) return

      ScrollTrigger.create({
        trigger: el,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const handleChapterClick = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div
      ref={sidebarRef}
      className={`story-progress ${isVisible ? 'visible' : ''}`}
    >
      {/* Logo mark */}
      <div className="story-progress-logo">
        <span className="story-progress-logo-dot" />
        <span className="story-progress-logo-text">IL</span>
      </div>

      {/* Chapter list */}
      <nav className="story-progress-chapters">
        {chapters.map((chapter, i) => (
          <button
            key={chapter.id}
            className={`story-progress-chapter ${i === activeIndex ? 'active' : ''} ${i < activeIndex ? 'passed' : ''}`}
            onClick={() => handleChapterClick(chapter.id)}
            aria-label={`Go to Act ${chapter.act}: ${chapter.label}`}
          >
            <span className="story-progress-dot" />
            <span className="story-progress-act">{chapter.act}</span>
          </button>
        ))}
      </nav>

      {/* Scroll progress bar */}
      <div className="story-progress-bar">
        <div
          className="story-progress-bar-fill"
          style={{ height: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Current chapter indicator */}
      <div className="story-progress-current">
        <span className="story-progress-current-act">
          {chapters[activeIndex]?.act}
        </span>
        <span className="story-progress-current-divider">/</span>
        <span className="story-progress-current-total">12</span>
      </div>
    </div>
  )
}
