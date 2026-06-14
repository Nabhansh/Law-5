import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

const stats = [
  { value: 15, suffix: '+', label: 'Years of Experience' },
  { value: 500, suffix: '+', label: 'Cases Handled' },
  { value: 300, suffix: '+', label: 'Satisfied Clients' },
  { value: 95, suffix: '%', label: 'Client Satisfaction' },
]

export default function Stats() {
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true })

  return (
    <section id="stats" ref={ref} className="py-20 px-6 md:px-16 bg-gold">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-mono text-4xl md:text-5xl font-bold text-navy">
                {inView ? (
                  <CountUp end={s.value} suffix={s.suffix} duration={2} />
                ) : (
                  <span>0{s.suffix}</span>
                )}
              </div>
              <div className="text-navy/65 text-[0.72rem] uppercase tracking-[0.12em] font-medium mt-3">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
