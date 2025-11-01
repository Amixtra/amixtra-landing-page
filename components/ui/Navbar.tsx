'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Navbar() {
  const navRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuItemsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate in smoothly after a short delay
      gsap.fromTo(navRef.current, 
        {
          y: -20,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.5,
          ease: 'power3.out'
        }
      )

      ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        onEnter: () => navRef.current?.classList.add('scrolled'),
        onLeaveBack: () => navRef.current?.classList.remove('scrolled')
      })
    }, navRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (menuOpen) {
      // Open menu with circle animation
      gsap.to(menuRef.current, {
        clipPath: 'circle(150% at 100% 0%)',
        duration: 0.8,
        ease: 'power4.inOut'
      })

      // Animate menu items in
      const items = menuItemsRef.current?.children
      if (items) {
        gsap.fromTo(items, 
          {
            x: 50,
            opacity: 0
          },
          {
            x: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.5,
            delay: 0.4,
            ease: 'power3.out'
          }
        )
      }
    } else {
      // Close menu
      gsap.to(menuRef.current, {
        clipPath: 'circle(0% at 100% 0%)',
        duration: 0.8,
        ease: 'power4.inOut'
      })
    }
  }, [menuOpen])

  return (
    <>
      <nav ref={navRef} className={`fixed top-0 left-0 w-full px-8 md:px-16 py-8 flex justify-between items-center z-[1000] transition-all duration-300 ${menuOpen ? 'bg-transparent border-none' : 'bg-black/80 backdrop-blur-md border-b border-white/10'}`}>
        <div className={`text-2xl font-black tracking-tight cursor-pointer transition-all duration-300 hover:scale-105 ${menuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          Amixtra
        </div>
        
        <div className={`hidden md:flex gap-12 transition-all duration-300 ${menuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          {['Home', 'About', 'Product', 'Team', 'Blog', 'FAQ'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium tracking-[0.1em] uppercase relative transition-colors duration-300 hover:text-white after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-px after:bg-white after:transition-all after:duration-300 hover:after:w-full">
              {item}
            </a>
          ))}
        </div>

        <button 
          className="w-10 h-10 flex flex-col justify-center gap-1.5 p-0 z-[1001] relative"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-full h-0.5 transition-all duration-300 origin-center ${menuOpen ? 'bg-black rotate-45 translate-y-2' : 'bg-white'}`}></span>
          <span className={`w-full h-0.5 transition-all duration-300 ${menuOpen ? 'opacity-0 bg-black' : 'bg-white opacity-100'}`}></span>
          <span className={`w-full h-0.5 transition-all duration-300 origin-center ${menuOpen ? 'bg-black -rotate-45 -translate-y-2' : 'bg-white'}`}></span>
        </button>
      </nav>

      <div ref={menuRef} className="fixed top-0 left-0 w-full h-screen bg-white z-[999] flex items-center justify-center px-8 md:px-16" style={{ clipPath: 'circle(0% at 100% 0%)' }}>
        <div className="max-w-4xl mx-auto w-full">
          <div ref={menuItemsRef} className="flex flex-col gap-8 md:gap-12">
            {[
              { num: '01', label: 'Home' },
              { num: '02', label: 'About' },
              { num: '03', label: 'Team' },
              { num: '04', label: 'Contact' }
            ].map((item) => (
              <a 
                key={item.num} 
                href={`#${item.label.toLowerCase()}`} 
                onClick={() => setMenuOpen(false)} 
                className="group flex items-center gap-8 md:gap-12 no-underline text-black transition-all duration-300 hover:translate-x-8 py-4"
              >
                <span className="text-lg md:text-xl font-light text-gray-400 min-w-[3rem] transition-colors duration-300 group-hover:text-black">
                  {item.num}
                </span>
                <span className="text-[clamp(3rem,8vw,6rem)] font-black tracking-tight leading-none transition-all duration-300 group-hover:tracking-wide">
                  {item.label}
                </span>
              </a>
            ))}
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mt-16 pt-12 border-t-2 border-black/10">
            <div className="flex flex-wrap gap-8">
              <a 
                href="https://www.linkedin.com/company/amixtra"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black no-underline text-sm font-bold tracking-[0.1em] uppercase transition-all duration-300 hover:text-gray-600 hover:tracking-[0.15em] relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
              >
                LinkedIn
              </a>
              <a 
                href="https://instagram.com/official.amixtra"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black no-underline text-sm font-bold tracking-[0.1em] uppercase transition-all duration-300 hover:text-gray-600 hover:tracking-[0.15em] relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
              >
                Instagram
              </a>
              <a 
                href="https://facebook.com/official.amixtra"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black no-underline text-sm font-bold tracking-[0.1em] uppercase transition-all duration-300 hover:text-gray-600 hover:tracking-[0.15em] relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
              >
                Facebook
              </a>
            </div>
            <a href="mailto:mikoshimizutanibusiness@gmail.com" className="text-lg font-medium text-gray-600 hover:text-black transition-colors duration-300 cursor-pointer">
              mikoshimizutanibusiness@gmail.com
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
