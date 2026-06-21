import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const cursorRingRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const [cursorText, setCursorText] = useState('')
  const [isHidden, setIsHidden] = useState(true)

  useEffect(() => {
    const ring = cursorRingRef.current
    const dot = cursorDotRef.current
    if (!ring || !dot) return

    // Position tracking
    const mouse = { x: 0, y: 0 }
    
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      
      if (isHidden) {
        setIsHidden(false)
        gsap.set([ring, dot], { opacity: 1 })
      }

      // Immediate position for the inner dot
      gsap.to(dot, {
        x: mouse.x,
        y: mouse.y,
        duration: 0.1,
        ease: 'power2.out'
      })

      // Smooth lag/spring follow for the outer ring
      gsap.to(ring, {
        x: mouse.x,
        y: mouse.y,
        duration: 0.4,
        ease: 'power3.out'
      })
    }

    const onMouseLeave = () => {
      setIsHidden(true)
      gsap.to([ring, dot], { opacity: 0, duration: 0.3 })
    }

    const onMouseEnter = () => {
      setIsHidden(false)
      gsap.to([ring, dot], { opacity: 1, duration: 0.3 })
    }

    // Handle interactive hovers
    const addHoverListeners = () => {
      // Buttons, links, navigation, cards, etc.
      const hoverables = document.querySelectorAll('a, button, .btn, .story-progress-chapter, .services-stack-card, .timeline-card')
      hoverables.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          gsap.to(ring, {
            scale: 1.8,
            backgroundColor: 'rgba(94, 53, 143, 0.08)',
            borderColor: 'var(--primary)',
            borderWidth: '1.5px',
            duration: 0.3
          })
          gsap.to(dot, {
            scale: 1.5,
            backgroundColor: 'var(--accent)',
            duration: 0.3
          })
        })

        el.addEventListener('mouseleave', () => {
          gsap.to(ring, {
            scale: 1,
            backgroundColor: 'transparent',
            borderColor: 'var(--primary)',
            borderWidth: '1px',
            duration: 0.3
          })
          gsap.to(dot, {
            scale: 1,
            backgroundColor: 'var(--primary)',
            duration: 0.3
          })
        })
      })

      // Special visual nodes e.g. coverflow card, portfolio video boxes
      const viewables = document.querySelectorAll('.portfolio-slider-card, .about-image-wrap, .bts-card')
      viewables.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          setCursorText('VIEW')
          gsap.to(ring, {
            scale: 2.8,
            backgroundColor: 'rgba(245, 161, 27, 0.1)',
            borderColor: 'var(--accent)',
            borderWidth: '1px',
            duration: 0.3
          })
          gsap.to(dot, {
            opacity: 0,
            duration: 0.2
          })
        })

        el.addEventListener('mouseleave', () => {
          setCursorText('')
          gsap.to(ring, {
            scale: 1,
            backgroundColor: 'transparent',
            borderColor: 'var(--primary)',
            borderWidth: '1px',
            duration: 0.3
          })
          gsap.to(dot, {
            opacity: 1,
            scale: 1,
            backgroundColor: 'var(--primary)',
            duration: 0.3
          })
        })
      })
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)
    
    // Set initial listeners
    addHoverListeners()

    // Periodically re-attach listeners for dynamically rendered or updated DOM elements
    const interval = setInterval(addHoverListeners, 2000)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      clearInterval(interval)
    }
  }, [isHidden])

  return (
    <>
      <div 
        ref={cursorRingRef} 
        className="custom-cursor-ring"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: '1px solid var(--primary)',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          opacity: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'opacity 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
          fontSize: '9px',
          fontWeight: 700,
          color: 'var(--accent)',
          letterSpacing: '0.08em',
          fontFamily: 'var(--font-body)'
        }}
      >
        {cursorText}
      </div>
      <div 
        ref={cursorDotRef} 
        className="custom-cursor-dot"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          backgroundColor: 'var(--primary)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          opacity: 0,
          transition: 'opacity 0.2s ease, background-color 0.2s ease'
        }}
      />
    </>
  )
}
