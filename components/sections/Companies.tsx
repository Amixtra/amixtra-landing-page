'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const companies = [
  'MICROSOFT', 'APPLE', 'GOOGLE', 'AMAZON', 'META',
  'TESLA', 'NVIDIA', 'NETFLIX', 'ADOBE', 'SPOTIFY'
]

export default function Companies() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 100,
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1
        }
      })

      const track = trackRef.current
      if (track) {
        const width = track.scrollWidth
        gsap.to(track, {
          x: -width / 2,
          duration: 40,
          repeat: -1,
          ease: 'none'
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-40 px-8 bg-black border-t border-b border-white/10 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none"></div>
      
      <h2 ref={titleRef} className="text-[clamp(2.5rem,6vw,4rem)] font-black text-center mb-24 tracking-tight">
        Trusted By Industry Leaders
      </h2>
      
      <div className="overflow-hidden relative py-12" style={{
        maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
      }}>
        <div ref={trackRef} className="flex gap-32 w-fit">
          {[...companies, ...companies, ...companies].map((company, index) => (
            <div key={index} className="relative py-10 px-16 bg-white/[0.02] border border-white/10 flex items-center justify-center min-w-[250px]">
              <div className="text-[clamp(2rem,3vw,2.5rem)] font-black tracking-tight text-white/30">
                {company}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
