import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCreditCard, FiGift, FiTrendingUp, FiZap, FiAward, FiPercent } from 'react-icons/fi'

const features = [
  {
    icon: FiCreditCard,
    title: 'Credit Card Bill Payment',
    tag: 'Core Feature',
    desc: 'Pay all your credit card bills across 100+ banks in one place. Get reminders, track statements, and never miss a due date again.',
    highlight: '100+ Banks',
    color: '#d4af37',
    gradient: 'from-amber-500/10 to-transparent',
  },
  {
    icon: FiGift,
    title: 'CRED Coins & Rewards',
    tag: 'Earn More',
    desc: 'Every payment earns you CRED coins. Redeem them for cashback, travel vouchers, luxury products, and exclusive brand partnerships.',
    highlight: '1000+ Brands',
    color: '#06d6a0',
    gradient: 'from-emerald-500/10 to-transparent',
  },
  {
    icon: FiTrendingUp,
    title: 'Credit Score Tracking',
    tag: 'Smart Finance',
    desc: 'Monitor your credit score in real time. Get personalized insights, improvement tips, and financial health reports powered by AI.',
    highlight: 'Live Updates',
    color: '#4361ee',
    gradient: 'from-blue-500/10 to-transparent',
  },
  {
    icon: FiZap,
    title: 'UPI Payments',
    tag: 'Instant',
    desc: 'Send and receive money instantly with CRED Pay. Split bills, pay merchants, and transfer funds with premium UPI experience.',
    highlight: 'Zero Fees',
    color: '#f72585',
    gradient: 'from-pink-500/10 to-transparent',
  },
  {
    icon: FiAward,
    title: 'CRED Store',
    tag: 'Exclusive Access',
    desc: 'Shop exclusive products from premium brands at member-only prices. From travel to lifestyle — curated just for CRED members.',
    highlight: 'Members Only',
    color: '#d4af37',
    gradient: 'from-amber-500/10 to-transparent',
  },
  {
    icon: FiPercent,
    title: 'Cashback & Offers',
    tag: 'Save More',
    desc: 'Unlock curated cashback offers and deals from 500+ brands. Stack offers with CRED coins for maximum savings on every purchase.',
    highlight: '500+ Brands',
    color: '#06d6a0',
    gradient: 'from-emerald-500/10 to-transparent',
  },
]

function FeatureCard({ feature, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const Icon = feature.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="feature-card rounded-xl p-7 group"
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
        style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}30` }}
      >
        <Icon size={22} style={{ color: feature.color }} />
      </div>

      {/* Tag */}
      <div className="inline-flex mb-3">
        <span
          className="font-mono text-xs tracking-widest uppercase px-2 py-1 rounded-sm"
          style={{ color: feature.color, background: `${feature.color}12`, border: `1px solid ${feature.color}25` }}
        >
          {feature.tag}
        </span>
      </div>

      <h3 className="font-display font-semibold text-xl text-cred-text mb-3 group-hover:gold-text transition-all duration-300">
        {feature.title}
      </h3>
      <p className="font-body text-sm text-cred-muted leading-relaxed mb-5">
        {feature.desc}
      </p>

      {/* Highlight stat */}
      <div className="flex items-center justify-between pt-4 border-t border-cred-border">
        <span
          className="font-display font-bold text-sm"
          style={{ color: feature.color }}
        >
          {feature.highlight}
        </span>
        <motion.div
          className="w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: feature.color }}
        >
          <span className="text-black text-xs">→</span>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Features() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="features" className="relative py-32 bg-cred-surface overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="noise-overlay" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="h-px w-8 bg-gold-gradient" />
            <span className="font-mono text-xs text-cred-gold tracking-widest uppercase">Everything You Need</span>
            <div className="h-px w-8 bg-gold-gradient" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-heading text-cred-text mb-4"
          >
            Features that{' '}
            <span className="gold-text">redefine</span>
            <br />credit management.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-lg text-cred-muted max-w-2xl mx-auto"
          >
            From bill payments to exclusive rewards, CRED packages everything 
            you need into one beautifully designed experience.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <button className="neo-btn px-10 py-4 text-sm rounded-sm">
            Explore All Features →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
