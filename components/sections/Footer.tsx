'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null)
  const brandRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(brandRef.current, {
        scale: 0.5,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1
        }
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} id="contact" className="bg-black border-t border-white/10 px-8 pt-24 pb-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_auto] gap-16 mb-16">
        <div ref={brandRef}>
          <h3 className="text-5xl font-black mb-2 tracking-tight">Amixtra</h3>
          <p className="text-gray-400 text-sm tracking-[0.1em] uppercase">Together · We Build Beyond</p>
        </div>
        
        <div className="flex gap-16">
          <div>
            <h4 className="text-base font-bold mb-6 tracking-[0.1em] uppercase">Company</h4>
            <a href="#about" className="block text-gray-400 no-underline mb-4 transition-colors duration-300 hover:text-white">About</a>
            <a href="#team" className="block text-gray-400 no-underline mb-4 transition-colors duration-300 hover:text-white">Team</a>
            <a href="#careers" className="block text-gray-400 no-underline mb-4 transition-colors duration-300 hover:text-white">Careers</a>
          </div>
          <div>
            <h4 className="text-base font-bold mb-6 tracking-[0.1em] uppercase">Connect</h4>
            <a href="https://instagram.com/official.amixtra" className="block text-gray-400 no-underline mb-4 transition-colors duration-300 hover:text-white">Instagram</a>
            <a href="https://facebook.com/official.amixtra" className="block text-gray-400 no-underline mb-4 transition-colors duration-300 hover:text-white">Facebook</a>
            <a href="https://www.linkedin.com/company/amixtra" className="block text-gray-400 no-underline mb-4 transition-colors duration-300 hover:text-white">LinkedIn</a>
          </div>
        </div>
      </div>
      
      <div className="text-center pt-8 border-t border-white/10 text-gray-600 text-sm">
        <p>&copy; 2025 Amixtra. All rights reserved.</p>
      </div>
    </footer>
  )
}
