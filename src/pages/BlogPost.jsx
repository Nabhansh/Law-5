import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, Loader2 } from 'lucide-react'
import axios from 'axios'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    setLoading(true)
    setNotFound(false)
    axios.get(`/api/blog/${slug}`)
      .then(res => setPost(res.data?.post || null))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="pt-32 pb-24 flex items-center justify-center min-h-[60vh]">
        <Loader2 size={28} className="text-gold animate-spin" />
      </div>
    )
  }

  if (notFound || !post) return <Navigate to="/" replace />

  return (
    <div className="pt-24">
      <section className="bg-navy-mid py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <Link to="/#blog" className="flex items-center gap-2 text-xs text-gold uppercase tracking-widest mb-8 hover:text-gold-light transition-colors">
            <ArrowLeft size={14} /> Back to Insights
          </Link>
          <div className="text-gold text-xs uppercase tracking-widest mb-3">{post.category}</div>
          <h1 className="font-display text-4xl md:text-5xl font-light text-parchment leading-tight mb-5">{post.title}</h1>
          <div className="flex items-center gap-5 text-xs text-muted">
            {post.createdAt && (
              <span className="flex items-center gap-1.5">
                <Calendar size={12} /> {new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            )}
            {post.readTime && <span className="flex items-center gap-1.5"><Clock size={12} /> {post.readTime} min read</span>}
            <span>By Adv. Rajesh Mehta</span>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="prose max-w-none
            [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-parchment [&_h2]:mt-10 [&_h2]:mb-4
            [&_p]:text-cream [&_p]:font-light [&_p]:leading-relaxed [&_p]:mb-5 [&_p]:text-base
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:mb-5
            [&_li]:text-cream [&_li]:text-sm [&_li]:leading-relaxed
            [&_em]:text-gold [&_em]:not-italic [&_em]:font-medium
            [&_strong]:text-parchment [&_strong]:font-semibold"
            dangerouslySetInnerHTML={{ __html: post.content || '' }} />

          <div className="border-t border-gold/15 mt-14 pt-10">
            <div className="bg-navy-mid border border-gold/15 p-8">
              <p className="text-xs uppercase tracking-widest text-gold mb-3">Need Legal Advice?</p>
              <h3 className="font-display text-2xl font-light text-parchment mb-3">Speak with Adv. Mehta Directly</h3>
              <p className="text-muted text-sm font-light mb-6">Every case is different. Book a free consultation to understand how the law applies to your specific situation.</p>
              <Link to="/#booking" className="inline-block bg-gold text-navy px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-gold-light transition-colors">
                Book Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
