'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Clean animated lines
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const lines: Array<{
      x1: number
      y1: number
      x2: number
      y2: number
      progress: number
      speed: number
    }> = []

    // Create animated lines
    for (let i = 0; i < 20; i++) {
      lines.push({
        x1: Math.random() * canvas.width,
        y1: Math.random() * canvas.height,
        x2: Math.random() * canvas.width,
        y2: Math.random() * canvas.height,
        progress: 0,
        speed: Math.random() * 0.005 + 0.002
      })
    }

    let animationId: number

    const animate = () => {
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
      ctx.lineWidth = 1
      ctx.lineCap = 'round'

      lines.forEach(line => {
        line.progress += line.speed
        if (line.progress > 1) {
          line.progress = 0
          line.x1 = Math.random() * canvas.width
          line.y1 = Math.random() * canvas.height
          line.x2 = Math.random() * canvas.width
          line.y2 = Math.random() * canvas.height
        }

        const currentX = line.x1 + (line.x2 - line.x1) * line.progress
        const currentY = line.y1 + (line.y2 - line.y1) * line.progress

        ctx.beginPath()
        ctx.moveTo(line.x1, line.y1)
        ctx.lineTo(currentX, currentY)
        ctx.stroke()
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 })
      
      // Title animation
      const title = titleRef.current
      if (title) {
        const text = title.textContent || ''
        title.innerHTML = text.split('').map(char => 
          `<span class="inline-block origin-center">${char === ' ' ? '&nbsp;' : char}</span>`
        ).join('')

        const letters = title.querySelectorAll('span')
        
        tl.from(letters, {
          y: 100,
          opacity: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out'
        })
      }

      // Subtitle animation
      tl.from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.5')

      // Parallax scroll effect
      gsap.to(heroRef.current, {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      })

    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Animated lines background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Main content */}
      <div className="relative z-10 text-center px-8">
        <h1 
          ref={titleRef} 
          className="text-[clamp(4rem,15vw,12rem)] font-black tracking-tighter leading-[0.9] mb-4 text-white"
        >
          Amixtra
        </h1>
        
        <p 
          ref={subtitleRef} 
          className="text-[clamp(1rem,2.5vw,1.5rem)] font-light tracking-[0.2em] uppercase text-gray-400"
        >
          Together · We Build Beyond
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10">
        <span className="text-xs tracking-[0.2em] uppercase text-gray-600">Scroll</span>
        <div className="w-px h-[60px] bg-gradient-to-b from-white to-transparent opacity-50"></div>
      </div>
    </section>
  )
}
