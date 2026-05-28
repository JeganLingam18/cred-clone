import { motion } from 'framer-motion'

export default function Loader({ onComplete }) {
  return (
    <motion.div
      className="loader"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex flex-col items-center gap-8">
        {/* Logo animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-16 h-16 bg-gold-gradient rounded-xl flex items-center justify-center animate-pulse-gold"
        >
          <span className="font-display font-bold text-3xl text-black">C</span>
        </motion.div>

        {/* CRED text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-display font-bold text-3xl gold-text tracking-widest">CRED</span>
          <span className="font-mono text-xs text-cred-muted tracking-widest uppercase">Making credit rewarding</span>
        </motion.div>

        {/* Loading bar */}
        <motion.div
          className="w-32 h-px bg-cred-border relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="absolute inset-y-0 left-0 bg-gold-gradient"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.6, duration: 1.2, ease: 'easeInOut' }}
            onAnimationComplete={onComplete}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}
