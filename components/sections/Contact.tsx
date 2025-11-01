'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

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
          scale: 1.1,
          rotationY: -3,
          color: '#ffffff',
          textShadow: '0 0 30px rgba(255,255,255,0.6)',
          letterSpacing: '0.05em',
          duration: 0.6,
          ease: 'power3.out'
        })

        title.addEventListener('mouseenter', () => hoverTl.play())
        title.addEventListener('mouseleave', () => hoverTl.reverse())
      }

      gsap.from(formRef.current, {
        opacity: 0,
        y: 100,
        duration: 1,
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      // Using Web3Forms API - Free email service for static sites
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY',
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to: 'mikoshimizutanibusiness@gmail.com'
        })
      })

      const result = await response.json()

      if (result.success) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 3000)
      }
    } catch (error) {
      console.error('Error sending email:', error)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section ref={sectionRef} id="contact" className="py-40 px-8 bg-black border-t border-white/10 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto">
        <h2 ref={titleRef} className="text-[clamp(3rem,8vw,6rem)] font-black tracking-tight text-center cursor-pointer perspective-1000">
          Get In Touch
        </h2>
        <p className="text-center text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Have a project in mind? Let's discuss how we can help bring your vision to life.
        </p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="group">
              <h3 className="text-2xl font-black mb-4 tracking-tight">Email</h3>
              <a href="mailto:mikoshimizutanibusiness@gmail.com" className="text-xl text-gray-400 hover:text-white transition-colors duration-300 block break-all">
                mikoshimizutanibusiness@gmail.com
              </a>
            </div>

            <div className="group">
              <h3 className="text-2xl font-black mb-4 tracking-tight">Follow Us</h3>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.linkedin.com/company/amixtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 inline-block"
                >
                  LinkedIn →
                </a>
                <a
                  href="https://instagram.com/official.amixtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 inline-block"
                >
                  Instagram →
                </a>
                <a
                  href="https://facebook.com/official.amixtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 inline-block"
                >
                  Facebook →
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full px-6 py-4 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-all duration-300 font-medium"
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full px-6 py-4 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-all duration-300 font-medium"
              />
            </div>

            <div>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full px-6 py-4 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-all duration-300 font-medium"
              />
            </div>

            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                required
                rows={6}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-all duration-300 resize-none font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full px-8 py-5 bg-white text-black font-bold tracking-wider uppercase transition-all duration-300 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
            >
              {status === 'sending' && 'Sending...'}
              {status === 'success' && '✓ Message Sent!'}
              {status === 'error' && '✗ Error - Try Again'}
              {status === 'idle' && (
                <>
                  Send Message
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M4 10H16M16 10L10 4M16 10L10 16" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </>
              )}
            </button>

            {status === 'success' && (
              <p className="text-center text-green-400 text-sm">
                Thank you! We'll get back to you soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
