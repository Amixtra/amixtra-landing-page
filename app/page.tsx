'use client'

import { useState, useEffect } from 'react'
import Loader from '@/components/ui/Loader'
import Navbar from '@/components/ui/Navbar'
import Cursor from '@/components/ui/Cursor'
import Hero from '@/components/sections/Hero'
import Companies from '@/components/sections/Companies'
import About from '@/components/sections/About'
import Product from '@/components/sections/Product'

import Blog from '@/components/sections/Blog'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading && <Loader />}
      <Navbar />
      <Cursor />
      <main>
        <Hero />
        <Companies />
        <About />
        <Product />
        <Blog />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
