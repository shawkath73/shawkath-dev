"use client";

import { motion } from 'framer-motion';
import { useData } from '@/context/DataContext';

export default function Hero() {
  const { data } = useData();
  const { hero } = data;

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToWork = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
      <div className="container">
        <div className="text-center max-w-6xl mx-auto">
          {/* Main Heading - Bold & Centered */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
            style={{
              fontSize: 'clamp(3rem, 12vw, 10rem)',
              lineHeight: '0.95',
              fontWeight: 900,
              letterSpacing: '-0.02em'
            }}
          >
            {hero.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-base mb-16 tracking-widest"
            style={{
              color: 'rgba(255, 255, 255, 0.6)',
              fontFamily: 'monospace',
              letterSpacing: '0.3em',
              textTransform: 'uppercase'
            }}
          >
            {hero.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <button
              onClick={scrollToWork}
              className="cyber-button"
            >
              VIEW WORK
            </button>

            <button
              onClick={scrollToContact}
              className="cyber-button outline"
            >
              CONTACT
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
