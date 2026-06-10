"use client";

import { useData } from '@/context/DataContext';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar, Clock, BookOpen } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] } }),
};

export default function BlogPage() {
  const { data } = useData();
  const { blog } = data;

  return (
    <main className="page-blog page-noise page-enter" style={{ minHeight: '100vh' }}>

      {/* Page header */}
      <div className="page-body" style={{ paddingBottom: 0 }}>
        <div style={{ borderBottom: '1.5px solid #1e1a14', background: '#120f08' }}>
          <div className="container" style={{ padding: '40px 40px 36px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 8 }}>
                ⬤ &nbsp;Page 03 / 04
              </p>
              <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(2rem, 7vw, 6rem)', lineHeight: 1, color: '#f0ede8' }}>
                Articles
              </h1>
            </div>
            <Link href="/contact" className="btn-outline" style={{ fontSize: 11, padding: '10px 20px' }}>
              Next: Contact <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid-bg" style={{ padding: '100px 0 80px' }}>
        <div className="container">

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 60, flexWrap: 'wrap', gap: 20 }}>
            <div>
              <span className="section-label">// Writing</span>
              <h2 style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}>Latest Articles</h2>
              <div className="red-line" />
            </div>
          </motion.div>

          {/* Article cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 3 }}>
            {blog.map((post, i) => (
              <Link key={post.id} href={`/blog/${post.slug}`} style={{ display: 'block', textDecoration: 'none' }}>
                <motion.article variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                  whileHover={{ y: -5 }}
                  style={{
                    background: '#0f0f0f', border: '1.5px solid #1e1e1e',
                    overflow: 'hidden', cursor: 'pointer', height: '100%',
                    transition: 'border-color 0.08s, box-shadow 0.08s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#8b0000'; e.currentTarget.style.boxShadow = '6px 6px 0 #8b0000'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e1e1e'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  {/* Cover image */}
                  <div style={{ position: 'relative', height: 180, overflow: 'hidden', borderBottom: '1.5px solid #1e1e1e' }}>
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      style={{ objectFit: 'cover', filter: 'brightness(0.65) saturate(0.8)', transition: 'filter 0.3s, transform 0.3s' }}
                    />
                    {/* Overlay badges */}
                    <div style={{ position: 'absolute', top: 12, left: 14 }}>
                      <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, fontWeight: 700, color: 'rgba(240,237,232,0.9)', background: 'rgba(139,0,0,0.75)', border: '1px solid rgba(255,255,255,0.2)', padding: '2px 10px', textTransform: 'uppercase', letterSpacing: '0.08em', backdropFilter: 'blur(4px)' }}>
                        {post.category}
                      </span>
                    </div>
                    <ArrowUpRight size={13} style={{ position: 'absolute', top: 14, right: 14, color: 'rgba(255,255,255,0.5)' }} />
                  </div>

                  {/* Body */}
                  <div style={{ padding: '24px 26px 28px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: '#444', fontFamily: 'Space Mono, monospace', fontSize: 10, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.06em', flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Calendar size={10} />
                        {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                      {post.readTime && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                          <Clock size={10} /> {post.readTime}
                        </span>
                      )}
                    </div>
                    <h3 style={{ fontSize: 15, lineHeight: 1.35, marginBottom: 10, color: '#f0ede8', fontFamily: 'Space Mono, monospace', textTransform: 'none', fontWeight: 700 }}>{post.title}</h3>
                    <p style={{ color: '#555', fontSize: 12.5, lineHeight: 1.85, marginBottom: 20, fontFamily: 'Space Mono, monospace' }}>{post.excerpt}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#8b0000', fontFamily: 'Space Mono, monospace', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Read more <ArrowRight size={11} />
                    </div>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>

          {/* Newsletter CTA */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ marginTop: 60, border: '1.5px solid #8b0000', padding: '44px 40px', background: 'rgba(139,0,0,0.05)', display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.3vw, 2.6rem)', marginBottom: 10 }}>More coming soon</h2>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 13, color: '#555' }}>Follow along as I share insights, tutorials, and case studies.</p>
            </div>
            <Link href="/contact" className="btn-primary">Get notified <ArrowRight size={13} /></Link>
          </motion.div>
        </div>
      </div>

      {/* Footer nav */}
      <div style={{ borderTop: '1.5px solid #1a1a1a', background: '#080808', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/projects" style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em' }}>← Projects</Link>
        <Link href="/contact" style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#c0000a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Contact →</Link>
      </div>
    </main>
  );
}
