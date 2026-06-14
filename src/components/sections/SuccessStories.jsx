import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import FadeIn from '@/components/ui/FadeIn'

const stories = [
  {
    category: 'Property Law',
    outcome: 'Resolved',
    title: 'Contested Ancestral Property — Family Partition Dispute',
    problem:
      'A multi-generational dispute over ancestral property spanning 12 years had left the family in legal limbo, with competing claims from four heirs across two generations.',
    result:
      "Secured our client's rightful share through mediation and civil litigation. Full partition order obtained within 18 months — half the original estimated timeline.",
  },
  {
    category: 'Criminal Defence',
    outcome: 'Acquitted',
    title: 'False Accusation — Wrongful Arrest & Full Acquittal',
    problem:
      'A client was falsely accused under IPC sections carrying serious penalties. Swift legal intervention was critical to prevent irreversible damage to career and reputation.',
    result:
      'Bail secured within 48 hours. Case systematically dismantled in trial — client fully acquitted. Zero convictions recorded; clean legal record maintained.',
  },
  {
    category: 'Corporate Law',
    outcome: 'Settled',
    title: 'Breach of Contract — Vendor Agreement Dispute',
    problem:
      "A mid-sized manufacturing firm faced significant financial exposure from a contractor's failure to deliver on a major supply agreement worth ₹42 lakhs.",
    result:
      'Full compensation recovered through strategic pre-litigation notice and negotiation. Settled without court proceedings, saving months of costs and preserving commercial relationships.',
  },
]

const outcomeColor = {
  Resolved: 'text-emerald-400',
  Acquitted: 'text-blue-400',
  Settled: 'text-gold',
}

export default function SuccessStories() {
  return (
    <section id="stories" className="section-pad bg-navy-mid">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-14">
          <div className="eyebrow">Case Studies</div>
          <h2 className="section-heading">Success Stories</h2>
          <p className="text-muted text-[0.95rem] font-light max-w-md mx-auto mt-4 leading-relaxed">
            Real outcomes for real clients. Names withheld to protect client privacy.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {stories.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="bg-navy border border-gold/12 p-8 flex flex-col"
            >
              <div className="flex items-start justify-between mb-5">
                <span className="text-gold text-[0.68rem] tracking-[0.15em] uppercase font-medium">
                  {s.category}
                </span>
                <span className={`flex items-center gap-1.5 text-[0.68rem] font-mono tracking-wider ${outcomeColor[s.outcome]}`}>
                  <CheckCircle2 size={12} />
                  {s.outcome}
                </span>
              </div>

              <h3 className="font-display text-[1.2rem] font-semibold text-parchment leading-snug mb-5">
                {s.title}
              </h3>

              <p className="text-muted text-sm font-light leading-relaxed flex-1">
                {s.problem}
              </p>

              <div className="border-t border-gold/12 pt-5 mt-6">
                <div className="text-[0.68rem] text-gold tracking-[0.12em] uppercase font-medium mb-2">Outcome</div>
                <p className="text-cream text-sm font-light leading-relaxed">{s.result}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
