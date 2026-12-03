"use client";

import { useData } from '@/context/DataContext';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Code, Palette, Box, Smartphone, Database, Zap, ArrowRight, Github, ExternalLink, Star } from 'lucide-react';

const iconMap = { Code, Palette, Box, Smartphone, Database, Zap };

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
};

export default function ProjectsPage() {
  const { data } = useData();
  const { projects = [], services = [] } = data;

  return (
    <main className="page-projects page-noise page-enter" style={{ minHeight: '100vh' }}>

      {/* ── Page header ── */}
      <div className="page-body" style={{ paddingBottom: 0 }}>
        <div style={{ borderBottom: '1.5px solid #1e1e1e', background: '#111014' }}>
          <div className="container" style={{ padding: '40px 40px 36px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 8 }}>
                ⬤ &nbsp;Page 02 / 04
              </p>
              <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(2rem, 7vw, 6rem)', lineHeight: 1, color: '#f0ede8' }}>
                Projects
              </h1>
            </div>
            <Link href="/blog" className="btn-outline" style={{ fontSize: 11, padding: '10px 20px' }}>
              Next: Articles <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          SECTION 1 — PROJECTS
      ══════════════════════════════════════════════ */}
      <div className="grid-bg" style={{ padding: '80px 0 0' }}>
        <div className="container">

          {/* Section header */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 20 }}>
            <div>
              <span className="section-label">// Selected Work</span>
              <h2 style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)' }}>Projects</h2>
              <div className="red-line" />
            </div>
            <a href="https://github.com/shawkath73" target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Space Mono, monospace', fontSize: 11, fontWeight: 700, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              <Github size={13} /> View all on GitHub
            </a>
          </motion.div>

          {/* Projects grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gridAutoRows: '1fr',
  alignItems: 'stretch', gap: 3 }}>
            {projects.map((proj, i) => (
              <motion.div
                key={proj.id}
                variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                whileHover={{ y: -6 }}
                style={{
                  background: proj.featured ? '#0e0a0a' : '#0f0f0f',
                  border: `1.5px solid ${proj.featured ? '#2a1a1a' : '#1e1e1e'}`,
                  padding: '32px 28px',
                  height: '100%',
                  position: 'relative', overflow: 'hidden',
                  display: 'flex', flexDirection: 'column', gap: 0,
                  transition: 'box-shadow 0.08s, border-color 0.08s',
                }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '6px 6px 0 #8b0000'; e.currentTarget.style.borderColor = '#8b0000'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = proj.featured ? '#2a1a1a' : '#1e1e1e'; }}
              >
                {/* Ghost index */}
                <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 100, color: 'rgba(255,255,255,0.07)', position: 'absolute', top: -8, right: 10, lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>
                  {String(i + 1).padStart(2, '0')}
                </p>

                {/* Top row: category + featured star */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <span style={{
                    fontFamily: 'Space Mono, monospace', fontSize: 9, fontWeight: 700, letterSpacing: '0.14em',
                    textTransform: 'uppercase', color: '#8b0000', background: 'rgba(139,0,0,0.12)',
                    border: '1px solid rgba(139,0,0,0.3)', padding: '3px 10px'
                  }}>
                    {proj.category}
                  </span>
                  {proj.featured && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'Space Mono, monospace', fontSize: 9, color: '#f0ede870', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      <Star size={9} fill="currentColor" /> Featured
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: '#f0ede8', marginBottom: 12, minHeight: '2.2em', lineHeight: 1.1, letterSpacing: '0.03em' }}>
                  {proj.title}
                </h3>

                {/* Description */}
                <p style={{ color: '#555', fontSize: 12, lineHeight: 1.85, fontFamily: 'Space Mono, monospace', marginBottom: 24, flexGrow: 1 }}>
                  {proj.description}
                </p>

                {/* Tech tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
                  {proj.tech?.map(t => (
                    <span key={t} style={{
                      fontFamily: 'Space Mono, monospace', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em',
                      textTransform: 'uppercase', color: '#888', border: '1px solid #2a2a2a', padding: '3px 8px'
                    }}>{t}</span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: 12, borderTop: '1px solid #1e1e1e', paddingTop: 20 }}>
                  {proj.github ? (
                    <a href={proj.github} target="_blank" rel="noopener noreferrer"
                      style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Space Mono, monospace', fontSize: 10, fontWeight: 700, color: '#f0ede880', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'color 0.08s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#f0ede8'}
                      onMouseLeave={e => e.currentTarget.style.color = '#f0ede880'}>
                      <Github size={12} /> GitHub
                    </a>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#333', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      <Github size={12} /> Private
                    </span>
                  )}
                  {proj.live ? (
                    <a href={proj.live} target="_blank" rel="noopener noreferrer"
                      style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Space Mono, monospace', fontSize: 10, fontWeight: 700, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'color 0.08s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#c00'}
                      onMouseLeave={e => e.currentTarget.style.color = '#8b0000'}>
                      <ExternalLink size={12} /> Live Demo
                    </a>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#333', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      <ExternalLink size={12} /> No Demo
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          SECTION DIVIDER
      ══════════════════════════════════════════════ */}
      <div style={{ padding: '80px 0 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ flex: 1, height: '1.5px', background: 'linear-gradient(to right, transparent, #2a2a2a)' }} />
            <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 9, color: '#444', textTransform: 'uppercase', letterSpacing: '0.18em', whiteSpace: 'nowrap' }}>
              ◆ &nbsp;Services &nbsp;◆
            </span>
            <div style={{ flex: 1, height: '1.5px', background: 'linear-gradient(to left, transparent, #2a2a2a)' }} />
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          SECTION 2 — SERVICES
      ══════════════════════════════════════════════ */}
      <div className="grid-bg" style={{ padding: '60px 0 80px' }}>
        <div className="container">

          {/* Section header */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 20 }}>
            <div>
              <span className="section-label">// What I Do</span>
              <h2 style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)' }}>Services</h2>
              <div className="red-line" />
            </div>
            <Link href="/contact"
              style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Space Mono, monospace', fontSize: 11, fontWeight: 700, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Start a project <ArrowRight size={13} />
            </Link>
          </motion.div>

          {/* Services grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 3 }}>
            {services.map((svc, i) => {
              const Icon = iconMap[svc.icon] || Code;
              const isHighlight = i === 1;
              return (
                <motion.div key={svc.id} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                  whileHover={{ y: -6 }}
                  style={{
                    background: isHighlight ? '#8b0000' : '#0f0f0f',
                    border: '1.5px solid #222',
                    padding: '36px 28px',
                    position: 'relative', overflow: 'hidden',
                    transition: 'box-shadow 0.08s, border-color 0.08s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = `7px 7px 0 ${isHighlight ? '#f0ede8' : '#8b0000'}`; e.currentTarget.style.borderColor = isHighlight ? '#f0ede8' : '#8b0000'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#222'; }}
                >
                  {/* Ghost number */}
                  <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 80, color: isHighlight ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.07)', position: 'absolute', top: 4, right: 14, lineHeight: 1, userSelect: 'none' }}>
                    {String(i + 1).padStart(2, '0')}
                  </p>

                  {/* Icon box */}
                  <div style={{ width: 44, height: 44, border: `1.5px solid ${isHighlight ? 'rgba(255,255,255,0.25)' : '#2a2a2a'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22, color: isHighlight ? '#f0ede8' : '#8b0000' }}>
                    <Icon size={19} />
                  </div>

                  {/* Title */}
                  <h3 style={{ fontFamily: 'Space Mono, monospace', fontSize: 14, marginBottom: 10, fontWeight: 700, color: '#f0ede8', textTransform: 'none' }}>
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p style={{ color: isHighlight ? 'rgba(240,237,232,0.7)' : '#555', fontSize: 12, lineHeight: 1.85, fontFamily: 'Space Mono, monospace', marginBottom: 20 }}>
                    {svc.description}
                  </p>

                  {/* Tech tags */}
                  {svc.tags?.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, borderTop: `1px solid ${isHighlight ? 'rgba(255,255,255,0.15)' : '#1e1e1e'}`, paddingTop: 16 }}>
                      {svc.tags.map(t => (
                        <span key={t} style={{
                          fontFamily: 'Space Mono, monospace', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: isHighlight ? 'rgba(240,237,232,0.6)' : '#555',
                          border: `1px solid ${isHighlight ? 'rgba(255,255,255,0.2)' : '#2a2a2a'}`,
                          padding: '3px 8px'
                        }}>{t}</span>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* CTA Banner */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ marginTop: 60, border: '1.5px solid #8b0000', padding: '44px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, background: 'rgba(139,0,0,0.06)' }}>
            <div>
              <h3 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', marginBottom: 10 }}>Have a project in mind?</h3>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 13, color: '#555' }}>Let's collaborate and bring your vision to life.</p>
            </div>
            <Link href="/contact" className="btn-primary">
              Get in touch <ArrowRight size={13} />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Footer nav */}
      <div style={{ borderTop: '1.5px solid #1a1a1a', background: '#080808', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/about" style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em' }}>← About</Link>
        <Link href="/blog" style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#c0000a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Articles →</Link>
      </div>
    </main>
  );
}
