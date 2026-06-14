import { User } from 'lucide-react'
import FadeIn from '@/components/ui/FadeIn'

const credentials = [
  { label: 'Enrollment', value: 'Bar Council of Maharashtra' },
  { label: 'Education', value: 'LL.B., University of Mumbai' },
  { label: 'Specialisation', value: 'Civil, Family & Corporate' },
  { label: 'Court Practice', value: 'Bombay HC, District Courts' },
]

export default function About() {
  return (
    <section id="about" className="section-pad bg-navy-mid">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Portrait */}
          <FadeIn direction="right">
            <div className="relative max-w-sm mx-auto lg:mx-0">
              <div className="aspect-[3/4] bg-gradient-to-b from-navy-light to-navy border border-gold/25 flex items-end justify-center pb-6 relative overflow-hidden">
                {/* Placeholder silhouette */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <User size={160} className="text-gold" strokeWidth={0.5} />
                </div>

                {/* Badge overlay */}
                <div className="absolute bottom-5 left-5 bg-navy/90 border border-gold/35 px-4 py-3 z-10">
                  <div className="text-gold text-[0.65rem] tracking-[0.15em] uppercase font-medium">Senior Advocate</div>
                  <div className="font-display text-parchment text-lg font-semibold mt-0.5">Adv. Rajesh Mehta</div>
                </div>

                {/* Gold accent bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-6 bg-gold p-5 hidden md:block">
                <div className="font-mono text-3xl font-bold text-navy">15+</div>
                <div className="text-navy/70 text-xs uppercase tracking-widest mt-1 font-medium">Years Experience</div>
              </div>
            </div>
          </FadeIn>

          {/* Text */}
          <div>
            <FadeIn>
              <div className="eyebrow">About the Advocate</div>
              <h2 className="section-heading mb-6">
                Decades of Experience.<br />
                <em className="text-gold not-italic font-display">A Legacy of Justice.</em>
              </h2>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="text-cream font-light leading-relaxed mb-5 text-[0.96rem]">
                With over 15 years of practice across the Bombay High Court and district courts
                of Maharashtra, Adv. Rajesh Mehta has established himself as one of the most
                trusted legal minds in civil, family, and corporate law.
              </p>
              <p className="text-cream font-light leading-relaxed mb-8 text-[0.96rem]">
                His practice is built on a simple philosophy: every client deserves complete
                transparency, rigorous advocacy, and a clear path forward. Whether navigating
                a complex property dispute or guiding a family through a sensitive matter,
                he brings the same precision and dedication to every brief.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {credentials.map((c) => (
                  <div key={c.label} className="border-l-2 border-gold pl-4">
                    <div className="text-gold text-[0.65rem] tracking-[0.15em] uppercase font-medium">{c.label}</div>
                    <div className="text-parchment text-[0.88rem] font-medium mt-1">{c.value}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
