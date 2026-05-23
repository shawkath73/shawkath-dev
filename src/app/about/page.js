"use client";

import { useData } from '@/context/DataContext';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: [0.22,1,0.36,1] } }),
};

const slideIn = {
  hidden: { opacity: 0, x: -28 },
  show: (i = 0) => ({ opacity: 1, x: 0, transition: { duration: 0.45, delay: i * 0.07, ease: 'easeOut' } }),
};

/* ── About Section ── */
function AboutSection({ about }) {
  return (
    <section style={{ padding: '100px 0 80px', borderBottom: '1.5px solid #1a1a1a' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64, alignItems: 'start' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <span className="section-label">// About Me</span>
            <h2 style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}>Who I Am</h2>
            <div className="red-line" />
            <p style={{ color: '#666', lineHeight: 1.9, fontSize: 13, marginBottom: 32 }}>{about.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {about.skills.map((s, i) => (
                <motion.span key={i} className="tag" whileHover={{ scale: 1.04 }}>{s}</motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
              {[
                { num: '3+',  label: 'Years Experience', red: true },
                { num: '20+', label: 'Projects Shipped',  red: false },
                { num: '10+', label: 'Happy Clients',     red: false },
                { num: '∞',   label: 'Cups of Coffee',    red: true },
              ].map((s, i) => (
                <motion.div key={i} whileHover={{ y: -4 }}
                  style={{ background: s.red ? '#8b0000' : '#0f0f0f', border: '1.5px solid #222', padding: '30px 22px', transition: 'transform 0.08s' }}>
                  <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 44, lineHeight: 1, color: '#f0ede8' }}>{s.num}</p>
                  <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: s.red ? 'rgba(240,237,232,0.65)' : '#444', marginTop: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Experience Section ── */
function ExperienceSection({ experience }) {
  return (
    <section style={{ padding: '100px 0 80px' }}>
      <div className="container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ marginBottom: 60 }}>
          <span className="section-label">// History</span>
          <h2 style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}>Experience</h2>
          <div className="red-line" />
        </motion.div>

        <div style={{ maxWidth: 800, display: 'flex', flexDirection: 'column', gap: 3 }}>
          {experience.map((exp, i) => (
            <motion.div key={exp.id} variants={slideIn} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}>
              <motion.div
                whileHover={{ x: 6 }}
                style={{ background: '#0f0f0f', border: '1.5px solid #1e1e1e', padding: '28px 32px', display: 'flex', gap: 24, alignItems: 'flex-start', transition: 'border-color 0.08s, box-shadow 0.08s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#8b0000'; e.currentTarget.style.boxShadow = '5px 5px 0 #8b0000'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e1e1e'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 30, color: '#8b0000', lineHeight: 1, flexShrink: 0 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 6 }}>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#f0ede8', fontFamily: 'Space Mono, monospace', textTransform: 'none' }}>{exp.position}</h3>
                    <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#555', border: '1px solid #2a2a2a', padding: '3px 10px', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
                      {exp.duration}
                    </span>
                  </div>
                  <p style={{ color: '#8b0000', fontFamily: 'Space Mono, monospace', fontSize: 11, fontWeight: 700, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{exp.company}</p>
                  <p style={{ color: '#555', fontSize: 13, lineHeight: 1.85, fontFamily: 'Space Mono, monospace' }}>{exp.description}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════
   ABOUT PAGE
══════════════════════════════════════ */
export default function AboutPage() {
  const { data } = useData();

  return (
    <main
      className="page-about page-noise page-enter"
      style={{ minHeight: '100vh' }}
    >
      {/* Page header strip */}
      <div className="page-body" style={{ paddingBottom: 0 }}>
        <div style={{ borderBottom: '1.5px solid #1a1a1a', background: '#0d0d1a' }}>
          <div className="container" style={{ padding: '40px 40px 36px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 8 }}>
                ⬤ &nbsp;Page 01 / 04
              </p>
              <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: 1, color: '#f0ede8', letterSpacing: '0.02em' }}>
                About
              </h1>
            </div>
            <Link href="/projects" className="btn-outline" style={{ fontSize: 11, padding: '10px 20px' }}>
              Next: Projects <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid-bg">
        <AboutSection about={data.about} />
        <ExperienceSection experience={data.experience} />
      </div>

      {/* Footer strip */}
      <div style={{ borderTop: '1.5px solid #1a1a1a', background: '#080808', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 6 }}>
          ← Home
        </Link>
        <Link href="/projects" style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#c0000a', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 6 }}>
          Projects →
        </Link>
      </div>
    </main>
  );
}
