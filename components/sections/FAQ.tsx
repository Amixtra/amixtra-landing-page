'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  { question: 'What is Amixtra?', answer: 'Amixtra is a cutting-edge technology company specializing in AI-powered educational solutions. We create innovative products that transform the way people learn and grow.' },
  { question: 'How does Algebrain work?', answer: 'Algebrain uses advanced machine learning algorithms to analyze your learning patterns and adapt content to your needs. It provides personalized lessons, instant feedback, and tracks your progress in real-time.' },
  { question: 'Is there a free trial available?', answer: 'Yes! We offer a 14-day free trial with full access to all Algebrain features. No credit card required to start.' },
  { question: 'What subjects does Algebrain cover?', answer: 'Algebrain currently covers mathematics from basic arithmetic to advanced calculus, including algebra, geometry, trigonometry, and statistics. We\'re constantly expanding to new subjects.' },
  { question: 'Can I use Algebrain on multiple devices?', answer: 'Absolutely! Algebrain syncs seamlessly across all your devices - desktop, tablet, and mobile. Your progress is always saved and accessible anywhere.' },
  { question: 'How do I get started?', answer: 'Simply sign up for a free account, complete a quick assessment to help us understand your level, and start learning immediately. Our AI will guide you through personalized lessons.' }
]

export default function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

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
          scale: 1.08,
          rotationX: -5,
          color: '#ffffff',
          textShadow: '0 5px 20px rgba(255,255,255,0.4)',
          duration: 0.5,
          ease: 'back.out(1.2)'
        })

        title.addEventListener('mouseenter', () => hoverTl.play())
        title.addEventListener('mouseleave', () => hoverTl.reverse())
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="faq" className="py-40 px-8 bg-black border-t border-white/10">
      <div className="max-w-4xl mx-auto">
        <h2 ref={titleRef} className="text-[clamp(3rem,8vw,5rem)] font-black text-center mb-24 tracking-tight cursor-pointer perspective-1000">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/10 p-8 cursor-pointer transition-all duration-400 hover:border-white/30 relative overflow-hidden"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="absolute inset-0 bg-white/[0.03] -translate-x-full transition-transform duration-400 hover:translate-x-0"></div>
              
              <div className="flex justify-between items-center gap-8 relative z-10">
                <h3 className="text-[clamp(1.2rem,2.5vw,1.5rem)] font-bold tracking-tight">{faq.question}</h3>
                <div className="w-[30px] h-[30px] relative flex-shrink-0">
                  <span className={`absolute top-1/2 left-1/2 w-5 h-0.5 bg-white -translate-x-1/2 -translate-y-1/2 transition-all duration-300`}></span>
                  <span className={`absolute top-1/2 left-1/2 w-5 h-0.5 bg-white -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${openIndex === index ? 'rotate-0 opacity-0' : 'rotate-90'}`}></span>
                </div>
              </div>
              
              <div className={`overflow-hidden transition-all duration-400 relative z-10 ${openIndex === index ? 'max-h-[500px] mt-6' : 'max-h-0'}`}>
                <p className="text-base leading-relaxed text-gray-400">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
