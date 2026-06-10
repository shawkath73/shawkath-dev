"use client";

import Link from 'next/link';
import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#080808', borderTop: '2px solid #8b0000' }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '20px 40px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', flexWrap: 'wrap', gap: 14,
      }}>

        {/* Logo */}
        <Link href="/" style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 20, letterSpacing: '0.06em', color: '#f0ede8' }}>
          <span style={{ color: '#8b0000' }}>S</span>hawkath
        </Link>

        {/* Socials + copyright */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {[
            { Icon: Github, href: 'https://github.com/shawkath73', label: 'GitHub' },
            { Icon: Linkedin, href: 'https://www.linkedin.com/in/muhammed-shawkath-v-i-b246b6285', label: 'LinkedIn' },
            { Icon: Twitter, href: 'https://x.com/TheMyst48853387', label: 'Twitter' },
          ].map(({ Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
              aria-label={label}
              style={{ color: '#666', transition: 'color 0.08s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#8b0000'}
              onMouseLeave={e => e.currentTarget.style.color = '#666'}
            >
              <Icon size={15} />
            </a>
          ))}

          <span style={{ color: '#222' }}>|</span>

          <p style={{
            fontFamily: 'Space Mono, monospace', fontSize: 10,
            color: '#555', letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>
            © {year} Shawkath
          </p>
        </div>
      </div>
    </footer>
  );
}
