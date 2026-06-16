import { useEffect, useRef } from 'react'

interface LightLeak {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  colorStart: string
  colorMiddle: string
  angle: number
  speed: number
  baseX: number
  baseY: number
}

interface DustMote {
  x: number
  y: number
  vx: number
  vy: number
  baseVx: number
  baseVy: number
  radius: number
  alpha: number
  color: string
}

export default function BackgroundAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let lightLeaks: LightLeak[] = []
    let dustMotes: DustMote[] = []

    // Mouse tracking
    const mouse = {
      x: null as number | null,
      y: null as number | null,
      targetX: null as number | null,
      targetY: null as number | null,
      radius: 160,
    }

    // Scroll tracking
    let lastScrollY = window.scrollY
    let scrollVelocity = 0

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1
      const width = window.innerWidth
      const height = window.innerHeight

      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.scale(dpr, dpr)
      initScene()
    }

    const initScene = () => {
      const width = window.innerWidth
      const height = window.innerHeight

      // 1. Initialize Light Leaks (Aurora blobs)
      lightLeaks = [
        {
          x: width * 0.25,
          y: height * 0.3,
          vx: 0,
          vy: 0,
          radius: Math.min(width, height) * 0.45,
          colorStart: 'rgba(217, 119, 6, 0.06)', // warm amber
          colorMiddle: 'rgba(245, 158, 11, 0.02)',
          angle: Math.random() * Math.PI * 2,
          speed: 0.002,
          baseX: width * 0.25,
          baseY: height * 0.3,
        },
        {
          x: width * 0.75,
          y: height * 0.2,
          vx: 0,
          vy: 0,
          radius: Math.min(width, height) * 0.5,
          colorStart: 'rgba(245, 158, 11, 0.05)', // light gold
          colorMiddle: 'rgba(253, 230, 138, 0.01)',
          angle: Math.random() * Math.PI * 2,
          speed: 0.0015,
          baseX: width * 0.75,
          baseY: height * 0.2,
        },
        {
          x: width * 0.5,
          y: height * 0.75,
          vx: 0,
          vy: 0,
          radius: Math.min(width, height) * 0.55,
          colorStart: 'rgba(217, 119, 6, 0.04)',
          colorMiddle: 'rgba(251, 146, 60, 0.01)',
          angle: Math.random() * Math.PI * 2,
          speed: 0.001,
          baseX: width * 0.5,
          baseY: height * 0.75,
        },
      ]

      // 2. Initialize Dust Motes
      const count = width < 768 ? 25 : 55
      dustMotes = []
      const colors = ['rgba(245, 158, 11, 0.35)', 'rgba(254, 243, 199, 0.45)', 'rgba(255, 255, 255, 0.3)']

      for (let i = 0; i < count; i++) {
        const radius = Math.random() * 1.5 + 0.6 // 0.6px to 2.1px
        const baseVx = (Math.random() - 0.5) * 0.25
        const baseVy = -(Math.random() * 0.35 + 0.15) // Slow upward drift

        dustMotes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: baseVx,
          vy: baseVy,
          baseVx,
          baseVy,
          radius,
          alpha: Math.random() * 0.3 + 0.15,
          color: colors[Math.floor(Math.random() * colors.length)],
        })
      }
    }

    const animate = () => {
      const width = window.innerWidth
      const height = window.innerHeight

      ctx.clearRect(0, 0, width, height)

      // Friction for scroll velocity
      scrollVelocity *= 0.92

      // Lerp mouse coordinates
      if (mouse.targetX !== null && mouse.targetY !== null) {
        if (mouse.x === null || mouse.y === null) {
          mouse.x = mouse.targetX
          mouse.y = mouse.targetY
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.08
          mouse.y += (mouse.targetY - mouse.y) * 0.08
        }
      } else {
        mouse.x = null
        mouse.y = null
      }

      // Draw Light Leaks (Soft Radial Glows)
      lightLeaks.forEach((leak) => {
        // Slow idle movement
        leak.angle += leak.speed
        const driftX = Math.cos(leak.angle) * 45
        const driftY = Math.sin(leak.angle) * 45

        let targetX = leak.baseX + driftX
        let targetY = leak.baseY + driftY

        // Pull towards mouse slightly if active
        if (mouse.x !== null && mouse.y !== null) {
          targetX += (mouse.x - leak.baseX) * 0.18
          targetY += (mouse.y - leak.baseY) * 0.18
        }

        // Apply velocities with smooth lerping
        leak.x += (targetX - leak.x) * 0.03
        leak.y += (targetY - leak.y) * 0.03 + scrollVelocity * 0.12

        // Drawing radial gradient glow
        const grad = ctx.createRadialGradient(leak.x, leak.y, 0, leak.x, leak.y, leak.radius)
        grad.addColorStop(0, leak.colorStart)
        grad.addColorStop(0.4, leak.colorMiddle)
        grad.addColorStop(1, 'transparent')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(leak.x, leak.y, leak.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      // Draw Dust Motes (Cinematic bokeh dust)
      dustMotes.forEach((mote) => {
        // Natural drift velocity + scroll parallax
        mote.x += mote.vx
        mote.y += mote.vy + scrollVelocity * 0.22

        // Return to base drift speeds
        mote.vx += (mote.baseVx - mote.vx) * 0.03
        mote.vy += (mote.baseVy - mote.vy) * 0.03

        // Mouse repulsion
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mote.x - mouse.x
          const dy = mote.y - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius
            const angle = Math.atan2(dy, dx)
            // Push away gently
            mote.vx += Math.cos(angle) * force * 0.5
            mote.vy += Math.sin(angle) * force * 0.5
          }
        }

        // Wrap around screen boundaries
        if (mote.x < -10) mote.x = width + 10
        if (mote.x > width + 10) mote.x = -10
        if (mote.y < -10) mote.y = height + 10
        if (mote.y > height + 10) mote.y = -10

        // Draw soft dust particle
        ctx.beginPath()
        ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2)
        ctx.fillStyle = mote.color
        ctx.globalAlpha = mote.alpha
        ctx.fill()
      })

      // Reset global alpha
      ctx.globalAlpha = 1.0

      animationFrameId = requestAnimationFrame(animate)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX
      mouse.targetY = e.clientY
    }

    const handleMouseLeave = () => {
      mouse.targetX = null
      mouse.targetY = null
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const delta = currentScrollY - lastScrollY
      scrollVelocity += delta
      lastScrollY = currentScrollY
    }

    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('scroll', handleScroll)

    resizeCanvas()
    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="background-canvas" />
}
