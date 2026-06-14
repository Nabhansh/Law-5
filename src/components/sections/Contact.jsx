import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import FadeIn from '@/components/ui/FadeIn'

const contactItems = [
  {
    Icon: MapPin,
    label: 'Office Address',
    value: 'Chamber No. 42, Bombay High Court Complex\nFort, Mumbai — 400 001, Maharashtra',
    link: 'https://maps.google.com/?q=Bombay+High+Court+Mumbai',
  },
  {
    Icon: Phone,
    label: 'Phone',
    value: '+91 98000 12345',
    link: 'tel:+919800012345',
  },
  {
    Icon: Mail,
    label: 'Email',
    value: 'contact@legaledge.in',
    link: 'mailto:contact@legaledge.in',
  },
  {
    Icon: Clock,
    label: 'Consultation Hours',
    value: 'Mon – Sat: 10:00 AM – 7:00 PM\nSunday by appointment only',
    link: null,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-navy">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <div>
            <FadeIn>
              <div className="eyebrow">Find Us</div>
              <h2 className="section-heading mb-10">
                Ready to Discuss<br />
                <em className="font-display text-gold not-italic">Your Case?</em>
              </h2>
            </FadeIn>

            <div className="space-y-7">
              {contactItems.map(({ Icon, label, value, link }, i) => (
                <FadeIn key={label} delay={i * 0.08}>
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-gold" />
                    </div>
                    <div>
                      <div className="text-gold text-[0.65rem] tracking-[0.15em] uppercase font-medium mb-1">
                        {label}
                      </div>
                      {link ? (
                        <a
                          href={link}
                          target={link.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-cream text-sm font-light leading-relaxed whitespace-pre-line hover:text-parchment transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-cream text-sm font-light leading-relaxed whitespace-pre-line">
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Map */}
          <FadeIn delay={0.2} direction="left">
            <div className="relative">
              <div className="aspect-[4/3] bg-navy-mid border border-gold/15 overflow-hidden">
                {/* Google Maps embed — replace src with actual embed URL */}
                <iframe
                  title="Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.9028783628087!2d72.83272!3d18.92934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c2e6e9efef%3A0x8f8a2a58f5b1a2b9!2sBombay+High+Court!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(100%) invert(1) contrast(0.65)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              {/* Gold accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
