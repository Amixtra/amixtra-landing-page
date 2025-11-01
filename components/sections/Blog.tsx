'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const posts = [
  { title: 'The Future of AI in Education', excerpt: 'Exploring how artificial intelligence is revolutionizing the way we learn and teach.', date: 'Nov 1, 2025', size: 'lg:col-span-2 lg:row-span-2' },
  { title: 'Building Algebrain', excerpt: 'Behind the scenes of our flagship product development.', date: 'Oct 28, 2025', size: 'lg:col-span-1' },
  { title: 'Machine Learning Basics', excerpt: 'A beginner-friendly guide to understanding ML concepts.', date: 'Oct 25, 2025', size: 'lg:col-span-1' },
  { title: 'Design Thinking in Tech', excerpt: 'How we approach problem-solving with a design-first mindset.', date: 'Oct 20, 2025', size: 'lg:col-span-2' },
  { title: 'Scaling EdTech Solutions', excerpt: 'Lessons learned from growing our platform to millions of users.', date: 'Oct 15, 2025', size: 'lg:col-span-2' },
  { title: 'The Power of Personalization', excerpt: 'Why adaptive learning is the key to educational success.', date: 'Oct 10, 2025', size: 'lg:col-span-2 lg:row-span-2' }
]

export default function Blog() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const title = titleRef.current
      if (title) {
        gsap.from(title, {
          opacity: 0,
          y: 100,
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
          rotationZ: 2,
          color: '#ffffff',
          letterSpacing: '0.1em',
          duration: 0.4,
          ease: 'power2.out'
        })

        title.addEventListener('mouseenter', () => hoverTl.play())
        title.addEventListener('mouseleave', () => hoverTl.reverse())
      }

      const cards = gridRef.current?.children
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
    <section ref={sectionRef} id="blog" className="py-40 px-8 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <h2 ref={titleRef} className="text-[clamp(3rem,8vw,5rem)] font-black text-center mb-24 tracking-tight cursor-pointer perspective-1000">Latest Insights</h2>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[280px] gap-6">
          {posts.map((post, index) => (
            <div key={index} className={`${post.size} bg-white/[0.02] border border-white/10 p-10 relative overflow-hidden cursor-pointer transition-all duration-400 hover:border-white/30 hover:-translate-y-4 perspective-1000 flex flex-col group`}>
              <div className="text-sm text-white/40 mb-4 tracking-[0.1em] uppercase font-bold">{post.date}</div>
              <h3 className="text-[clamp(1.3rem,2vw,1.8rem)] font-black mb-4 tracking-tight leading-tight relative z-10">{post.title}</h3>
              <p className="text-base leading-relaxed text-gray-400 relative z-10 flex-grow">{post.excerpt}</p>
              <div className="text-sm font-bold text-white mt-6 relative z-10 transition-transform duration-300 group-hover:translate-x-3">
                Read More →
              </div>
              <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] -translate-x-1/2 -translate-y-1/2 transition-all duration-600 rounded-full group-hover:w-[400px] group-hover:h-[400px]"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
