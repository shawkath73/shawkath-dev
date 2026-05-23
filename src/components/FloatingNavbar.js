"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/',         label: 'Home' },
  { href: '/about',    label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog',     label: 'Articles' },
  { href: '/contact',  label: 'Contact' },
];

function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  return (
    <motion.div
      style={{
        scaleX,
        position: 'fixed', top: 0, left: 0, right: 0,
        height: '2px', background: '#8b0000',
        transformOrigin: 'left', zIndex: 10000,
        boxShadow: '0 0 8px rgba(139,0,0,0.7)',
      }}
    />
  );
}

export default function FloatingNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <>
      <ScrollBar />

      {/* ════════════════════════════════
          FLOATING NAV BAR
      ════════════════════════════════ */}
      <div style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 9000,
        display: 'flex',
        justifyContent: 'center',
        padding: '14px 28px',
        pointerEvents: 'none',   /* pass-through except for the nav itself */
      }}>
        <motion.nav
          initial={{ y: -70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            pointerEvents: 'all',
            width: '100%',
            maxWidth: 1100,
            height: 52,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            background: scrolled
              ? 'rgba(6,6,6,0.95)'
              : 'rgba(8,8,8,0.80)',
            backdropFilter: 'blur(20px) saturate(1.8)',
            WebkitBackdropFilter: 'blur(20px) saturate(1.8)',
            border: `1px solid ${scrolled ? 'rgba(139,0,0,0.5)' : 'rgba(139,0,0,0.3)'}`,
            boxShadow: scrolled
              ? '0 8px 40px rgba(0,0,0,0.65), 0 0 0 1px rgba(139,0,0,0.15)'
              : '0 2px 20px rgba(0,0,0,0.4)',
            transition: 'background 0.3s, border-color 0.3s, box-shadow 0.3s',
          }}
        >
          {/* ── LOGO ── */}
          <Link href="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <motion.span
              whileHover={{ scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 22, letterSpacing: '0.06em',
                lineHeight: 1, display: 'inline-block',
              }}
            >
              <span style={{ color: '#8b0000', textShadow: '0 0 18px rgba(139,0,0,0.5)' }}>S</span>
              <span style={{ color: '#f0ede8' }}>hawkath</span>
            </motion.span>
          </Link>

          {/* ── DESKTOP LINKS ── */}
          <div
            className="hide-mobile"
            style={{ display: 'flex', alignItems: 'center', gap: 0 }}
            onMouseLeave={() => setHovered(null)}
          >
            {links.map(l => {
              const isActive = pathname === l.href;
              const isHovered = hovered === l.href;
              return (
                <Link key={l.href} href={l.href}
                  onMouseEnter={() => setHovered(l.href)}
                  style={{
                    position: 'relative',
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 11, fontWeight: 700,
                    textTransform: 'uppercase', letterSpacing: '0.12em',
                    color: isActive ? '#f0ede8' : 'rgba(240,237,232,0.72)',
                    padding: '6px 16px',
                    textDecoration: 'none',
                    transition: 'color 0.1s',
                    display: 'inline-block',
                  }}
                >
                  {/* Hover background pill */}
                  <AnimatePresence>
                    {isHovered && !isActive && (
                      <motion.span
                        key="hover-bg"
                        layoutId="nav-hover-bg"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        style={{
                          position: 'absolute', inset: '2px 4px',
                          background: 'rgba(139,0,0,0.12)',
                          border: '1px solid rgba(139,0,0,0.25)',
                          zIndex: -1,
                        }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Active underline */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      style={{
                        position: 'absolute',
                        bottom: 2, left: '16px', right: '16px',
                        height: '2px',
                        background: '#8b0000',
                        boxShadow: '0 0 8px rgba(139,0,0,0.9)',
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}

                  {l.label}
                </Link>
              );
            })}
          </div>

          {/* ── HIRE ME CTA ── */}
          <div className="hide-mobile" style={{ flexShrink: 0 }}>
            <Link href="/contact">
              <motion.span
                whileHover={{
                  background: '#8b0000',
                  borderColor: '#8b0000',
                  boxShadow: '3px 3px 0 rgba(240,237,232,0.2)',
                  x: -2, y: -2,
                }}
                whileTap={{ x: 1, y: 1, boxShadow: 'none' }}
                transition={{ duration: 0.1 }}
                style={{
                  display: 'inline-block',
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 10, fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.12em',
                  color: '#f0ede8',
                  padding: '8px 18px',
                  background: 'transparent',
                  border: '1.5px solid rgba(240,237,232,0.3)',
                  cursor: 'pointer',
                }}
              >
                Hire Me
              </motion.span>
            </Link>
          </div>

          {/* ── MOBILE HAMBURGER ── */}
          <motion.button
            className="show-mobile"
            onClick={() => setMenuOpen(v => !v)}
            whileTap={{ scale: 0.9 }}
            style={{
              background: 'none', border: 'none',
              color: '#f0ede8', padding: 4, cursor: 'pointer',
              marginLeft: 'auto',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={menuOpen ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{ display: 'flex' }}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </motion.nav>
      </div>

      {/* ── MOBILE DROPDOWN ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: 80, left: 14, right: 14,
              zIndex: 8999,
              background: 'rgba(6,6,6,0.97)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(139,0,0,0.4)',
              boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
              overflow: 'hidden',
            }}
          >
            {links.map((l, i) => {
              const isActive = pathname === l.href;
              return (
                <motion.div
                  key={l.href}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                >
                  <Link href={l.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '14px 22px',
                      fontFamily: 'Space Mono, monospace',
                      fontSize: 12, fontWeight: 700,
                      textTransform: 'uppercase', letterSpacing: '0.1em',
                      color: isActive ? '#f0ede8' : 'rgba(240,237,232,0.6)',
                      borderLeft: `3px solid ${isActive ? '#8b0000' : 'transparent'}`,
                      borderBottom: i < links.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                      background: isActive ? 'rgba(139,0,0,0.1)' : 'transparent',
                      transition: 'background 0.1s',
                    }}
                  >
                    <span>{l.label}</span>
                    {isActive && (
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#8b0000' }} />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
