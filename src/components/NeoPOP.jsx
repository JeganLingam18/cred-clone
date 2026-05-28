import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const neoCards = [
  {
    title: 'CRED Black',
    subtitle: 'Exclusive membership card',
    tag: 'Invite Only',
    bg: 'linear-gradient(135deg, #1a1a1a 0%, #2d2410 50%, #1a1a1a 100%)',
    border: '#d4af37',
    accent: '#d4af37',
    chip: '💳',
    number: '**** **** **** 8421',
  },
  {
    title: 'CRED Mint',
    subtitle: 'Zero-cost EMI card',
    tag: 'Best Rates',
    bg: 'linear-gradient(135deg, #0a1a14 0%, #0d2d1f 50%, #0a1a14 100%)',
    border: '#06d6a0',
    accent: '#06d6a0',
    chip: '🌿',
    number: '**** **** **** 3190',
  },
  {
    title: 'CRED Cash',
    subtitle: 'Personal line of credit',
    tag: 'Instant',
    bg: 'linear-gradient(135deg, #0e0a1a 0%, #1a0d2d 50%, #0e0a1a 100%)',
    border: '#4361ee',
    accent: '#4361ee',
    chip: '⚡',
    number: '**** **** **** 5577',
  },
]

function NeoCard({ card, index }) {
  const [hovered, setHovered] = useState(false)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setRotateX(-y * 15)
    setRotateY(x * 15)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1000"
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setRotateX(0); setRotateY(0) }}
    >
      <motion.div
        animate={{
          rotateX: hovered ? rotateX : 0,
          rotateY: hovered ? rotateY : 0,
          scale: hovered ? 1.04 : 1,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative rounded-2xl overflow-hidden cursor-pointer"
        style={{
          background: card.bg,
          border: `1px solid ${card.border}40`,
          boxShadow: hovered
            ? `0 30px 80px rgba(0,0,0,0.6), 0 0 40px ${card.accent}25, inset 0 1px 0 ${card.accent}20`
            : `0 10px 40px rgba(0,0,0,0.4), inset 0 1px 0 ${card.accent}10`,
          transformStyle: 'preserve-3d',
          minHeight: '220px',
        }}
      >
        {/* Holographic shimmer */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background: `linear-gradient(135deg, ${card.accent}08 0%, transparent 50%, ${card.accent}06 100%)`,
          }}
        />

        <div className="relative p-7 flex flex-col justify-between h-full" style={{ minHeight: '220px' }}>
          {/* Top row */}
          <div className="flex items-start justify-between">
            <div>
              <span
                className="font-mono text-xs tracking-widest uppercase px-2 py-1 rounded-sm"
                style={{ color: card.accent, background: `${card.accent}12`, border: `1px solid ${card.accent}20` }}
              >
                {card.tag}
              </span>
            </div>
            <span className="text-3xl">{card.chip}</span>
          </div>

          {/* Card number */}
          <div>
            <p className="font-mono text-sm tracking-widest text-white/50 mb-4">{card.number}</p>
            <div>
              <h3 className="font-display font-bold text-2xl" style={{ color: card.accent }}>{card.title}</h3>
              <p className="font-body text-sm text-white/50 mt-1">{card.subtitle}</p>
            </div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5"
          style={{ background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)` }}
        />
      </motion.div>
    </motion.div>
  )
}

export default function NeoPOP() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="rewards" className="relative py-32 bg-cred-surface overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="orb w-96 h-96 bg-cred-gold top-0 right-0 opacity-5" />
      <div className="noise-overlay" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left – text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-12 bg-gold-gradient" />
              <span className="font-mono text-xs text-cred-gold tracking-widest uppercase">NeoPOP Design System</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="section-heading text-cred-text mb-6"
            >
              Premium cards,
              <br />
              <span className="gold-text">crafted for</span>
              <br />
              the elite.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="font-body text-lg text-cred-muted leading-relaxed mb-10"
            >
              CRED's NeoPOP design system brings depth, motion, and premium 
              aesthetics to every touchpoint. Every element is intentional, 
              every interaction — delightful.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-4 mb-10"
            >
              {[
                { label: 'Glassmorphism', icon: '🪟' },
                { label: '3D Interactions', icon: '🎯' },
                { label: 'Bold Typography', icon: '✍️' },
                { label: 'Smooth Motion', icon: '🌊' },
              ].map((item) => (
                <div key={item.label} className="glass rounded-lg p-3 flex items-center gap-2">
                  <span>{item.icon}</span>
                  <span className="font-body text-sm text-cred-muted">{item.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="neo-btn px-8 py-4 text-sm rounded-sm"
            >
              Apply for a Card
            </motion.button>
          </div>

          {/* Right – neo cards */}
          <div className="flex flex-col gap-5">
            {neoCards.map((card, i) => (
              <NeoCard key={card.title} card={card} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
