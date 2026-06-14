import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Clock } from 'lucide-react'
import axios from 'axios'
import FadeIn from '@/components/ui/FadeIn'

const fallbackPosts = [
  {
    id: 1,
    slug: 'ancestral-property-partition-rights',
    tag: 'Property Law',
    title: 'Understanding Your Rights in an Ancestral Property Partition',
    excerpt:
      'A clear guide to how the Hindu Succession Act governs partition of ancestral property, and what steps protect your legal claim.',
    readTime: '6 min read',
    emoji: '📜',
  },
  {
    id: 2,
    slug: 'divorce-contested-vs-mutual-consent',
    tag: 'Family Law',
    title: 'Divorce in India: Contested vs. Mutual Consent — What You Need to Know',
    excerpt:
      'Breaking down the procedural and emotional differences between contested divorce and mutual consent proceedings under Indian law.',
    readTime: '8 min read',
    emoji: '👨‍👩‍👧',
  },
  {
    id: 3,
    slug: 'consumer-complaint-step-by-step',
    tag: 'Consumer Rights',
    title: 'How to File a Consumer Complaint: A Step-by-Step Guide',
    excerpt:
      'From identifying the right forum to assembling documentation — everything you need to successfully pursue a consumer rights claim.',
    readTime: '5 min read',
    emoji: '🛡️',
  },
]

export default function Blog() {
  const [posts, setPosts] = useState(fallbackPosts)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios
      .get('/api/blog?limit=3')
      .then((res) => {
        if (res.data?.posts?.length) setPosts(res.data.posts)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <section id="blog" className="section-pad bg-navy-mid">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="eyebrow">Legal Insights</div>
            <h2 className="section-heading">Know Your Rights</h2>
          </div>
          <p className="text-muted text-sm font-light max-w-xs leading-relaxed md:text-right">
            Plain-language guides on the legal issues that matter most to you.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post._id || post.id || post.slug || i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-navy border border-gold/10 hover:border-gold/30 transition-colors duration-200 overflow-hidden"
            >
              {/* Thumbnail */}
              <div className="h-40 bg-gradient-to-br from-navy-light to-navy-mid flex items-center justify-center text-4xl opacity-60 group-hover:opacity-80 transition-opacity">
                {post.emoji || '⚖️'}
              </div>

              <div className="p-7">
                <div className="flex items-center justify-between mb-3">
                  <span className="practice-tag">{post.tag}</span>
                  <span className="text-muted/60 text-xs flex items-center gap-1">
                    <Clock size={10} />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="font-display text-[1.1rem] font-semibold text-parchment leading-snug mb-3 group-hover:text-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted text-sm font-light leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="flex items-center gap-2 text-gold text-xs font-medium tracking-wider uppercase group/link"
                >
                  Read Article
                  <ArrowRight
                    size={12}
                    className="group-hover/link:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
