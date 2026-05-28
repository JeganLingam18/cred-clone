import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import { FiStar } from 'react-icons/fi'
import 'swiper/css'
import 'swiper/css/pagination'

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'Investment Banker, Mumbai',
    avatar: 'AM',
    rating: 5,
    text: 'CRED transformed how I manage my credit cards. Paying bills now feels like a reward rather than a chore. The CRED coins I earn go towards amazing experiences.',
    coins: '14,200 coins earned',
  },
  {
    name: 'Priya Sharma',
    role: 'Product Manager, Bangalore',
    avatar: 'PS',
    rating: 5,
    text: 'The credit score insights are incredibly detailed. I\'ve improved my score by 40 points in 3 months just by following CRED\'s recommendations. Worth every rupee.',
    coins: '8,900 coins earned',
  },
  {
    name: 'Rahul Kapoor',
    role: 'Startup Founder, Delhi',
    avatar: 'RK',
    rating: 5,
    text: 'Being a CRED member genuinely feels exclusive. The rewards are real — I got ₹15,000 in cashback this year alone. The app design is absolutely stunning.',
    coins: '22,400 coins earned',
  },
  {
    name: 'Ananya Krishnan',
    role: 'Architect, Chennai',
    avatar: 'AK',
    rating: 5,
    text: 'What I love most is how CRED curates experiences for members. From travel deals to exclusive events — it\'s not just a payment app, it\'s a lifestyle upgrade.',
    coins: '11,100 coins earned',
  },
  {
    name: 'Vikram Nair',
    role: 'Senior Director, Hyderabad',
    avatar: 'VN',
    rating: 5,
    text: 'The UPI feature is seamless. CRED has consolidated everything — bill payments, money transfers, and savings in one beautiful interface. 10/10 experience.',
    coins: '18,700 coins earned',
  },
  {
    name: 'Shreya Agarwal',
    role: 'Consultant, Pune',
    avatar: 'SA',
    rating: 5,
    text: 'I was skeptical at first, but the exclusivity is real. Not everyone can join, which makes the experience feel genuinely premium. My credit management has never been better.',
    coins: '9,300 coins earned',
  },
]

function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card rounded-xl p-6 h-full flex flex-col">
      {/* Stars */}
      <div className="flex gap-1 mb-5">
        {[...Array(testimonial.rating)].map((_, i) => (
          <FiStar key={i} size={14} className="text-cred-gold fill-current" />
        ))}
      </div>

      {/* Quote */}
      <p className="font-body text-base text-cred-muted leading-relaxed flex-1 mb-6">
        "{testimonial.text}"
      </p>

      {/* Coins earned */}
      <div className="glass-gold rounded-lg px-3 py-2 inline-flex items-center gap-2 mb-5 self-start">
        <span className="text-sm">🪙</span>
        <span className="font-mono text-xs text-cred-gold">{testimonial.coins}</span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-cred-border">
        <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
          <span className="font-display font-bold text-xs text-black">{testimonial.avatar}</span>
        </div>
        <div>
          <div className="font-display font-semibold text-sm text-cred-text">{testimonial.name}</div>
          <div className="font-mono text-xs text-cred-muted">{testimonial.role}</div>
        </div>
      </div>
    </div>
  )
}

const appRatings = [
  { store: 'App Store', rating: '4.8', reviews: '2.1M', icon: '🍎' },
  { store: 'Play Store', rating: '4.7', reviews: '3.8M', icon: '🤖' },
]

export default function Testimonials() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="relative py-32 bg-cred-bg overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="orb w-96 h-96 bg-cred-blue bottom-0 left-0 opacity-5" />
      <div className="noise-overlay" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="h-px w-8 bg-gold-gradient" />
            <span className="font-mono text-xs text-cred-gold tracking-widest uppercase">Member Stories</span>
            <div className="h-px w-8 bg-gold-gradient" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-heading text-cred-text mb-4"
          >
            Loved by{' '}
            <span className="gold-text">millions.</span>
          </motion.h2>

          {/* App store ratings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-6 mt-8"
          >
            {appRatings.map((r) => (
              <div key={r.store} className="glass-gold rounded-xl px-6 py-4 flex items-center gap-4">
                <span className="text-2xl">{r.icon}</span>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} size={12} className="text-cred-gold fill-current" />
                    ))}
                  </div>
                  <div className="font-display font-bold text-xl text-cred-text">{r.rating}</div>
                  <div className="font-mono text-xs text-cred-muted">{r.store} · {r.reviews} reviews</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name} className="h-auto">
                <TestimonialCard testimonial={t} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
