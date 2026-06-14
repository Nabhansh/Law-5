import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#practice' },
  { label: 'Results', href: '#stories' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Blog', href: '#blog' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

const scrollTo = (href) => {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#050810] border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="font-display text-2xl font-semibold mb-3">
              Legal<span className="text-gold">Edge</span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs font-light">
              Advocates & Legal Consultants. Combining deep expertise with unwavering commitment
              to deliver outcomes that matter.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://wa.me/919800012345"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-gold/25 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="tel:+919800012345"
                className="w-9 h-9 border border-gold/25 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all"
                aria-label="Call"
              >
                <Phone size={16} />
              </a>
              <a
                href="mailto:contact@legaledge.in"
                className="w-9 h-9 border border-gold/25 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          <div>
            <div className="text-gold text-[0.7rem] tracking-[0.15em] uppercase font-medium mb-5">Navigation</div>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-muted text-sm hover:text-gold transition-colors font-light tracking-wide"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-gold text-[0.7rem] tracking-[0.15em] uppercase font-medium mb-5">Contact</div>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <p className="text-muted text-sm font-light leading-relaxed">
                  Chamber 42, Bombay High Court<br />Fort, Mumbai 400 001
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={14} className="text-gold flex-shrink-0" />
                <a href="tel:+919800012345" className="text-muted text-sm font-mono hover:text-gold transition-colors">
                  +91 98000 12345
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Mail size={14} className="text-gold flex-shrink-0" />
                <a href="mailto:contact@legaledge.in" className="text-muted text-sm hover:text-gold transition-colors">
                  contact@legaledge.in
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted/50 text-xs font-light tracking-wide">
            © {year} LegalEdge Advocates & Consultants. All rights reserved.
          </p>
          <p className="text-muted/50 text-xs font-light">
            Maharashtra Bar Council Registered · GSTIN: 27XXXXXX
          </p>
        </div>
      </div>
    </footer>
  )
}
