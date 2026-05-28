import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

const stats = [
  { value: 12, suffix: 'M+', label: 'Verified Members', sublabel: 'Across India' },
  { value: 1.25, suffix: 'L Cr+', label: 'Bills Paid', sublabel: 'In total transactions' },
  { value: 4.8, suffix: '', label: 'App Rating', sublabel: 'App Store & Play Store' },
  { value: 750, suffix: '+', label: 'Credit Score', sublabel: 'Minimum to qualify' },
]

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section ref={ref} className="relative py-24 bg-cred-bg overflow-hidden">
      <div className="absolute inset-0 bg-glow-gold opacity-50" />
      <div className="noise-overlay" />

      {/* Gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-cred-border">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-center lg:px-10 flex flex-col items-center"
            >
              <div className="stat-number mb-2">
                {inView ? (
                  <CountUp
                    start={0}
                    end={stat.value}
                    decimals={stat.value % 1 !== 0 ? 2 : 0}
                    duration={2.5}
                    delay={i * 0.1}
                  />
                ) : '0'}
                <span className="text-cred-gold">{stat.suffix}</span>
              </div>
              <div className="font-display font-semibold text-lg text-cred-text mb-1">{stat.label}</div>
              <div className="font-mono text-xs text-cred-muted tracking-wide">{stat.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
