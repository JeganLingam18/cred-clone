import { motion } from 'framer-motion'
import { FiTwitter, FiInstagram, FiLinkedin, FiYoutube, FiFacebook } from 'react-icons/fi'

const footerLinks = {
  Company: ['About Us', 'Careers', 'Press', 'Blog', 'Partners'],
  Products: ['Credit Card Payments', 'CRED Coins', 'Credit Score', 'UPI Payments', 'CRED Store', 'Cashback'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security Policy', 'Grievance Redressal'],
  Support: ['Help Center', 'Contact Us', 'Community', 'Status Page', 'Report Fraud'],
}

const socials = [
  { icon: FiTwitter, label: 'Twitter', href: '#' },
  { icon: FiInstagram, label: 'Instagram', href: '#' },
  { icon: FiLinkedin, label: 'LinkedIn', href: '#' },
  { icon: FiYoutube, label: 'YouTube', href: '#' },
  { icon: FiFacebook, label: 'Facebook', href: '#' },
]

export default function Footer() {
  return (
    <footer className="relative bg-cred-surface border-t border-cred-border overflow-hidden">
      <div className="noise-overlay" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient opacity-30" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        {/* Top row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gold-gradient rounded-sm flex items-center justify-center">
                <span className="text-black font-display font-bold text-sm">C</span>
              </div>
              <span className="font-display font-bold text-xl gold-text">CRED</span>
            </div>
            <p className="font-body text-sm text-cred-muted leading-relaxed mb-6 max-w-xs">
              India's most rewarding credit card payment platform. Built for the creditworthy.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-9 h-9 glass rounded-lg flex items-center justify-center text-cred-muted hover:text-cred-gold hover:border-cred-gold/30 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-semibold text-sm text-cred-text mb-5 tracking-wide uppercase">
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm text-cred-muted hover:text-cred-text transition-colors duration-200 relative group"
                    >
                      {link}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold-gradient group-hover:w-full transition-all duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="section-divider mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-cred-muted">
            © {new Date().getFullYear()} Dreamplug Technologies Pvt Ltd. All rights reserved.
          </p>

          {/* Certifications */}
          <div className="flex items-center gap-4">
            {['RBI Compliant', 'PCI DSS', 'ISO 27001'].map((cert) => (
              <div key={cert} className="glass rounded px-3 py-1">
                <span className="font-mono text-xs text-cred-muted">✓ {cert}</span>
              </div>
            ))}
          </div>

          <p className="font-mono text-xs text-cred-muted">
            Made with ❤️ in Bangalore, India
          </p>
        </div>
      </div>
    </footer>
  )
}
