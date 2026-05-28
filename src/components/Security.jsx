import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiLock, FiShield, FiEye, FiServer, FiKey, FiAlertCircle } from 'react-icons/fi'

const securityFeatures = [
  {
    icon: FiLock,
    title: '256-bit AES Encryption',
    desc: 'Military-grade encryption protects every transaction and data point. Same standard used by banks and governments worldwide.',
  },
  {
    icon: FiShield,
    title: 'PCI DSS Compliant',
    desc: 'CRED is fully compliant with Payment Card Industry Data Security Standards — the highest certification for payment platforms.',
  },
  {
    icon: FiEye,
    title: 'Zero Data Selling',
    desc: 'We never sell your data. Your financial information is used only to improve your CRED experience. Period.',
  },
  {
    icon: FiServer,
    title: 'Secure Cloud Infrastructure',
    desc: 'Your data is stored in ISO 27001 certified data centers with 99.99% uptime and real-time threat monitoring.',
  },
  {
    icon: FiKey,
    title: 'Biometric Authentication',
    desc: 'Face ID and fingerprint authentication ensure only you can access your CRED account, even if your phone is compromised.',
  },
  {
    icon: FiAlertCircle,
    title: 'Real-time Fraud Detection',
    desc: 'AI-powered fraud detection monitors every transaction in real-time, alerting you instantly to any suspicious activity.',
  },
]

function SecurityCard({ feature, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const Icon = feature.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      className="security-badge rounded-xl p-6 group"
    >
      <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-all duration-300">
        <Icon size={18} className="text-cred-green" />
      </div>
      <h3 className="font-display font-semibold text-base text-cred-text mb-2">{feature.title}</h3>
      <p className="font-body text-sm text-cred-muted leading-relaxed">{feature.desc}</p>
    </motion.div>
  )
}

export default function Security() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="security" className="relative py-32 bg-cred-surface overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute inset-0 bg-glow-red opacity-30" />
      <div className="noise-overlay" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="h-px w-8 bg-gold-gradient" />
            <span className="font-mono text-xs text-cred-green tracking-widest uppercase">Bank-Grade Security</span>
            <div className="h-px w-8 bg-gold-gradient" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-heading text-cred-text mb-4"
          >
            Your money,
            <br />
            <span style={{ color: '#06d6a0' }}>protected.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-body text-lg text-cred-muted max-w-2xl mx-auto"
          >
            Security isn't a feature at CRED — it's the foundation. We've built 
            enterprise-grade protection into every layer of our platform.
          </motion.p>
        </div>

        {/* Security grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {securityFeatures.map((feature, i) => (
            <SecurityCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* Bottom trust banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(6,214,160,0.05) 0%, transparent 50%, rgba(6,214,160,0.03) 100%)',
              border: '1px solid rgba(6,214,160,0.15)',
            }}
          />
          <div className="relative z-10">
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="font-display font-bold text-2xl text-cred-text mb-3">
              Trusted by 12 million+ members
            </h3>
            <p className="font-body text-cred-muted max-w-xl mx-auto mb-6">
              Every transaction is secured, every payment protected, every piece of 
              data encrypted. Your financial future deserves nothing less.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['ISO 27001', 'PCI DSS Level 1', 'RBI Compliant', 'SOC 2 Type II'].map((cert) => (
                <div
                  key={cert}
                  className="security-badge rounded-lg px-4 py-2 font-mono text-xs text-cred-green tracking-widest uppercase"
                >
                  ✓ {cert}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
