"use client";

import { useState, useEffect } from 'react';
import { useData } from '@/context/DataContext';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ArrowRight, Github, Linkedin, Twitter, Mail, Code2, Brain, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/* ── Hire Me Badge ── */
function HireBadge() {
  return (
    <motion.div
      whileHover={{ scale: 1.08 }}
      style={{ position: 'relative', width: 110, height: 110 }}
    >
      <svg
        className="spin-text"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        viewBox="0 0 110 110"
      >
        <defs>
          <path id="hire-path" d="M 55 55 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
        </defs>
        <text fill="#f0ede8" fontSize="9.2" fontFamily="Space Mono, monospace" fontWeight="700" letterSpacing="2.4">
          <textPath href="#hire-path">HIRE ME · DEVELOPER · DESIGNER · </textPath>
        </text>
      </svg>
      <Link href="/contact" style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 46, height: 46,
        background: '#8b0000', border: '2px solid #f0ede8',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', cursor: 'pointer',
      }}>
        <span style={{ color: '#fff', fontSize: 8, fontFamily: 'Space Mono,monospace', fontWeight: 700, letterSpacing: '0.1em', lineHeight: 1.3, textAlign: 'center', textTransform: 'uppercase' }}>
          Hire<br />Me
        </span>
      </Link>
    </motion.div>
  );
}

/* ── Ticker ── */
function Ticker() {
  const items = ["Full-Stack Developer", "Continuos Learner", "Open to Work", "Based in Kerala,India", "Building for the Web"];
  const doubled = [...items, ...items];
  return (
    <div className="ticker-wrap">
      <div className="ticker-inner">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            {item} <span className="ticker-sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   PORTFOLIO-NATIVE LOADER
══════════════════════════════════════ */
function Loader() {
  const [pct, setPct] = useState(0);
  const BLOCKS = 24;

  useEffect(() => {
    let v = 0;
    const id = setInterval(() => {
      v += Math.random() * 2.8 + 0.9;
      if (v >= 100) { v = 100; clearInterval(id); }
      setPct(Math.floor(v));
    }, 60);
    return () => clearInterval(id);
  }, []);

  const filled = Math.round((pct / 100) * BLOCKS);

  return (
    <motion.div
      exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
      className="grid-bg"
      style={{
        position: 'fixed', inset: 0, zIndex: 10001,
        background: '#080808',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {/* ── Card — same style as portfolio cards ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: 'min(480px, 88vw)',
          background: '#0a0a0a',
          border: '2px solid #1e1e1e',
          padding: '40px 40px 36px',
          position: 'relative',
        }}
      >
        {/* Red top accent line — same as card hover */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          style={{
            position: 'absolute', top: -2, left: -2, right: -2,
            height: '2px', background: '#8b0000', transformOrigin: 'left',
          }}
        />

        {/* // Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            fontFamily: 'Space Mono, monospace', fontSize: 10,
            color: '#8b0000', letterSpacing: '0.14em',
            textTransform: 'uppercase', marginBottom: 22,
          }}
        >
          // Loading Portfolio
        </motion.p>

        {/* Full Name */}
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.28, duration: 0.5, ease: 'easeOut' }}
        >
          <h1 style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(1.9rem, 4.2vw, 2.9rem)',
            lineHeight: 1.05, color: '#f0ede8',
            letterSpacing: '0.04em', marginBottom: 6,
          }}>
            Muhammed Shawkath V I
          </h1>
          <p style={{
            fontFamily: 'Space Mono, monospace', fontSize: 15,
            color: '#3a3a3a', textTransform: 'uppercase',
            letterSpacing: '0.1em', marginBottom: 32,
          }}>
            Full-Stack Developer
          </p>
        </motion.div>

        {/* ── Block-fill progress (brutalist ████░░░) ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div style={{ display: 'flex', gap: 3, marginBottom: 10 }}>
            {Array.from({ length: BLOCKS }).map((_, i) => (
              <div
                key={i}
                style={{
                  flex: 1, height: 14,
                  background: i < filled ? '#8b0000' : '#151515',
                  border: `1px solid ${i < filled ? '#a00000' : '#1e1e1e'}`,
                  transition: 'background 0.08s, border-color 0.08s',
                }}
              />
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{
              fontFamily: 'Space Mono, monospace', fontSize: 9,
              color: '#2a2a2a', textTransform: 'uppercase', letterSpacing: '0.1em',
            }}>
              {pct < 100 ? 'Preparing experience...' : '✦  Ready'}
            </span>
            <span style={{
              fontFamily: 'Space Mono, monospace', fontSize: 10,
              color: pct < 100 ? '#555' : '#8b0000', fontWeight: 700,
              letterSpacing: '0.06em',
            }}>
              {pct}%
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}



/* ══════════════════════════════════════
   HOME PAGE
══════════════════════════════════════ */
export default function Home() {
  const [loading, setLoading] = useState(true);
  const { data } = useData();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 3100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <Loader key="loader" />
      ) : (
        <motion.main
          key="home"
          className="page-home page-noise page-enter grid-bg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ minHeight: '100vh' }}
        >

          {/* TICKER */}
          <div className="page-body" style={{ paddingBottom: 0 }}>
            <Ticker />
          </div>

          {/* HERO */}
          <section
            id="home"
            style={{ minHeight: '76vh', display: 'flex', alignItems: 'stretch', position: 'relative', overflow: 'hidden' }}
          >

            <div className="grid-bg" style={{ display: 'grid', gridTemplateColumns: '50% 50%', width: '100%', alignItems: 'start' }} id="hero-grid">

              {/* LEFT — Portrait + red block */}
              <div style={{ position: 'relative', zIndex: 3, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: 52, minHeight: 400, borderRight: '1.5px solid #1e1e1e', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '52%', background: '#8b0000', zIndex: 0 }} />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 540 }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image src="/hero-portrait.jpeg" alt="Muhammed Shawkath" width={440} height={520} priority
                      style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
                  </motion.div>
                </motion.div>
                <div style={{ position: 'absolute', bottom: 20, left: 20, zIndex: 10 }}>
                  <HireBadge />
                </div>
              </div>

              {/* RIGHT — Content */}
              <div style={{ position: 'relative', zIndex: 1, padding: '28px 48px 72px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>

                {/* Eyebrow */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                  <div style={{ width: 30, height: 2, background: '#8b0000' }} />
                  <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 15, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#8b0000' }}>
                    Full-Stack Developer
                  </span>
                </motion.div>

                {/* TAGLINE HERO BLOCK */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                  style={{ marginBottom: 32 }}
                >
                  {/* Professional slogan quote */}
                  <p style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 'clamp(0.7rem, 1.1vw, 0.82rem)',
                    color: '#444',
                    fontStyle: 'italic',
                    letterSpacing: '0.04em',
                    marginBottom: 28,
                    borderLeft: '2px solid #8b0000',
                    paddingLeft: 12,
                    lineHeight: 1.7,
                  }}>
                    &ldquo;Turning complex problems into elegant, working software.&rdquo;
                  </p>

                  {/* Creative tagline — replaces the big name banner */}
                  <h1 style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    fontSize: 'clamp(2.8rem, 5.5vw, 6rem)',
                    lineHeight: 0.88,
                    letterSpacing: '0.02em',
                    margin: '0 0 0 0',
                  }}>
                    <span style={{ color: '#f0ede8' }}>Crafting</span>
                    <br />
                    <span style={{ color: '#8b0000' }}>Digital</span>
                    <br />
                    <span style={{ color: '#f0ede8' }}>Ideas.</span>
                  </h1>
                </motion.div>

                {/* Description with inline salutation */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                  style={{ marginBottom: 36 }}>
                  <p style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 11,
                    color: '#8b0000',
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    marginBottom: 10,
                  }}>
                    Hi, I&apos;m Muhammed Shawkath V I
                  </p>
                  <p style={{ fontSize: 13, lineHeight: 1.9, color: '#555', maxWidth: 400, fontFamily: 'Space Mono, monospace' }}>
                    Full Stack Developer and CS researcher building web applications, ML pipelines, and computer vision systems — from UI to algorithm.
                  </p>
                </motion.div>

                {/* CTAs */}
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <a href="https://drive.google.com/file/d/1TMjvUhX1jIlLcNh-AcdO0hGTe98gVwXi/view" className="btn-primary" target="_blank" rel="noopener noreferrer"><ExternalLink size={13} /> Resume</a>
                  <Link href="/contact" className="btn-outline">Contact <ArrowRight size={13} /></Link>
                </motion.div>

                {/* Stats */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
                  style={{ display: 'flex', gap: 32, marginTop: 44, flexWrap: 'wrap' }}>
                  {[/*{ num: '3+', label: 'Years Exp.' },*/{ num: '4+', label: 'Projects' }/*, { num: '10+', label: 'Clients' }*/].map((s, i) => (
                    <div key={i}>
                      <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 38, lineHeight: 1, color: '#f0ede8' }}>{s.num}</p>
                      <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#444', marginTop: 4 }}>{s.label}</p>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>

          {/* ═══════════════════════════════════════
               TECH STACK
          ════════════════════════════════════════ */}
          <section className="grid-bg" style={{
            borderTop: '1.5px solid #1a1a1a', borderBottom: '1.5px solid #1a1a1a', padding: '72px 0',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* Radial red glow behind grid */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '70%', height: '70%',
              background: 'radial-gradient(ellipse at center, rgba(139,0,0,0.07) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <div style={{ width: 30, height: 2, background: '#8b0000' }} />
                    <span className="section-label">// Expertise</span>
                  </div>
                  <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#f0ede8', lineHeight: 1 }}>What I Work With</h2>
                </div>
                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#444', maxWidth: 260, lineHeight: 1.8, textAlign: 'right' }}>
                  Tools &amp; technologies I reach for to build, ship, and research.
                </p>
              </motion.div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 2 }}>
                {[
                  {
                    num: '01', icon: <Code2 size={20} />, label: 'Frontend',
                    color: '#c0392b',
                    skills: [
                      { name: 'React / Next.js', pct: 90 },
                      { name: 'Tailwind CSS', pct: 85 },
                      { name: 'Framer Motion', pct: 75 },
                      { name: 'TypeScript', pct: 65 },
                    ]
                  },
                  {
                    num: '02', icon: <Layers size={20} />, label: 'Backend',
                    color: '#8b0000',
                    skills: [
                      { name: 'Node.js / Express', pct: 70 },
                      { name: 'Flask / FastAPI', pct: 78 },
                      { name: 'REST APIs', pct: 88 },
                      { name: 'MongoDB', pct: 70 },
                    ]
                  },
                  {
                    num: '03', icon: <Brain size={20} />, label: 'ML / AI',
                    color: '#6b0000',
                    skills: [
                      { name: 'Python / NumPy', pct: 92 },
                      { name: 'PyTorch / GCN', pct: 78 },
                      { name: 'XGBoost / Sklearn', pct: 82 },
                      { name: 'OpenCV', pct: 75 },
                    ]
                  },
                ].map((col, ci) => (
                  <motion.div
                    key={ci}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: ci * 0.1 }}
                    whileHover="hovered"
                    style={{
                      background: '#090909',
                      border: '1.5px solid #1a1a1a',
                      padding: '36px 32px',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'default',
                      transition: 'border-color 0.22s, box-shadow 0.22s, transform 0.22s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'rgba(139,0,0,0.6)';
                      e.currentTarget.style.boxShadow = '0 8px 40px rgba(139,0,0,0.18), 0 2px 0 rgba(139,0,0,0.4)';
                      e.currentTarget.style.transform = 'translateY(-6px)';
                      const icon = e.currentTarget.querySelector('.tech-icon-box');
                      if (icon) {
                        icon.style.background = 'rgba(139,0,0,0.28)';
                        icon.style.borderColor = 'rgba(139,0,0,0.7)';
                        icon.style.boxShadow = '0 0 16px rgba(139,0,0,0.4)';
                      }
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = '#1a1a1a';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.transform = 'translateY(0)';
                      const icon = e.currentTarget.querySelector('.tech-icon-box');
                      if (icon) {
                        icon.style.background = 'rgba(139,0,0,0.12)';
                        icon.style.borderColor = 'rgba(139,0,0,0.3)';
                        icon.style.boxShadow = 'none';
                      }
                    }}
                  >
                    {/* Animated red top accent bar */}
                    <motion.div
                      variants={{
                        hovered: { scaleX: 1, opacity: 1, transition: { duration: 0.28, ease: [0.22,1,0.36,1] } },
                        default: { scaleX: 0, opacity: 0 }
                      }}
                      initial={{ scaleX: 0, opacity: 0 }}
                      style={{
                        position: 'absolute', top: 0, left: 0, right: 0,
                        height: 3,
                        background: 'linear-gradient(90deg, #8b0000, #c0392b, #8b0000)',
                        transformOrigin: 'left',
                        pointerEvents: 'none',
                      }}
                    />

                    {/* Shimmer scan line */}
                    <motion.div
                      variants={{
                        hovered: {
                          x: ['-100%', '200%'],
                          opacity: [0, 0.12, 0],
                          transition: { duration: 0.7, ease: 'easeInOut', delay: 0.05 }
                        },
                        default: { x: '-100%', opacity: 0 }
                      }}
                      initial={{ x: '-100%', opacity: 0 }}
                      style={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(105deg, transparent 40%, rgba(240,237,232,0.06) 50%, transparent 60%)',
                        pointerEvents: 'none',
                        zIndex: 2,
                      }}
                    />

                    {/* Giant faded number */}
                    <span style={{
                      position: 'absolute', top: 16, right: 20,
                      fontFamily: 'Bebas Neue, sans-serif',
                      fontSize: 96, lineHeight: 1,
                      color: 'rgba(139,0,0,0.18)',
                      userSelect: 'none', pointerEvents: 'none',
                    }}>{col.num}</span>

                    {/* Corner brackets */}
                    <motion.span
                      variants={{
                        hovered: { borderColor: '#c0392b', opacity: 1, transition: { duration: 0.22 } },
                        default: { borderColor: '#8b0000', opacity: 0.6 }
                      }}
                      style={{ position: 'absolute', top: 10, left: 10, width: 14, height: 14, borderTop: '2px solid #8b0000', borderLeft: '2px solid #8b0000', pointerEvents: 'none' }}
                    />
                    <motion.span
                      variants={{
                        hovered: { borderColor: '#c0392b', opacity: 1, transition: { duration: 0.22 } },
                        default: { borderColor: '#8b0000', opacity: 0.6 }
                      }}
                      style={{ position: 'absolute', bottom: 10, right: 10, width: 14, height: 14, borderBottom: '2px solid #8b0000', borderRight: '2px solid #8b0000', pointerEvents: 'none' }}
                    />

                    {/* Header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                      <div
                        className="tech-icon-box"
                        style={{
                          width: 40, height: 40,
                          background: 'rgba(139,0,0,0.12)',
                          border: '1.5px solid rgba(139,0,0,0.3)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: '#8b0000',
                          flexShrink: 0,
                          transition: 'background 0.22s, box-shadow 0.22s, border-color 0.22s',
                        }}
                      >{col.icon}</div>
                      <div>
                        <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 9, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: 2 }}>{col.num}</p>
                        <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 22, color: '#f0ede8', letterSpacing: '0.06em', lineHeight: 1 }}>{col.label}</p>
                      </div>
                    </div>

                    {/* Skill bars */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      {col.skills.map((sk, si) => (
                        <motion.div
                          key={si}
                          variants={{
                            hovered: { x: 0, opacity: 1, transition: { duration: 0.3, delay: si * 0.055, ease: [0.22, 1, 0.36, 1] } },
                            default: { x: 0, opacity: 1 }
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                            <motion.span
                              variants={{
                                hovered: { color: '#bbb', transition: { duration: 0.2, delay: si * 0.055 } },
                                default: { color: '#888' }
                              }}
                              style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, letterSpacing: '0.06em' }}
                            >{sk.name}</motion.span>
                            <motion.span
                              variants={{
                                hovered: { color: '#c0392b', transition: { duration: 0.2, delay: si * 0.055 } },
                                default: { color: '#8b0000' }
                              }}
                              style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, fontWeight: 700 }}
                            >{sk.pct}%</motion.span>
                          </div>
                          {/* Track */}
                          <div style={{ height: 3, background: '#1a1a1a', position: 'relative', overflow: 'hidden' }}>
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${sk.pct}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.9, delay: ci * 0.1 + si * 0.07, ease: [0.22, 1, 0.36, 1] }}
                              style={{
                                position: 'absolute', top: 0, left: 0, height: '100%',
                                background: `linear-gradient(90deg, #8b0000, #c0392b)`,
                                boxShadow: '0 0 8px rgba(139,0,0,0.6)',
                              }}
                            />
                            {/* Bar shimmer on hover */}
                            <motion.div
                              variants={{
                                hovered: {
                                  x: ['-100%', `${sk.pct + 20}%`],
                                  opacity: [0, 0.6, 0],
                                  transition: { duration: 0.55, delay: 0.1 + si * 0.07, ease: 'easeInOut' }
                                },
                                default: { x: '-100%', opacity: 0 }
                              }}
                              initial={{ x: '-100%', opacity: 0 }}
                              style={{
                                position: 'absolute', top: 0, left: 0, height: '100%', width: '30%',
                                background: 'linear-gradient(90deg, transparent, rgba(255,100,100,0.5), transparent)',
                                pointerEvents: 'none',
                              }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ═══════════════════════════════════════
               SOCIAL / CONNECT STRIP
          ════════════════════════════════════════ */}
          <section style={{ borderTop: '1.5px solid #1a1a1a', padding: '64px 0 72px' }}>
            <div className="container">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 40 }}
              >
                <div>
                  <span className="section-label" style={{ marginBottom: 14 }}>// Let&apos;s Connect</span>
                  <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', color: '#f0ede8', lineHeight: 1, marginBottom: 12 }}>Open to Opportunities</h2>
                  <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 12, color: '#555', maxWidth: 360, lineHeight: 1.8 }}>
                    Currently looking for internships &amp; full-time roles in web dev, ML engineering, or research.
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
                  {[
                    { icon: <Github size={15} />, label: 'GitHub', href: 'https://github.com/shawkath73' },
                    { icon: <Linkedin size={15} />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammed-shawkath-v-i-b246b6285' },
                    { icon: <Twitter size={15} />, label: 'Twitter / X', href: 'https://x.com/TheMyst48853387' },
                    { icon: <Mail size={15} />, label: 'shawkathvimuhammed@gmail.com', href: 'mailto:shawkathvimuhammed@gmail.com' },
                  ].map((s, i) => (
                    <motion.a
                      key={i}
                      href={s.href}
                      target="_blank" rel="noopener noreferrer"
                      whileHover={{ x: 6 }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: 'Space Mono, monospace', fontSize: 12, color: '#666', textTransform: 'none', letterSpacing: '0.04em', transition: 'color 0.08s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#f0ede8'}
                      onMouseLeave={e => e.currentTarget.style.color = '#666'}
                    >
                      <span style={{ color: '#8b0000' }}>{s.icon}</span> {s.label}
                    </motion.a>
                  ))}
                </div>
                <Link href="/contact" className="btn-primary">Get in Touch <ArrowRight size={13} /></Link>
              </motion.div>
            </div>
          </section>

          <style>{`
            @media (max-width: 820px) {
              #hero-grid { grid-template-columns: 1fr !important; }
              #hero-grid > div:first-child { min-height: 300px !important; border-right: none !important; border-bottom: 1.5px solid #1e1e1e; }
            }
          `}</style>


        </motion.main>

      )}
    </AnimatePresence>
  );
}
