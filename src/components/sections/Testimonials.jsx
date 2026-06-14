import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import FadeIn from '@/components/ui/FadeIn'

const testimonials = [
  {
    quote:
      'Adv. Mehta handled our divorce case with extraordinary sensitivity and professionalism. In one of the most difficult periods of my life, he gave me both legal clarity and genuine peace of mind.',
    name: 'Priya S.',
    location: 'Pune, Maharashtra',
    area: 'Family Law',
    rating: 5,
  },
  {
    quote:
      'Our company was in a precarious contract dispute. The speed and precision with which LegalEdge resolved it — without going to trial — saved us both money and our business relationship.',
    name: 'Arvind K.',
    location: 'Mumbai, Maharashtra',
    area: 'Corporate Law',
    rating: 5,
  },
  {
    quote:
      'My property case had been stuck for years before I came to Adv. Mehta. Within 18 months, it was resolved in my favour. He has an extraordinary ability to cut through complexity.',
    name: 'Suresh & Meena R.',
    location: 'Aurangabad, Maharashtra',
    area: 'Civil Law',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-navy">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-14">
          <div className="eyebrow">Client Voices</div>
          <h2 className="section-heading">What Our Clients Say</h2>
          <p className="text-muted text-[0.95rem] font-light max-w-xs mx-auto mt-4">
            Trust built one case at a time.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="bg-navy-mid border border-gold/10 p-8 flex flex-col"
            >
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-gold text-sm">★</span>
                ))}
              </div>

              <Quote size={20} className="text-gold/30 mb-4" />

              <blockquote className="font-display text-[1.08rem] italic font-light text-cream leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>

              <div className="border-t border-gold/10 pt-5 mt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-parchment text-sm font-semibold">{t.name}</div>
                    <div className="text-muted text-xs mt-0.5">{t.location}</div>
                  </div>
                  <span className="practice-tag text-[0.65rem] mt-0.5">{t.area}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
