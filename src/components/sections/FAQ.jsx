import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import FadeIn from '@/components/ui/FadeIn'

const faqs = [
  {
    q: 'How much does an initial consultation cost?',
    a: 'Your first consultation is complimentary. We believe you should be able to assess your legal situation and understand your options before making any financial commitment. Subsequent fees are case-specific and disclosed upfront with full transparency — no hidden charges.',
  },
  {
    q: 'How long will my case take to resolve?',
    a: 'Case timelines vary significantly by matter type. Simple consumer complaints may resolve in 3–6 months; complex civil or criminal matters can take longer. During your consultation, we provide a realistic, experience-based assessment — not an optimistic estimate designed to win your business.',
  },
  {
    q: 'Will I need to appear in court personally?',
    a: 'Not always. Many matters — particularly pre-litigation negotiation, documentation, and consumer forum filings — do not require your personal presence. Where court appearances are necessary, we prepare you thoroughly in advance so you know exactly what to expect.',
  },
  {
    q: 'What documents should I bring to my consultation?',
    a: "Bring any documents directly related to your matter — agreements, notices, property papers, court orders, correspondence. A government ID is also helpful. Even if you only have part of the picture, bring what you have; we'll guide you on what else is needed.",
  },
  {
    q: 'Are all case details kept confidential?',
    a: 'Absolutely. Attorney-client privilege is a fundamental legal protection. Everything you share with us — in writing or verbally — remains strictly confidential. We take this obligation seriously and it governs every interaction.',
  },
  {
    q: 'Do you handle matters outside Maharashtra?',
    a: 'Our primary practice is in Maharashtra. For matters in other states, we work with a trusted network of advocates across India and can facilitate appropriate referrals where direct representation is not possible.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="section-pad bg-navy">
      <div className="max-w-3xl mx-auto">
        <FadeIn className="text-center mb-14">
          <div className="eyebrow">Common Questions</div>
          <h2 className="section-heading">Frequently Asked</h2>
          <p className="text-muted text-[0.95rem] font-light max-w-xs mx-auto mt-4">
            Honest answers to the questions clients ask most.
          </p>
        </FadeIn>

        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="border-b border-gold/12">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-start justify-between gap-4 py-5 text-left group"
                  aria-expanded={open === i}
                >
                  <span className="text-parchment text-[0.95rem] font-medium leading-snug group-hover:text-gold transition-colors">
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: open === i ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0 mt-0.5"
                  >
                    <ChevronDown size={18} className="text-gold" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-muted text-sm font-light leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
