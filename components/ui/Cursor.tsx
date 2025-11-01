'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
      })

      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3
      })
    }

    const hoverEffect = () => {
      gsap.to(follower, {
        scale: 2,
        duration: 0.3
      })
    }

    const unhoverEffect = () => {
      gsap.to(follower, {
        scale: 1,
        duration: 0.3
      })
    }

    window.addEventListener('mousemove', moveCursor)

    const interactiveElements = document.querySelectorAll('a, button')
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', hoverEffect)
      el.addEventListener('mouseleave', unhoverEffect)
    })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', hoverEffect)
        el.removeEventListener('mouseleave', unhoverEffect)
      })
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="w-2.5 h-2.5 bg-white rounded-full fixed pointer-events-none z-[10000] mix-blend-difference -translate-x-1/2 -translate-y-1/2 hidden md:block"></div>
      <div ref={followerRef} className="w-10 h-10 border border-white rounded-full fixed pointer-events-none z-[10000] mix-blend-difference -translate-x-1/2 -translate-y-1/2 hidden md:block"></div>
    </>
  )
}
