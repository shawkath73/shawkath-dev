"use client";

import { useState } from 'react';
import { useData } from '@/context/DataContext';
import Link from 'next/link';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import emailjs from '@emailjs/browser';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] } }),
};

export default function ContactPage() {
  const { data } = useData();
  const { contact } = data;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      await emailjs.send(
        'service_9mfg068',
        'template_prmyshl',
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        'hBv8mrSMxPh5PoUD3'
      );
      toast.success("Message sent! I'll reply soon.", {
        style: { background: '#0f0f0f', color: '#f0ede8', border: '1.5px solid #8b0000', borderRadius: 0, fontFamily: 'Space Mono, monospace', fontSize: 12 },
        iconTheme: { primary: '#8b0000', secondary: '#fff' },
      });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('Failed to send. Please try again.', {
        style: { background: '#0f0f0f', color: '#f0ede8', border: '1.5px solid #8b0000', borderRadius: 0, fontFamily: 'Space Mono, monospace', fontSize: 12 },
      });
    } finally {
      setSending(false);
    }
  };
  return (
    <main className="page-contact page-noise page-enter" style={{ minHeight: '100vh' }}>
      <Toaster position="top-right" />

      {/* Page header */}
      <div className="page-body" style={{ paddingBottom: 0 }}>
        <div style={{ borderBottom: '1.5px solid #1a0808', background: '#110608' }}>
          <div className="container" style={{ padding: '40px 40px 36px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#8b0000', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 8 }}>
                ⬤ &nbsp;Page 04 / 04
              </p>
              <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(2rem, 7vw, 6rem)', lineHeight: 1, color: '#f0ede8' }}>
                Contact
              </h1>
            </div>
            <Link href="/" className="btn-outline" style={{ fontSize: 11, padding: '10px 20px' }}>
              ← Back Home
            </Link>
          </div>
        </div>
      </div>

      {/* Big CTA */}
      <div className="grid-bg">
        <div className="container" style={{ padding: '80px 40px 0' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 64 }}>
            <span className="section-label">// Let's Talk</span>
            <h2 style={{ fontSize: 'clamp(2rem, 6vw, 6rem)', marginTop: 12, lineHeight: 1 }}>
              Let's Build<br />
              <span style={{ color: '#8b0000' }}>Something.</span>
            </h2>
            <div style={{ width: 48, height: 3, background: '#8b0000', margin: '20px auto 0' }} />
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 3, marginBottom: 80 }}>

            {/* Info card */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} style={{ height: '100%' }}>
              <div style={{ background: '#0f0f0f', border: '1.5px solid #1e1e1e', padding: 36, height: '100%' }}>
                <h3 style={{ fontFamily: 'Space Mono, monospace', fontSize: 13, fontWeight: 700, marginBottom: 28, color: '#f0ede8', textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1.5px solid #1e1e1e', paddingBottom: 16 }}>
                  Contact Info
                </h3>
                {[
                  { Icon: Mail, label: 'Email', value: contact.email },
                  { Icon: Phone, label: 'Phone', value: contact.phone },
                  { Icon: MapPin, label: 'Location', value: contact.location },
                ].map(({ Icon, label, value }, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 24, alignItems: 'flex-start' }}>
                    <div style={{ width: 36, height: 36, border: '1.5px solid #8b0000', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b0000', flexShrink: 0 }}>
                      <Icon size={14} />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#444', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>{label}</p>
                      <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 13, fontWeight: 700, color: '#f0ede8' }}>{value}</p>
                    </div>
                  </div>
                ))}
                <div style={{ borderTop: '1.5px solid #1e1e1e', marginTop: 8, paddingTop: 22 }}>
                  <p style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#444', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>Find me online</p>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[
                      { Icon: Github, url: contact.social.github },
                      { Icon: Linkedin, url: contact.social.linkedin },
                      { Icon: Twitter, url: contact.social.twitter },
                    ].map(({ Icon, url }, i) => (
                      <motion.a key={i} href={url} target="_blank" rel="noreferrer"
                        whileHover={{ y: -2 }}
                        style={{ width: 36, height: 36, border: '1.5px solid #2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f0ede8', transition: 'border-color 0.08s, background 0.08s' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = '#8b0000'; e.currentTarget.style.background = '#8b0000'; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2a2a'; e.currentTarget.style.background = 'transparent'; }}>
                        <Icon size={13} />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1} style={{ height: '100%' }}>
              <form onSubmit={handleSubmit} style={{ background: '#0f0f0f', border: '1.5px solid #1e1e1e', padding: 36, height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#444', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Name</label>
                    <input className="input-field" type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Doe" required />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#444', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Email</label>
                    <input className="input-field" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" required />
                  </div>
                </div>
                <div style={{ marginBottom: 24, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <label style={{ display: 'block', fontFamily: 'Space Mono, monospace', fontSize: 10, color: '#444', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Message</label>
                  <textarea className="input-field" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project..." required rows={5} style={{ resize: 'none', flex: 1 }} />
                </div>
                <motion.button type="submit" className="btn-primary"
                  whileTap={{ scale: 0.97 }}
                  style={{ width: '100%', justifyContent: 'center', opacity: sending ? 0.65 : 1 }}
                  disabled={sending}>
                  {sending ? 'Sending...' : 'Send Message'} <Send size={13} />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer nav */}
      <div style={{ borderTop: '1.5px solid #1a1a1a', background: '#080808', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/blog" style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em' }}>← Articles</Link>
        <Link href="/" style={{ fontFamily: 'Space Mono, monospace', fontSize: 11, color: '#c0000a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Home →</Link>
      </div>
    </main>
  );
}
