import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './CustomCursor.css'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hoverText, setHoverText] = useState('')
  const [isHovered, setIsHovered] = useState(false)
  const [isPlayHover, setIsPlayHover] = useState(false)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    // Don't initialize on touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    // Hide native cursor
    document.body.classList.add('custom-cursor-active')

    const mouse = { x: 0, y: 0 }
    const ringPos = { x: 0, y: 0 }

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY

      // Dot follows immediately
      gsap.to(dot, {
        x: mouse.x,
        y: mouse.y,
        duration: 0.1,
        ease: 'power2.out',
      })
    }

    // Smooth loop for the ring following with lag
    const render = () => {
      const ease = 0.15 // Lag factor
      ringPos.x += (mouse.x - ringPos.x) * ease
      ringPos.y += (mouse.y - ringPos.y) * ease

      gsap.set(ring, {
        x: ringPos.x,
        y: ringPos.y,
      })

      requestAnimationFrame(render)
    }

    // Interaction states
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      
      // Snapping to magnetic elements
      if (target.closest('.hero-cta-magnetic, .btn, .nav-logo, .nav-link')) {
        setIsHovered(true)
        gsap.to(ring, {
          scale: 1.5,
          borderColor: 'var(--heading-color)',
          backgroundColor: 'rgba(176, 137, 104, 0.05)',
          duration: 0.3,
        })
        gsap.to(dot, {
          scale: 0,
          duration: 0.2,
        })
        return
      }

      // Over portfolio images
      if (target.closest('.portfolio-video-box, .services-video-box')) {
        setIsHovered(true)
        setHoverText('VIEW')
        gsap.to(ring, {
          scale: 2.2,
          borderColor: 'var(--light-purple)',
          backgroundColor: 'var(--heading-color)',
          duration: 0.3,
        })
        gsap.to(dot, {
          scale: 0,
          duration: 0.2,
        })
        return
      }

      // Video play hovers
      if (target.closest('.portfolio-video-play-btn, .services-video-play-btn')) {
        setIsPlayHover(true)
        gsap.to(ring, {
          scale: 2.6,
          borderColor: 'transparent',
          backgroundColor: 'rgba(214, 198, 167, 0.2)',
          duration: 0.3,
        })
        gsap.to(dot, {
          scale: 1.5,
          backgroundColor: 'var(--light-purple)',
          duration: 0.2,
        })
        return
      }
    }

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      
      if (target.closest('.hero-cta-magnetic, .btn, .nav-logo, .nav-link, .portfolio-video-box, .services-video-box, .portfolio-video-play-btn, .services-video-play-btn')) {
        setIsHovered(false)
        setIsPlayHover(false)
        setHoverText('')
        gsap.to(ring, {
          scale: 1,
          borderColor: 'var(--light-purple)',
          backgroundColor: 'transparent',
          duration: 0.3,
        })
        gsap.to(dot, {
          scale: 1,
          backgroundColor: 'var(--heading-color)',
          duration: 0.2,
        })
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseover', onMouseOver)
    window.addEventListener('mouseout', onMouseOut)
    
    const animId = requestAnimationFrame(render)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
      window.removeEventListener('mouseout', onMouseOut)
      cancelAnimationFrame(animId)
    }
  }, [])

  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
  if (isTouchDevice) return null

  return (
    <>
      <div className="custom-cursor-dot" ref={dotRef} />
      <div className={`custom-cursor-ring ${isHovered ? 'hovered' : ''} ${isPlayHover ? 'play-hovered' : ''}`} ref={ringRef}>
        {hoverText && <span className="custom-cursor-text">{hoverText}</span>}
      </div>
    </>
  )
}
