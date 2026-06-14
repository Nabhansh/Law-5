import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import { toast, Toaster } from 'react-hot-toast'
import {
  LogIn, Users, Calendar, MessageSquare, Star, CheckCircle, Clock,
  AlertCircle, Trash2, Mail as MailIcon, Phone, Check, X as XIcon
} from 'lucide-react'

const STORAGE_KEY = 'legaledge_admin_auth'

function LoginScreen({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handle = () => {
    if (password === 'legaledge2024') {
      sessionStorage.setItem(STORAGE_KEY, '1')
      onLogin()
    } else {
      setError('Incorrect password')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-navy">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="font-display text-3xl font-semibold mb-2 text-parchment">Legal<span className="text-gold">Edge</span></div>
          <div className="text-muted text-sm">Admin Portal</div>
        </div>
        <div className="bg-navy-mid border border-gold/15 p-8">
          <label className="text-xs text-gold uppercase tracking-widest block mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={e => { setPassword(e.target.value); setError('') }}
            onKeyDown={e => e.key === 'Enter' && handle()}
            className="w-full bg-navy border border-gold/25 text-parchment px-4 py-3 text-sm focus:outline-none focus:border-gold mb-4"
            placeholder="Enter admin password"
            autoFocus
          />
          {error && <p className="text-red-400 text-xs mb-3">{error}</p>}
          <button onClick={handle} className="w-full bg-gold text-navy py-3 text-xs uppercase tracking-widest font-bold hover:bg-gold-light transition-colors flex items-center justify-center gap-2">
            <LogIn size={15} /> Access Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}

const statusColor = { pending: 'text-amber-400', confirmed: 'text-blue-400', completed: 'text-green-400', cancelled: 'text-red-400' }
const statusIcon = { pending: Clock, confirmed: CheckCircle, completed: CheckCircle, cancelled: AlertCircle }

function StatCard({ label, value, Icon }) {
  return (
    <div className="bg-navy-mid border border-gold/10 p-5">
      <Icon size={20} className="text-gold mb-3" />
      <div className="font-mono text-3xl font-bold text-parchment">{value}</div>
      <div className="text-xs text-muted uppercase tracking-widest mt-1">{label}</div>
    </div>
  )
}

function AppointmentsTab() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  const fetchData = useCallback(() => {
    setLoading(true)
    axios.get('/api/admin/appointments')
      .then(res => setItems(res.data?.appointments || []))
      .catch(() => toast.error('Failed to load appointments'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const updateStatus = (id, status) => {
    axios.patch(`/api/admin/appointments/${id}/status`, { status })
      .then(() => {
        setItems(prev => prev.map(c => c.id === id ? { ...c, status } : c))
        setSelected(prev => prev && prev.id === id ? { ...prev, status } : prev)
        toast.success(`Marked as ${status}`)
      })
      .catch(() => toast.error('Update failed'))
  }

  const remove = (id) => {
    axios.delete(`/api/admin/appointments/${id}`)
      .then(() => {
        setItems(prev => prev.filter(c => c.id !== id))
        setSelected(null)
        toast.success('Appointment deleted')
      })
      .catch(() => toast.error('Delete failed'))
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-navy-mid border border-gold/10">
        <div className="p-5 border-b border-gold/10 text-xs uppercase tracking-widest text-gold font-medium">Consultation Requests</div>
        {loading ? (
          <div className="p-8 text-center text-muted text-sm">Loading...</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-muted text-sm">No appointments yet</div>
        ) : (
          <div className="divide-y divide-gold/5 max-h-[60vh] overflow-y-auto">
            {items.map(c => {
              const Icon = statusIcon[c.status] || Clock
              return (
                <div key={c.id} onClick={() => setSelected(selected?.id === c.id ? null : c)}
                  className={`p-4 cursor-pointer hover:bg-navy transition-colors flex items-start gap-4 ${selected?.id === c.id ? 'bg-navy' : ''}`}>
                  <Icon size={16} className={`${statusColor[c.status] || 'text-muted'} mt-0.5 flex-shrink-0`} />
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-parchment text-sm">{c.name}</span>
                      <span className="font-mono text-xs text-muted flex-shrink-0">
                        {c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN') : ''}
                      </span>
                    </div>
                    <div className="text-xs text-muted mt-1">{c.caseType} · {c.phone}</div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {selected ? (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-navy-mid border border-gold/15 p-6 self-start">
          <div className="flex items-start justify-between mb-5">
            <h3 className="font-semibold text-parchment">{selected.name}</h3>
            <button onClick={() => setSelected(null)} className="text-muted hover:text-parchment text-xs">✕</button>
          </div>
          <div className="space-y-3 text-sm">
            <div>
              <div className="text-xs text-gold uppercase tracking-widest mb-0.5">Phone</div>
              <a href={`tel:${selected.phone}`} className="text-cream/80 text-xs hover:text-gold transition-colors">{selected.phone}</a>
            </div>
            {selected.email && (
              <div>
                <div className="text-xs text-gold uppercase tracking-widest mb-0.5">Email</div>
                <a href={`mailto:${selected.email}`} className="text-cream/80 text-xs hover:text-gold transition-colors">{selected.email}</a>
              </div>
            )}
            <div>
              <div className="text-xs text-gold uppercase tracking-widest mb-0.5">Case Type</div>
              <div className="text-cream/80 text-xs">{selected.caseType}</div>
            </div>
            {(selected.preferredDate || selected.preferredTime) && (
              <div>
                <div className="text-xs text-gold uppercase tracking-widest mb-0.5">Preferred Slot</div>
                <div className="text-cream/80 text-xs">{selected.preferredDate} {selected.preferredTime && `· ${selected.preferredTime}`}</div>
              </div>
            )}
            {selected.message && (
              <div>
                <div className="text-xs text-gold uppercase tracking-widest mb-1">Message</div>
                <div className="text-cream/70 text-xs leading-relaxed bg-navy p-3 mt-1">{selected.message}</div>
              </div>
            )}
          </div>
          <div className="mt-6 space-y-2">
            <div className="text-xs text-gold uppercase tracking-widest mb-2">Update Status</div>
            {['pending', 'confirmed', 'completed', 'cancelled'].map(s => (
              <button key={s} onClick={() => updateStatus(selected.id, s)}
                className={`w-full py-2 text-xs uppercase tracking-widest transition-all border ${selected.status === s ? 'bg-gold text-navy border-gold' : 'border-gold/20 text-muted hover:border-gold/50 hover:text-parchment'}`}>
                {s}
              </button>
            ))}
            <button onClick={() => remove(selected.id)}
              className="w-full py-2 text-xs uppercase tracking-widest border border-red-500/30 text-red-400 hover:border-red-500 transition-all flex items-center justify-center gap-2 mt-3">
              <Trash2 size={13} /> Delete Record
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="hidden lg:flex items-center justify-center text-muted text-sm border border-dashed border-gold/10 p-6">
          Select a request to view details
        </div>
      )}
    </div>
  )
}

function TestimonialsTab() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(() => {
    setLoading(true)
    axios.get('/api/admin/testimonials')
      .then(res => setItems(res.data?.testimonials || []))
      .catch(() => toast.error('Failed to load testimonials'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const approve = (id) => {
    axios.patch(`/api/admin/testimonials/${id}/approve`)
      .then(() => {
        setItems(prev => prev.map(t => t.id === id ? { ...t, approved: true } : t))
        toast.success('Testimonial approved — now visible on the site')
      })
      .catch(() => toast.error('Approve failed'))
  }

  const remove = (id) => {
    axios.delete(`/api/admin/testimonials/${id}`)
      .then(() => {
        setItems(prev => prev.filter(t => t.id !== id))
        toast.success('Testimonial deleted')
      })
      .catch(() => toast.error('Delete failed'))
  }

  if (loading) return <div className="p-8 text-center text-muted text-sm bg-navy-mid border border-gold/10">Loading...</div>
  if (items.length === 0) return <div className="p-8 text-center text-muted text-sm bg-navy-mid border border-gold/10">No testimonials yet</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map(t => (
        <div key={t.id} className="bg-navy-mid border border-gold/10 p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="font-medium text-parchment text-sm">{t.name}</div>
              <div className="text-xs text-muted mt-0.5">{t.location} {t.practiceArea && `· ${t.practiceArea}`}</div>
            </div>
            <div className="flex items-center gap-1 text-gold text-xs flex-shrink-0">
              {'★'.repeat(t.rating || 5)}
            </div>
          </div>
          <p className="text-cream/70 text-sm leading-relaxed font-light mb-4">"{t.review}"</p>
          <div className="flex items-center justify-between">
            <span className={`text-xs uppercase tracking-widest flex items-center gap-1.5 ${t.approved ? 'text-green-400' : 'text-amber-400'}`}>
              {t.approved ? <Check size={12} /> : <Clock size={12} />} {t.approved ? 'Approved' : 'Pending Approval'}
            </span>
            <div className="flex gap-2">
              {!t.approved && (
                <button onClick={() => approve(t.id)} className="text-xs uppercase tracking-widest border border-green-500/30 text-green-400 px-3 py-1.5 hover:border-green-500 transition-all">
                  Approve
                </button>
              )}
              <button onClick={() => remove(t.id)} className="text-xs uppercase tracking-widest border border-red-500/30 text-red-400 px-3 py-1.5 hover:border-red-500 transition-all flex items-center gap-1.5">
                <Trash2 size={11} /> Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function ContactsTab() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/admin/contacts')
      .then(res => setItems(res.data?.contacts || []))
      .catch(() => toast.error('Failed to load contact messages'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-center text-muted text-sm bg-navy-mid border border-gold/10">Loading...</div>
  if (items.length === 0) return <div className="p-8 text-center text-muted text-sm bg-navy-mid border border-gold/10">No messages yet</div>

  return (
    <div className="bg-navy-mid border border-gold/10 divide-y divide-gold/5">
      {items.map(c => (
        <div key={c.id} className="p-5">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="font-medium text-parchment text-sm">{c.name}</span>
            <span className="font-mono text-xs text-muted">{c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN') : ''}</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted mb-3">
            <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 hover:text-gold transition-colors"><MailIcon size={12} /> {c.email}</a>
            {c.phone && <a href={`tel:${c.phone}`} className="flex items-center gap-1.5 hover:text-gold transition-colors"><Phone size={12} /> {c.phone}</a>}
          </div>
          <p className="text-cream/70 text-sm leading-relaxed font-light">{c.message}</p>
        </div>
      ))}
    </div>
  )
}

const TABS = [
  { id: 'appointments', label: 'Appointments', Icon: Calendar },
  { id: 'testimonials', label: 'Testimonials', Icon: Star },
  { id: 'contacts', label: 'Messages', Icon: MessageSquare },
]

export default function AdminDashboard() {
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem(STORAGE_KEY) === '1')
  const [tab, setTab] = useState('appointments')
  const [stats, setStats] = useState(null)

  useEffect(() => {
    if (!loggedIn) return
    axios.get('/api/stats').then(res => setStats(res.data?.stats)).catch(() => {})
  }, [loggedIn])

  if (!loggedIn) return <LoginScreen onLogin={() => setLoggedIn(true)} />

  return (
    <div className="min-h-screen bg-navy pt-8 pb-16">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#ffffff',
            color: '#0f172a',
            border: '1px solid #e2e8f0',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
          },
          success: { iconTheme: { primary: '#2563eb', secondary: '#ffffff' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#ffffff' } },
        }}
      />
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="font-display text-2xl font-semibold text-parchment">Admin Dashboard</div>
            <div className="text-muted text-sm mt-1">LegalEdge — Management Portal</div>
          </div>
          <button
            onClick={() => { sessionStorage.removeItem(STORAGE_KEY); setLoggedIn(false) }}
            className="border border-gold/30 text-muted px-4 py-2 text-xs uppercase tracking-widest hover:border-red-500/40 hover:text-red-400 transition-all">
            Log Out
          </button>
        </div>

        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard label="Years Experience" value={stats.yearsExperience} Icon={Clock} />
            <StatCard label="Cases Handled" value={stats.casesHandled} Icon={Users} />
            <StatCard label="Satisfied Clients" value={stats.satisfiedClients} Icon={CheckCircle} />
            <StatCard label="Satisfaction Rate" value={`${stats.satisfactionRate}%`} Icon={Star} />
          </div>
        )}

        <div className="flex gap-2 mb-6 border-b border-gold/10">
          {TABS.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-widest font-medium border-b-2 transition-colors -mb-px ${tab === id ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-parchment'}`}>
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.15 }}>
            {tab === 'appointments' && <AppointmentsTab />}
            {tab === 'testimonials' && <TestimonialsTab />}
            {tab === 'contacts' && <ContactsTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
