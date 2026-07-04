import { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'
import './LoadingScreen.css'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obj = { val: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        // Exit animation (splitting/sliding curtains away)
        gsap.to('.loading-curtain-left', {
          xPercent: -100,
          duration: 1.2,
          ease: 'power4.inOut',
        })
        gsap.to('.loading-curtain-right', {
          xPercent: 100,
          duration: 1.2,
          ease: 'power4.inOut',
        })
        gsap.to('.loading-content-wrap', {
          opacity: 0,
          y: -50,
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete: onComplete,
        })
      }
    })

    tl.to(obj, {
      val: 100,
      duration: 2.0,
      ease: 'power2.out',
      onUpdate: () => {
        setProgress(Math.round(obj.val))
      }
    })
  }, [onComplete])

  return (
    <div className="loading-screen-container" ref={containerRef}>
      {/* Sliding curtain panels */}
      <div className="loading-curtain loading-curtain-left" />
      <div className="loading-curtain loading-curtain-right" />

      {/* Main loading content block */}
      <div className="loading-content-wrap">
        <div className="loading-logo-box">
          <span className="loading-logo-dot" />
          <span className="loading-logo-text">INFLUENCE LAB</span>
        </div>
        
        <div className="loading-bar-outer">
          <div className="loading-bar-inner" style={{ width: `${progress}%` }} />
        </div>

        <div className="loading-stats-row">
          <span className="loading-status">ESTABLISHING CONNECTION...</span>
          <span className="loading-percentage">{progress}%</span>
        </div>
      </div>
    </div>
  )
}
