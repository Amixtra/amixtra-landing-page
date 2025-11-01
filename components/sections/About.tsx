'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const journeyTitleRef = useRef<HTMLHeadingElement>(null)
  const journeyTextRef = useRef<HTMLParagraphElement>(null)
  const photosRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      })

      gsap.from(textRef.current, {
        opacity: 0,
        y: 100,
        duration: 1.5,
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      })

      const cards = cardsRef.current?.children
      if (cards) {
        Array.from(cards).forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            y: 100,
            rotationY: -45,
            duration: 1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          })
        })
      }

      gsap.from(journeyTitleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: journeyTitleRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      })

      gsap.from(journeyTextRef.current, {
        opacity: 0,
        y: 100,
        duration: 1.5,
        scrollTrigger: {
          trigger: journeyTextRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      })

      const photos = photosRef.current?.children
      if (photos) {
        Array.from(photos).forEach((photo, index) => {
          gsap.from(photo, {
            opacity: 0,
            scale: 0.5,
            y: 50,
            duration: 0.8,
            delay: index * 0.2,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: photo,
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
    <section ref={sectionRef} id="about" className="py-40 px-8 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <h2 ref={titleRef} className="text-[clamp(3rem,8vw,6rem)] font-black mb-10 tracking-tight perspective-1000 text-center">
          About Amixtra
        </h2>

        <div className="mb-14">
          <p ref={textRef} className="text-[clamp(1.1rem,2.2vw,1.8rem)] leading-relaxed text-gray-300 font-light max-w-5xl mx-auto text-center mb-4">
            Amixtra is a company dedicated to driving innovation and technological advancements for a better world. With a focus on cutting-edge solutions, we aim to empower businesses and communities by transforming bold ideas into impactful realities. At Amixtra, we innovate with purpose to build a brighter, more sustainable future.
          </p>
          <div className="text-center">
            <p className="text-[clamp(1.1rem,2.2vw,1.8rem)] text-gray-400">
              a·mix·tra /əˈmɪkstrə/
            </p>
          </div>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-12 mb-32">
          {[
            { num: '01', title: 'Innovation', desc: 'Pushing boundaries with groundbreaking technology and creative solutions' },
            { num: '02', title: 'Excellence', desc: 'Delivering unparalleled quality in every project we undertake' },
            { num: '03', title: 'Impact', desc: 'Creating meaningful change that transforms businesses and industries' }
          ].map((card, i) => (
            <div key={i} className="p-12 border border-white/10 relative overflow-hidden cursor-pointer transition-all duration-400 hover:border-white/30 hover:-translate-y-4 hover:scale-105 perspective-1000">
              <div className="text-6xl font-black text-white/10 mb-4 leading-none relative z-10 transition-all duration-400 hover:text-white/20 hover:scale-110">
                {card.num}
              </div>
              <h3 className="text-3xl font-bold mb-4 tracking-tight relative z-10">{card.title}</h3>
              <p className="text-base leading-relaxed text-gray-400 relative z-10">{card.desc}</p>
              <div className="absolute top-1/2 left-1/2 w-0 h-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] -translate-x-1/2 -translate-y-1/2 transition-all duration-600 rounded-full hover:w-[500px] hover:h-[500px]"></div>
            </div>
          ))}
        </div>

        {/* Our Journey Section */}
        <div className="text-center">
          <h3 ref={journeyTitleRef} className="text-[clamp(2.5rem,6vw,4rem)] font-black mb-12 tracking-tight">
            Our Journey
          </h3>
          <p ref={journeyTextRef} className="text-[clamp(1.1rem,2.2vw,1.8rem)] leading-relaxed text-gray-300 font-light max-w-5xl mx-auto mb-16">
            In October 2024, Miko Shimizutani and Il Shin Jeon, two friends facing personal challenges, sought refuge in gaming. They spent countless hours on Discord, engaging in games and casual conversations as a way to escape their difficulties. However, as time went on, they recognized the need for a more productive outlet. Realizing they wanted to make a meaningful impact, they decided to redirect their energy toward a greater purpose. This transformative decision ultimately led to the founding of Amixtra, a company committed to driving innovation and creating positive change in the world, with Miko serving as CEO and Il Shin as CTO.
          </p>

          {/* Founders Photos */}
          <div ref={photosRef} className="flex flex-col sm:flex-row gap-12 justify-center items-center max-w-2xl mx-auto">
            {[
              { name: 'Miko Shimizutani', role: 'Co-Founder & CEO', image: '/miko-pfp.jpg' },
              { name: 'Il Shin Jeon', role: 'Co-Founder & CTO', image: '/jeon-pfp.jpg' }
            ].map((founder, index) => (
              <div
                key={index}
                className="group transition-all duration-300"
              >
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white/20 group-hover:border-white/40 transition-all duration-300 mb-4 bg-white/5">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to initials if image doesn't load
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      const parent = target.parentElement
                      if (parent) {
                        parent.innerHTML = `<div class="w-full h-full flex items-center justify-center text-4xl font-black text-white">${founder.name.split(' ').map(n => n[0]).join('')}</div>`
                      }
                    }}
                  />
                </div>
                <h4 className="text-xl font-bold mb-1">{founder.name}</h4>
                <p className="text-sm text-gray-400 uppercase tracking-wider">{founder.role}</p>
              </div>
            ))}
          </div>
        </div>


      </div>
    </section>
  )
}
