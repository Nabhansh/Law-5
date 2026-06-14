import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'
import { Send, MessageCircle, Loader2 } from 'lucide-react'
import axios from 'axios'
import FadeIn from '@/components/ui/FadeIn'

const caseTypes = [
  'Family Law — Divorce / Custody',
  'Property / Civil Dispute',
  'Criminal Defence / Bail',
  'Corporate / Business Law',
  'Consumer Complaint',
  'Other — General Inquiry',
]

const timeSlots = [
  'Morning (10:00 – 12:00)',
  'Afternoon (2:00 – 4:00)',
  'Evening (5:00 – 7:00)',
]

export default function BookingForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (data) => {
    try {
      await axios.post('/api/bookings', data)
      toast.success('Appointment request sent! We\'ll confirm within 24 hours.')
      reset()
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong. Please try again.'
      toast.error(msg)
    }
  }

  return (
    <section id="booking" className="section-pad bg-navy-mid">
      <div className="max-w-2xl mx-auto">
        <FadeIn className="text-center mb-10">
          <div className="eyebrow">Get In Touch</div>
          <h2 className="section-heading">Schedule Your Consultation</h2>
          <p className="text-muted text-sm font-light max-w-sm mx-auto mt-4 leading-relaxed">
            Your first consultation is complimentary. We'll confirm your appointment within 24 hours.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className={`form-input ${errors.name ? 'border-red-500/60' : ''}`}
                  {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name too short' } })}
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="form-label">Phone Number *</label>
                <input
                  type="tel"
                  placeholder="+91 98000 00000"
                  className={`form-input ${errors.phone ? 'border-red-500/60' : ''}`}
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: { value: /^[+\d\s\-()]{8,15}$/, message: 'Invalid phone number' },
                  })}
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className={`form-input ${errors.email ? 'border-red-500/60' : ''}`}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                  })}
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
              </div>

              {/* Case Type */}
              <div>
                <label className="form-label">Case Type *</label>
                <select
                  className={`form-input ${errors.caseType ? 'border-red-500/60' : ''}`}
                  {...register('caseType', { required: 'Please select a case type' })}
                >
                  <option value="">Select matter type</option>
                  {caseTypes.map((c) => (
                    <option key={c} value={c} className="bg-navy">
                      {c}
                    </option>
                  ))}
                </select>
                {errors.caseType && <p className="text-red-400 text-xs mt-1">{errors.caseType.message}</p>}
              </div>

              {/* Preferred Date */}
              <div>
                <label className="form-label">Preferred Date</label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  className="form-input"
                  {...register('preferredDate')}
                />
              </div>

              {/* Time Slot */}
              <div>
                <label className="form-label">Preferred Time</label>
                <select className="form-input" {...register('timeSlot')}>
                  {timeSlots.map((t) => (
                    <option key={t} value={t} className="bg-navy">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label className="form-label">Brief Summary of Your Matter</label>
                <textarea
                  rows={4}
                  placeholder="Describe your situation briefly. All details shared are strictly confidential."
                  className="form-input resize-none"
                  {...register('message')}
                />
              </div>
            </div>

            {/* Submit */}
            <div className="mt-6 space-y-3">
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Sending Request…
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Request Appointment
                  </>
                )}
              </motion.button>

              <a
                href="https://wa.me/919800012345?text=Hello%2C%20I%20would%20like%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 border border-parchment/20 hover:border-parchment/40 text-parchment/70 hover:text-parchment py-3.5 text-sm tracking-wider uppercase font-medium transition-all"
              >
                <MessageCircle size={15} />
                Contact via WhatsApp Instead
              </a>
            </div>

            <p className="text-muted/50 text-xs text-center mt-4 font-light">
              All information shared is strictly confidential and protected by attorney-client privilege.
            </p>
          </form>
        </FadeIn>
      </div>
    </section>
  )
}
