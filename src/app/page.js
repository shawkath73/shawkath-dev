"use client";

import { useState, useEffect, useRef } from 'react';
import { useData } from '@/context/DataContext';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ArrowRight, Github, Linkedin, Twitter, Mail } from 'lucide-react';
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

/* ── Custom Cursor ── */
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (dot.current) { dot.current.style.left = e.clientX + 'px'; dot.current.style.top = e.clientY + 'px'; }
      if (ring.current) { ring.current.style.left = e.clientX + 'px'; ring.current.style.top = e.clientY + 'px'; }
    };
    const grow = () => { if (ring.current) { ring.current.style.width = '52px'; ring.current.style.height = '52px'; } };
    const shrink = () => { if (ring.current) { ring.current.style.width = '34px'; ring.current.style.height = '34px'; } };
    window.addEventListener('mousemove', move);
    document.querySelectorAll('a,button').forEach(el => {
      el.addEventListener('mouseenter', grow);
      el.addEventListener('mouseleave', shrink);
    });
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return (
    <>
      <div id="cursor-dot" ref={dot} />
      <div id="cursor-ring" ref={ring} />
    </>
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
          className="page-home page-noise page-enter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ minHeight: '100vh' }}
        >
          <Cursor />

          {/* TICKER */}
          <div className="page-body" style={{ paddingBottom: 0 }}>
            <Ticker />
          </div>

          {/* HERO */}
          <section
            id="home"
            style={{ minHeight: '88vh', display: 'flex', alignItems: 'stretch', position: 'relative', overflow: 'hidden' }}
          >

            <div className="grid-bg" style={{ display: 'grid', gridTemplateColumns: '50% 50%', width: '100%', alignItems: 'center' }} id="hero-grid">

              {/* LEFT — Portrait + red block — sits above name */}
              <div style={{ position: 'relative', zIndex: 3, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', minHeight: 520, borderRight: '1.5px solid #1e1e1e', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '52%', background: '#8b0000', zIndex: 0 }} />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 440 }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image src="/hero-portrait_new.png" alt="Muhammed Shawkath" width={440} height={520} priority
                      style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
                  </motion.div>
                </motion.div>
                <div style={{ position: 'absolute', bottom: 20, left: 20, zIndex: 10 }}>
                  <HireBadge />
                </div>
              </div>

              {/* RIGHT — Content */}
              <div style={{ position: 'relative', zIndex: 1, padding: '52px 52px 140px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>

                {/* Eyebrow */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                  <div style={{ width: 30, height: 2, background: '#8b0000' }} />
                  <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 15, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#8b0000' }}>
                    Full-Stack Developer
                  </span>
                </motion.div>

                {/* NAME — the main hero heading */}
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                  style={{
                    fontFamily: 'Bebas Neue, sans-serif',
                    fontSize: 'clamp(2.6rem, 5.2vw, 5.8rem)',
                    lineHeight: 0.9,
                    letterSpacing: '0.03em',
                    margin: '0 0 28px 0',
                  }}
                >
                  <span style={{ color: '#f0ede8' }}>Muhammed{' '}</span>
                  <span style={{ color: '#8b0000' }}>Shawkath</span>
                  <br />
                  <span style={{ color: '#f0ede8' }}>V I</span>
                </motion.h1>

                {/* Description */}
                <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                  style={{ fontSize: 13, lineHeight: 1.9, color: '#555', maxWidth: 400, marginBottom: 36, fontFamily: 'Space Mono, monospace' }}>
                  Full Stack Developer and CS researcher building web applications, ML pipelines, and computer vision systems — from UI to algorithm.
                </motion.p>

                {/* CTAs */}
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <a href="https://drive.google.com/file/d/1KHcQ9QnnfI0eWI7lc2_kb1qtTJd5zY3L/view" className="btn-primary" target="_blank" rel="noopener noreferrer"><ExternalLink size={13} /> Resume</a>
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
