'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Loader() {
  const loaderRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const barsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(counterRef.current, {
        innerHTML: 100,
        duration: 3,
        snap: { innerHTML: 1 },
        ease: 'power2.inOut'
      })

      gsap.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
      })

      const bars = barsRef.current?.children
      if (bars) {
        gsap.from(bars, {
          scaleY: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          transformOrigin: 'bottom'
        })

        gsap.to(bars, {
          scaleY: 0,
          stagger: 0.1,
          duration: 0.8,
          delay: 2.5,
          ease: 'power3.in',
          transformOrigin: 'top'
        })
      }

      gsap.to(loaderRef.current, {
        y: '-100%',
        duration: 1,
        delay: 3,
        ease: 'power4.inOut'
      })
    }, loaderRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={loaderRef} className="fixed top-0 left-0 w-full h-screen bg-black z-[9999] flex items-center justify-center overflow-hidden">
      <div className="relative z-10 text-center">
        <div ref={textRef} className="text-[clamp(3rem,10vw,8rem)] font-black tracking-tighter mb-8 bg-gradient-to-r from-white via-gray-600 to-white bg-[length:200%_100%] bg-clip-text text-transparent animate-shimmer">
          Amixtra
        </div>
        <div className="text-[clamp(2rem,5vw,4rem)] font-light tracking-[0.2em] text-white">
          <span ref={counterRef}>0</span>%
        </div>
      </div>
      <div ref={barsRef} className="absolute bottom-0 left-0 w-full h-full flex gap-0 z-0">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="flex-1 bg-white/5 border-r border-white/10"></div>
        ))}
      </div>
    </div>
  )
}
