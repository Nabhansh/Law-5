import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { Phone, MessageCircle, ArrowRight } from 'lucide-react'

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const stats = [
  { num: '15+', label: 'Years in Practice' },
  { num: '500+', label: 'Cases Handled' },
  { num: '95%', label: 'Success Rate' },
  { num: '300+', label: 'Clients Served' },
]

export default function Hero() {
  const scalesRef = useRef(null)
  const beamRef = useRef(null)

  useEffect(() => {
    if (beamRef.current) {
      gsap.to(beamRef.current, {
        rotation: 3,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        transformOrigin: '50% 35%',
      })
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6 md:px-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-mid pointer-events-none" />

      {/* Scales watermark */}
      <div
        ref={scalesRef}
        className="absolute right-0 md:right-[-40px] top-1/2 -translate-y-1/2 opacity-[0.055] pointer-events-none hidden md:block"
      >
        <svg width="560" height="560" viewBox="0 0 300 300" fill="none">
          <g ref={beamRef}>
            <rect x="148" y="28" width="4" height="130" fill="#C9A96E" />
            <rect x="55" y="156" width="190" height="3" fill="#C9A96E" />
            <circle cx="150" cy="26" r="9" fill="#C9A96E" />
            <line x1="72" y1="156" x2="72" y2="188" stroke="#C9A96E" strokeWidth="2" />
            <line x1="228" y1="156" x2="228" y2="188" stroke="#C9A96E" strokeWidth="2" />
            <ellipse cx="72" cy="198" rx="30" ry="13" fill="none" stroke="#C9A96E" strokeWidth="2" />
            <ellipse cx="228" cy="198" rx="30" ry="13" fill="none" stroke="#C9A96E" strokeWidth="2" />
          </g>
          <rect x="146" y="158" width="8" height="85" fill="#C9A96E" opacity="0.7" />
          <rect x="118" y="242" width="64" height="4" fill="#C9A96E" />
        </svg>
      </div>

      {/* Corner decoration */}
      <div className="absolute top-32 right-8 hidden xl:flex flex-col items-end gap-1 opacity-20">
        <div className="h-px w-24 bg-gold" />
        <div className="h-px w-16 bg-gold" />
        <div className="h-px w-8 bg-gold" />
      </div>

      <div className="relative z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="h-px w-10 bg-gold" />
          <span className="eyebrow mb-0">Advocates & Legal Consultants · Maharashtra</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-light leading-[1.05] tracking-[-0.01em] mb-6"
        >
          Uncompromising Advocacy.<br />
          <em className="text-gold not-italic font-medium">Proven Decisions.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-cream text-lg font-light leading-relaxed max-w-xl mb-10"
        >
          When the stakes are high, we deliver absolute legal precision and high-caliber strategy. Protecting your business, defending your assets, and securing the results you deserve.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap gap-4 mb-16"
        >
          <button
            onClick={() => scrollTo('booking')}
            className="btn-primary flex items-center gap-2 group text-sm"
          >
            Schedule Consultation
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="btn-outline flex items-center gap-2 text-sm"
          >
            <Phone size={14} />
            Contact Our Office
          </button>
        </motion.div>

        {/* Trust stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border-t border-gold/20 pt-8 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.08 }}
            >
              <div className="font-mono text-2xl font-bold text-gold">{s.num}</div>
              <p className="text-muted text-xs tracking-wider mt-1 font-light">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
