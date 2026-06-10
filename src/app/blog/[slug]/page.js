"use client";

import { useData } from '@/context/DataContext';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Tag, Github, ArrowRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] } }),
};

export default function ArticlePage() {
  const { slug } = useParams();
  const { data } = useData();
  const { blog = [] } = data;

  const post = blog.find(b => b.slug === slug);

  if (!post) {
    return (
      <main className="page-blog page-noise page-enter" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 16 }}>404</p>
          <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '4rem', marginBottom: 24 }}>Article Not Found</h1>
          <Link href="/blog" className="btn-outline" style={{ fontSize: 11, padding: '10px 20px' }}>
            <ArrowLeft size={13} /> Back to Articles
          </Link>
        </div>
      </main>
    );
  }

  const otherPosts = blog.filter(b => b.slug !== slug).slice(0, 2);

  return (
    <main className="page-blog page-noise page-enter" style={{ minHeight: '100vh' }}>

      {/* ── Back nav ── */}
      <div className="page-body" style={{ paddingBottom: 0 }}>
        <div style={{ borderBottom: '1.5px solid #1e1a14', background: '#120f08' }}>
          <div className="container" style={{ padding: '22px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <Link href="/blog"
              style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Space Mono, monospace', fontSize: 11, fontWeight: 700, color: '#f0ede870', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'color 0.08s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#f0ede8'}
              onMouseLeave={e => e.currentTarget.style.color = '#f0ede870'}>
              <ArrowLeft size={12} /> All Articles
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#555', display: 'flex', alignItems: 'center', gap: 5 }}>
                <Clock size={10} /> {post.readTime}
              </span>
              <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#8b0000', background: 'rgba(139,0,0,0.12)', border: '1px solid rgba(139,0,0,0.3)', padding: '2px 10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                {post.category}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Hero cover image ── */}
      <div style={{ position: 'relative', width: '100%', height: 'clamp(240px, 38vw, 480px)', overflow: 'hidden', borderBottom: '1.5px solid #1e1a14' }}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          style={{ objectFit: 'cover', filter: 'brightness(0.7) saturate(0.85)' }}
          priority
        />
        {/* Gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,8,8,0.1) 0%, rgba(8,8,8,0.85) 100%)' }} />

        {/* Title over image */}
        <div className="container" style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', padding: '0 40px 40px', width: '100%', maxWidth: 1200 }}>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(1.8rem, 4.5vw, 4rem)', lineHeight: 1.08, color: '#f0ede8', letterSpacing: '0.02em', maxWidth: 820 }}>
            {post.title}
          </motion.h1>
        </div>
      </div>

      {/* ── Article body ── */}
      <div className="grid-bg" style={{ padding: '60px 0 80px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr min(680px, 100%) 1fr', gap: 0 }}>
            <div /> {/* left spacer */}
            <motion.article variants={fadeUp} initial="hidden" animate="show">

              {/* Meta row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 44, flexWrap: 'wrap', borderBottom: '1px solid #1e1e1e', paddingBottom: 24 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  <Calendar size={11} />
                  {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  <Clock size={11} /> {post.readTime}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  <Tag size={11} /> {post.category}
                </span>
              </div>

              {/* Content blocks */}
              {post.content?.map((block, i) => {
                if (block.type === 'intro') return (
                  <motion.p key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                    style={{ fontFamily: 'Space Mono, monospace', fontSize: 14, lineHeight: 2, color: '#b0aca6', marginBottom: 40, borderLeft: '3px solid #8b0000', paddingLeft: 20, fontStyle: 'italic' }}>
                    {block.text}
                  </motion.p>
                );

                if (block.type === 'heading') return (
                  <motion.h2 key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                    style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: '#f0ede8', marginTop: 48, marginBottom: 18, letterSpacing: '0.04em', borderBottom: '1px solid #1e1e1e', paddingBottom: 12 }}>
                    {block.text}
                  </motion.h2>
                );

                if (block.type === 'paragraph') return (
                  <motion.p key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                    style={{ fontFamily: 'Space Mono, monospace', fontSize: 13, lineHeight: 2, color: '#666', marginBottom: 24 }}>
                    {block.text}
                  </motion.p>
                );

                return null;
              })}

              {/* End divider */}
              <div style={{ margin: '56px 0 0', borderTop: '1.5px solid #1e1e1e', paddingTop: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                <Link href="/blog"
                  style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Space Mono, monospace', fontSize: 11, fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'color 0.08s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f0ede8'}
                  onMouseLeave={e => e.currentTarget.style.color = '#555'}>
                  <ArrowLeft size={12} /> All Articles
                </Link>
                <a href="https://github.com/shawkath73" target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Space Mono, monospace', fontSize: 11, fontWeight: 700, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'color 0.08s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#c00'}
                  onMouseLeave={e => e.currentTarget.style.color = '#8b0000'}>
                  <Github size={12} /> View on GitHub
                </a>
              </div>
            </motion.article>
            <div /> {/* right spacer */}
          </div>

          {/* ── More articles ── */}
          {otherPosts.length > 0 && (
            <div style={{ marginTop: 80, borderTop: '1.5px solid #1e1e1e', paddingTop: 56 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
                <span className="section-label">// More Reading</span>
                <Link href="/blog" style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Space Mono, monospace', fontSize: 11, fontWeight: 700, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  All articles <ArrowRight size={12} />
                </Link>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3 }}>
                {otherPosts.map((op, i) => (
                  <Link key={op.id} href={`/blog/${op.slug}`}
                    style={{ display: 'block', textDecoration: 'none' }}>
                    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                      whileHover={{ y: -5 }}
                      style={{ background: '#0f0f0f', border: '1.5px solid #1e1e1e', overflow: 'hidden', transition: 'border-color 0.08s, box-shadow 0.08s' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#8b0000'; e.currentTarget.style.boxShadow = '5px 5px 0 #8b0000'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e1e1e'; e.currentTarget.style.boxShadow = 'none'; }}>
                      <div style={{ position: 'relative', height: 120, overflow: 'hidden', borderBottom: '1.5px solid #1e1e1e' }}>
                        <Image src={op.image} alt={op.title} fill style={{ objectFit: 'cover', filter: 'brightness(0.6) saturate(0.7)' }} />
                      </div>
                      <div style={{ padding: '20px 22px 24px' }}>
                        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 9, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{op.category}</span>
                        <h3 style={{ fontFamily: 'Space Mono, monospace', fontSize: 13, fontWeight: 700, color: '#f0ede8', marginTop: 8, marginBottom: 10, lineHeight: 1.5, textTransform: 'none' }}>{op.title}</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#444', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                          <Calendar size={9} />
                          {new Date(op.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                          <span style={{ marginLeft: 'auto', color: '#8b0000', display: 'flex', alignItems: 'center', gap: 4 }}>
                            Read <ArrowRight size={10} />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          )}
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
