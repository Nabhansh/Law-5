import { motion } from 'framer-motion'
import { Scale, Shield, FileText, Building2, ShieldCheck, ArrowRight } from 'lucide-react'
import FadeIn from '@/components/ui/FadeIn'

const practices = [
  {
    icon: Scale,
    title: 'Family Law',
    desc: "Sensitive, discreet counsel for life's most personal legal matters, handled with the care they deserve.",
    tags: ['Divorce', 'Child Custody', 'Alimony', 'Maintenance'],
  },
  {
    icon: Shield,
    title: 'Criminal Law',
    desc: 'Robust defence strategies and bail applications. Your liberty is our priority.',
    tags: ['Bail Applications', 'Criminal Defence', 'Appeals'],
  },
  {
    icon: FileText,
    title: 'Civil Law',
    desc: 'Resolving disputes involving property, contracts, and fundamental civil rights.',
    tags: ['Property Disputes', 'Contract Disputes', 'Injunctions'],
  },
  {
    icon: Building2,
    title: 'Corporate Law',
    desc: 'End-to-end legal support for businesses — from formation through compliance.',
    tags: ['Company Registration', 'Agreements', 'Compliance'],
  },
  {
    icon: ShieldCheck,
    title: 'Consumer Law',
    desc: 'Protecting your rights as a consumer through forums, notices, and litigation.',
    tags: ['Consumer Complaints', 'Legal Notices', 'Forum Hearings'],
  },
]

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function PracticeAreas() {
  return (
    <section id="practice" className="section-pad bg-navy">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-14">
          <div className="eyebrow">What We Do</div>
          <h2 className="section-heading">Areas of Practice</h2>
          <p className="text-muted text-[0.95rem] font-light max-w-md mx-auto mt-4 leading-relaxed">
            Comprehensive legal services across civil, criminal, family, and corporate matters.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-gold/8">
          {practices.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group bg-navy-mid p-8 border border-gold/8 hover:bg-navy-mid/80 transition-colors duration-200 relative overflow-hidden cursor-default"
              >
                {/* Left accent line */}
                <div className="absolute left-0 top-0 w-[3px] h-full bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />

                <Icon size={28} className="text-gold/70 mb-5" strokeWidth={1.2} />
                <h3 className="font-display text-xl font-semibold text-parchment mb-3">{p.title}</h3>
                <p className="text-muted text-sm font-light leading-relaxed mb-5">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span key={tag} className="practice-tag">{tag}</span>
                  ))}
                </div>
              </motion.div>
            )
          })}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: practices.length * 0.07 }}
            className="bg-gold p-8 flex flex-col justify-between"
          >
            <div>
              <div className="text-navy text-[0.7rem] tracking-[0.18em] uppercase font-semibold mb-4">Free Consultation</div>
              <h3 className="font-display text-2xl font-semibold text-navy leading-tight mb-3">
                Not sure which area applies?
              </h3>
              <p className="text-navy/65 text-sm font-light leading-relaxed">
                Speak with us — we'll assess your situation and guide you to the right path, at no cost.
              </p>
            </div>
            <button
              onClick={() => scrollTo('booking')}
              className="mt-8 flex items-center justify-center gap-2 bg-navy text-parchment px-6 py-3 text-sm font-semibold tracking-wider uppercase transition-all hover:bg-navy-mid group"
            >
              Book Now
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
