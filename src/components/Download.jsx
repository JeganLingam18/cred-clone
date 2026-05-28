import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiSmartphone, FiArrowRight } from 'react-icons/fi'
import { SiAppstore, SiGoogleplay } from 'react-icons/si'

export default function Download() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section ref={ref} className="relative py-32 bg-cred-bg overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute inset-0 bg-glow-gold opacity-40" />
      <div className="noise-overlay" />

      {/* Decorative orbs */}
      <div className="orb w-[600px] h-[600px] bg-cred-gold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="glass rounded-3xl p-10 md:p-20 relative overflow-hidden text-center"
          style={{ border: '1px solid rgba(212,175,55,0.2)' }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-amber-500/3 rounded-3xl" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gold-gradient rounded-2xl mb-8 mx-auto animate-pulse-gold"
            >
              <FiSmartphone size={36} className="text-black" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="section-heading text-cred-text mb-4"
            >
              Ready to join the
              <br />
              <span className="gold-text">elite club?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="font-body text-lg text-cred-muted max-w-xl mx-auto mb-10"
            >
              Download CRED and check if you qualify. Only members with a 
              credit score above 750 get an invitation to the club.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button className="neo-btn px-8 py-4 text-sm rounded-sm flex items-center gap-3 group w-full sm:w-auto justify-center">
                <SiAppstore size={18} />
                Download on App Store
                <FiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="neo-btn-outline px-8 py-4 text-sm rounded-sm flex items-center gap-3 group w-full sm:w-auto justify-center">
                <SiGoogleplay size={18} />
                Get it on Google Play
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="font-mono text-xs text-cred-muted mt-8 tracking-widest uppercase"
            >
              Available on iOS 14+ and Android 8.0+
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
