import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiArrowRight, FiStar } from 'react-icons/fi'

const floatingCards = [
  { label: 'CRED Coins Earned', value: '₹4,200', icon: '🪙', color: '#d4af37', delay: 0 },
  { label: 'Credit Score', value: '812', icon: '📈', color: '#06d6a0', delay: 0.3 },
  { label: 'Cashback', value: '₹890', icon: '💎', color: '#4361ee', delay: 0.6 },
]

function FloatingCard({ card }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: card.delay + 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="glass-gold rounded-xl p-4 min-w-[160px] animate-float"
      style={{ animationDelay: `${card.delay}s` }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{card.icon}</span>
        <span className="font-mono text-xs text-cred-muted uppercase tracking-widest">{card.label}</span>
      </div>
      <div className="font-display font-bold text-2xl" style={{ color: card.color }}>
        {card.value}
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const words = ['CREDIT', 'REWARDED.']

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-cred-bg"
    >
      {/* Background orbs */}
      <div className="orb w-96 h-96 bg-cred-gold top-1/4 left-1/4 opacity-10" />
      <div className="orb w-64 h-64 bg-cred-blue bottom-1/3 right-1/4 opacity-8 animate-float-slow" />
      <div className="orb w-80 h-80 bg-cred-red top-1/2 right-1/3 opacity-6" />

      {/* Noise texture */}
      <div className="noise-overlay" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-2 mb-8"
        >
          <FiStar size={12} className="text-cred-gold" />
          <span className="font-mono text-xs text-cred-gold tracking-widest uppercase">
            Members-Only Club · Invite Only
          </span>
        </motion.div>

        {/* Main heading */}
        <div className="overflow-hidden mb-2">
          {['YOUR', 'CREDIT,'].map((word, i) => (
            <motion.div
              key={word}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="hero-heading text-cred-text leading-none">{word}</h1>
            </motion.div>
          ))}
          {words.map((word, i) => (
            <motion.div
              key={word}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="hero-heading gold-text leading-none">{word}</h1>
            </motion.div>
          ))}
        </div>

        {/* Subtext & CTA */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="max-w-md"
          >
            <p className="font-body text-lg text-cred-muted leading-relaxed mb-8">
              India's most rewarding credit card payment platform. Pay bills, earn CRED coins, 
              and unlock exclusive privileges — designed only for the creditworthy.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="neo-btn px-8 py-4 text-sm rounded-sm flex items-center gap-3 group">
                Download App
                <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="neo-btn-outline px-8 py-4 text-sm rounded-sm">
                Learn More
              </button>
            </div>

            {/* App store badges */}
            <div className="flex items-center gap-6 mt-8">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <FiStar key={i} size={12} className="text-cred-gold fill-current" />)}
                </div>
                <span className="font-mono text-xs text-cred-muted">4.8 App Store</span>
              </div>
              <div className="w-px h-4 bg-cred-border" />
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <FiStar key={i} size={12} className="text-cred-gold fill-current" />)}
                </div>
                <span className="font-mono text-xs text-cred-muted">4.7 Play Store</span>
              </div>
            </div>
          </motion.div>

          {/* Floating cards */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex flex-col gap-4 lg:items-end"
          >
            {floatingCards.map((card) => (
              <FloatingCard key={card.label} card={card} />
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs text-cred-muted tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-cred-gold to-transparent" />
        </motion.div>
      </motion.div>

      {/* Bottom marquee */}
      <div className="relative z-10 border-t border-cred-border overflow-hidden py-4">
        <div className="marquee-wrapper">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-12 pr-12">
              {['Pay Bills', 'Earn Coins', 'Credit Score', 'Rewards', 'Cashback', 'UPI Payments', 'CRED Coins', 'Exclusive Access', 'Premium Offers'].map((item) => (
                <span key={item} className="font-display text-sm font-semibold text-cred-muted tracking-widest uppercase whitespace-nowrap">
                  {item} <span className="text-cred-gold mx-4">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
