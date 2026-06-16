import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import './App.css'

import Navigation from './components/Navigation'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Services from './components/Services'
import FeaturedWork from './components/FeaturedWork'
import Testimonials from './components/Testimonials'
import Results from './components/Results'
import WhyTrustUs from './components/WhyTrustUs'
import Process from './components/Process'
import BehindTheScenes from './components/BehindTheScenes'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import BackgroundAnimation from './components/BackgroundAnimation'
import ConsultationModal from './components/ConsultationModal'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const handleOpenModal = () => setIsModalOpen(true)
    window.addEventListener('open-consultation', handleOpenModal)
    return () => window.removeEventListener('open-consultation', handleOpenModal)
  }, [])

  useEffect(() => {
    // ---- Lenis Smooth Scroll ----
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // ---- Magnetic Cursor ----
    const cursor = cursorRef.current
    let cursorX = 0
    let cursorY = 0
    let targetX = 0
    let targetY = 0

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      if (cursor) cursor.classList.add('visible')
    }

    const onMouseLeave = () => {
      if (cursor) cursor.classList.remove('visible')
    }

    if (!isTouchDevice) {
      document.addEventListener('mousemove', onMouseMove)
      document.addEventListener('mouseleave', onMouseLeave)

      // Smooth cursor follow
      const animateCursor = () => {
        cursorX += (targetX - cursorX) * 0.15
        cursorY += (targetY - cursorY) * 0.15
        if (cursor) {
          cursor.style.left = `${cursorX}px`
          cursor.style.top = `${cursorY}px`
        }
        requestAnimationFrame(animateCursor)
      }
      animateCursor()

      // Hover detection for interactive elements
      const interactiveEls = document.querySelectorAll('a, button, .service-card, .portfolio-item, .testimonial-card')
      interactiveEls.forEach((el) => {
        el.addEventListener('mouseenter', () => cursor?.classList.add('hovering'))
        el.addEventListener('mouseleave', () => cursor?.classList.remove('hovering'))
      })
    }

    // ---- GSAP Parallax on sections ----
    const sections = document.querySelectorAll('.section')
    sections.forEach((section) => {
      const orbs = section.querySelectorAll('.hero-orb, .final-cta-orb')
      orbs.forEach((orb, i) => {
        gsap.to(orb, {
          y: (i % 2 === 0 ? -80 : 80),
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      })
    })

    // ---- Magnetic Repulsion on Hero Stats ----
    const heroStats = document.querySelectorAll('.hero-stat')
    if (!isTouchDevice) {
      document.addEventListener('mousemove', (e) => {
        heroStats.forEach((stat) => {
          const rect = (stat as HTMLElement).getBoundingClientRect()
          const centerX = rect.left + rect.width / 2
          const centerY = rect.top + rect.height / 2
          const distX = e.clientX - centerX
          const distY = e.clientY - centerY
          const distance = Math.sqrt(distX * distX + distY * distY)

          if (distance < 200) {
            const force = (200 - distance) / 200
            const moveX = -(distX * force * 0.15)
            const moveY = -(distY * force * 0.15)
            gsap.to(stat, {
              x: moveX,
              y: moveY,
              duration: 0.5,
              ease: 'power2.out',
            })
          } else {
            gsap.to(stat, {
              x: 0,
              y: 0,
              duration: 0.8,
              ease: 'elastic.out(1, 0.5)',
            })
          }
        })
      })
    }

    // ---- Parallax depth on scroll for hero orbs ----
    gsap.to('.hero-orb-1', {
      y: -150,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      },
    })

    gsap.to('.hero-orb-2', {
      y: -80,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    })

    gsap.to('.hero-orb-3', {
      y: -200,
      x: -50,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 2,
      },
    })

    // ---- Scroll-driven hero content parallax ----
    gsap.to('.hero-content', {
      y: -60,
      opacity: 0.3,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: '80% top',
        scrub: 1,
      },
    })

    // ---- Global Background Parallax ----
    const handleMapParallax = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) * 0.05
      const y = (e.clientY - window.innerHeight / 2) * 0.05
      gsap.to('.background-map', {
        x: -x,
        y: -y,
        duration: 1.5,
        ease: 'power2.out',
        overwrite: 'auto'
      })
    }

    if (!isTouchDevice) {
      window.addEventListener('mousemove', handleMapParallax)
    }

    // Cleanup
    return () => {
      lenis.destroy()
      ScrollTrigger.getAll().forEach((t) => t.kill())
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      if (!isTouchDevice) {
        window.removeEventListener('mousemove', handleMapParallax)
      }
    }
  }, [])

  return (
    <>
      <div className="magnetic-cursor" ref={cursorRef} />
      <BackgroundAnimation />
      <div className="background-map">
        {Array.from({ length: 12 }).map((_, idx) => (
          <div
            key={idx}
            className="map-orange-dot"
            style={{
              top: `${[15, 35, 75, 45, 85, 25, 55, 65, 95, 5, 50, 70][idx]}%`,
              left: `${[10, 40, 20, 80, 50, 90, 30, 70, 15, 60, 85, 45][idx]}%`,
              animationDelay: `${idx * 0.35}s`
            }}
          />
        ))}
      </div>
      <Navigation />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <FeaturedWork />
      <Testimonials />
      <Results />
      <WhyTrustUs />
      <Process />
      <BehindTheScenes />
      <FinalCTA />
      <Footer />
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
