import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useCustomCursor } from './hooks/useCustomCursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Stats from './components/Stats'
import NeoPOP from './components/NeoPOP'
import Testimonials from './components/Testimonials'
import Security from './components/Security'
import Download from './components/Download'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)
  const { cursorRef, followerRef } = useCustomCursor()

  return (
    <>
      {/* Custom cursor */}
      <div ref={cursorRef} className="cursor hidden md:block" />
      <div ref={followerRef} className="cursor-follower hidden md:block" />

      {/* Loader */}
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Main content */}
      {!loading && (
        <div className="relative">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Features />
            <Stats />
            <NeoPOP />
            <Testimonials />
            <Security />
            <Download />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}
