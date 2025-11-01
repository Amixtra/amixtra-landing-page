'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  { title: 'AI-Powered Learning', description: 'Advanced algorithms that adapt to your learning style', size: 'lg:col-span-2 lg:row-span-2' },
  { title: 'Real-Time Analytics', description: 'Track progress with detailed insights', size: 'lg:col-span-1' },
  { title: 'Smart Recommendations', description: 'Personalized content suggestions', size: 'lg:col-span-1' },
  { title: 'Interactive Problem Solving', description: 'Step-by-step guidance through complex problems', size: 'lg:col-span-2' },
  { title: 'Multi-Platform Sync', description: 'Seamless experience across all devices', size: 'lg:col-span-2' },
  { title: 'Collaborative Learning', description: 'Connect and learn with peers worldwide', size: 'lg:col-span-2 lg:row-span-2' }
]

export default function Product() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const explainRef = useRef<HTMLDivElement>(null)
  const bentoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const title = titleRef.current
      if (title) {
        gsap.from(title, {
          opacity: 0,
          scale: 0.5,
          duration: 1,
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        })

        // Hover animation for title
        const hoverTl = gsap.timeline({ paused: true })
        hoverTl.to(title, {
          scale: 1.05,
          rotationX: 10,
          textShadow: '0 10px 30px rgba(255,255,255,0.3)',
          duration: 0.5,
          ease: 'power2.out'
        })

        title.addEventListener('mouseenter', () => hoverTl.play())
        title.addEventListener('mouseleave', () => hoverTl.reverse())
      }

      gsap.from(explainRef.current, {
        opacity: 0,
        y: 100,
        duration: 1,
        scrollTrigger: {
          trigger: explainRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      })

      const cards = bentoRef.current?.children
      if (cards) {
        Array.from(cards).forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            scale: 0.8,
            y: 100,
            duration: 1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          })
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="product" className="py-40 px-8 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <h2 ref={titleRef} className="text-[clamp(3rem,8vw,6rem)] font-black text-center mb-24 tracking-tight cursor-pointer perspective-1000">
          Introducing <span className="bg-gradient-to-br from-white to-gray-600 bg-clip-text text-transparent">Algebrain</span>
        </h2>

        <div ref={explainRef} className="grid md:grid-cols-2 gap-24 mb-32 items-center">
          <div>
            <h3 className="text-[clamp(2rem,4vw,3rem)] font-black mb-8 tracking-tight">Revolutionizing Education with AI</h3>
            <p className="text-lg leading-relaxed text-gray-300 mb-6">
              Algebrain is our flagship AI-powered learning platform that transforms 
              the way students understand and master mathematics. Using cutting-edge 
              machine learning algorithms, we provide personalized learning experiences 
              that adapt to each student's unique pace and style.
            </p>
            <p className="text-lg leading-relaxed text-gray-300 mb-8">
              From basic arithmetic to advanced calculus, Algebrain breaks down complex 
              concepts into digestible lessons, provides instant feedback, and tracks 
              progress in real-time.
            </p>
            <button className="mt-8 px-10 py-5 text-base font-bold tracking-wider bg-white text-black inline-flex items-center gap-4 transition-all duration-400 hover:scale-105 hover:shadow-[0_10px_40px_rgba(255,255,255,0.3)]">
              <span>Try Algebrain Free</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L10 4M16 10L10 16" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-[300px] h-[300px] border-2 border-white/20 flex items-center justify-center relative animate-spin-slow">
              <div className="text-6xl font-black z-10 animate-float">AI</div>
              <div className="absolute w-full h-full border-2 border-white/30 animate-pulse-ring"></div>
            </div>
          </div>
        </div>

        <h3 className="text-[clamp(2rem,5vw,3rem)] font-black text-center mb-16 tracking-tight">Powerful Features</h3>

        <div ref={bentoRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[250px] gap-6">
          {features.map((feature, index) => (
            <div key={index} className={`${feature.size} bg-white/[0.02] border border-white/10 p-10 relative overflow-hidden cursor-pointer transition-all duration-400 hover:border-white/30 hover:-translate-y-4 perspective-1000 group`}>
              <div className="text-base font-light text-white/30 mb-4 tracking-[0.1em] uppercase">0{index + 1}</div>
              <h4 className="text-[clamp(1.3rem,2vw,1.8rem)] font-black mb-4 tracking-tight relative z-10">{feature.title}</h4>
              <p className="text-base leading-relaxed text-gray-400 relative z-10">{feature.description}</p>
              <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] -translate-x-1/2 -translate-y-1/2 transition-all duration-600 rounded-full group-hover:w-[400px] group-hover:h-[400px]"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
