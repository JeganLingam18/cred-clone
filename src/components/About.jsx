import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCheck } from 'react-icons/fi'

const trustPoints = [
  { icon: '🏆', title: 'Exclusive Club', desc: 'Only India\'s most creditworthy individuals qualify. Your credit score is your membership.' },
  { icon: '💎', title: 'Premium Rewards', desc: 'Every rupee you pay earns you CRED coins, redeemable for exclusive experiences.' },
  { icon: '🔐', title: 'Bank-Grade Security', desc: 'Your data and transactions are protected by enterprise-grade encryption.' },
  { icon: '⚡', title: 'Instant Processing', desc: 'Bill payments process instantly. No delays, no failures, no stress.' },
]

function fadeUp(delay = 0) {
  return {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
  }
}

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" ref={ref} className="relative py-32 bg-cred-bg overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient opacity-30" />
      <div className="orb w-[500px] h-[500px] bg-cred-gold top-1/2 -translate-y-1/2 -left-64 opacity-5" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Top label */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-px w-12 bg-gold-gradient" />
          <span className="font-mono text-xs text-cred-gold tracking-widest uppercase">About CRED</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left – text */}
          <div>
            <motion.h2
              variants={fadeUp(0.1)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="section-heading text-cred-text mb-6"
            >
              A club built on{' '}
              <span className="gold-text">trust</span>{' '}
              and{' '}
              <span className="gold-text">exclusivity.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp(0.2)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-body text-lg text-cred-muted leading-relaxed mb-8"
            >
              CRED is not just an app — it's an invitation. We built a world where financial 
              responsibility is recognized and celebrated. Where paying your bills on time opens 
              doors to experiences money alone cannot buy.
            </motion.p>

            <motion.p
              variants={fadeUp(0.3)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="font-body text-base text-cred-muted leading-relaxed mb-12"
            >
              With over 12 million members and ₹1.25 lakh crore in payments processed, 
              CRED has become the premium financial platform for India's creditworthy class.
            </motion.p>

            {/* Checklist */}
            <motion.div
              variants={fadeUp(0.4)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="flex flex-col gap-4"
            >
              {['12M+ verified members', 'Minimum credit score of 750 required', '₹1.25L Cr+ in bills paid', 'Only 1 in 10 applicants qualify'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-cred-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <FiCheck size={10} className="text-black" />
                  </div>
                  <span className="font-body text-sm text-cred-text">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right – visual trust cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trustPoints.map((point, i) => (
              <motion.div
                key={point.title}
                variants={fadeUp(0.2 + i * 0.1)}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="feature-card p-6 rounded-xl"
              >
                <span className="text-3xl block mb-4">{point.icon}</span>
                <h3 className="font-display font-semibold text-lg text-cred-text mb-2">{point.title}</h3>
                <p className="font-body text-sm text-cred-muted leading-relaxed">{point.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
