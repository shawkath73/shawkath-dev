"use client";

import { useData } from '@/context/DataContext';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Code, Palette, Box, Smartphone, Database, Zap, ArrowRight } from 'lucide-react';

const iconMap = { Code, Palette, Box, Smartphone, Database, Zap };

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.09, ease: [0.22,1,0.36,1] } }),
};

export default function ProjectsPage() {
  const { data } = useData();
  const { services } = data;

  return (
    <main className="page-projects page-noise page-enter" style={{ minHeight: '100vh' }}>

      {/* Page header */}
      <div className="page-body" style={{ paddingBottom: 0 }}>
        <div style={{ borderBottom: '1.5px solid #1e1e1e', background: '#111014' }}>
          <div className="container" style={{ padding: '40px 40px 36px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 8 }}>
                ⬤ &nbsp;Page 02 / 04
              </p>
              <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: 1, color: '#f0ede8' }}>
                Projects
              </h1>
            </div>
            <Link href="/blog" className="btn-outline" style={{ fontSize: 11, padding: '10px 20px' }}>
              Next: Articles <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid-bg" style={{ padding: '100px 0 80px' }}>
        <div className="container">

          {/* Section header */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 60, flexWrap: 'wrap', gap: 20 }}>
            <div>
              <span className="section-label">// What I Do</span>
              <h2 style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}>Projects &amp; Services</h2>
              <div className="red-line" />
            </div>
            <Link href="/contact"
              style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'Space Mono, monospace', fontSize: 11, fontWeight: 700, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Start a project <ArrowRight size={13} />
            </Link>
          </motion.div>

          {/* Cards grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3 }}>
            {services.map((svc, i) => {
              const Icon = iconMap[svc.icon] || Code;
              const isCenter = i % 3 === 1;
              return (
                <motion.div key={svc.id} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
                  whileHover={{ y: -6 }}
                  style={{
                    background: isCenter ? '#8b0000' : '#0f0f0f',
                    border: '1.5px solid #222',
                    padding: '36px 32px',
                    position: 'relative', overflow: 'hidden',
                    transition: 'box-shadow 0.08s, border-color 0.08s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '7px 7px 0 ' + (isCenter ? '#f0ede8' : '#8b0000'); e.currentTarget.style.borderColor = isCenter ? '#f0ede8' : '#8b0000'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#222'; }}
                >
                  {/* Ghost number */}
                  <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 80, color: isCenter ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)', position: 'absolute', top: 4, right: 14, lineHeight: 1, userSelect: 'none' }}>
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  {/* Icon box */}
                  <div style={{ width: 44, height: 44, border: `1.5px solid ${isCenter ? 'rgba(255,255,255,0.25)' : '#2a2a2a'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, color: isCenter ? '#f0ede8' : '#8b0000' }}>
                    <Icon size={19} />
                  </div>
                  <h3 style={{ fontFamily: 'Space Mono, monospace', fontSize: 15, marginBottom: 12, fontWeight: 700, color: '#f0ede8', textTransform: 'none' }}>{svc.title}</h3>
                  <p style={{ color: isCenter ? 'rgba(240,237,232,0.7)' : '#555', fontSize: 13, lineHeight: 1.85, fontFamily: 'Space Mono, monospace' }}>{svc.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* CTA Banner */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ marginTop: 60, border: '1.5px solid #8b0000', padding: '44px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, background: 'rgba(139,0,0,0.06)' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', marginBottom: 10 }}>Have a project in mind?</h2>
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
        <Link href="/about"  style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em' }}>← About</Link>
        <Link href="/blog"   style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#c0000a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Articles →</Link>
      </div>
    </main>
  );
}
