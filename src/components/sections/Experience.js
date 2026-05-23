"use client";

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function Experience() {
    const { data } = useData();
    const { experience } = data;

    return (
        <section id="experience" className="py-32 relative">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '100px' }}
                        viewport={{ once: true }}
                        className="h-1 bg-secondary mx-auto mb-8"
                        style={{ boxShadow: '0 0 20px var(--secondary)' }}
                    />

                    <h2 className="gradient-text mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
                        Experience
                    </h2>

                    <p className="text-text-secondary max-w-2xl mx-auto" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.3rem)' }}>
                        Professional journey through innovation and excellence
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="max-w-5xl mx-auto relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-secondary" style={{ boxShadow: '0 0 20px var(--primary)' }} />

                    {experience.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className={`relative mb-16 last:mb-0 ${index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className={`absolute top-8 ${index % 2 === 0 ? 'md:right-0 left-6' : 'md:left-0 left-6'} md:transform md:-translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 border-background z-10`} style={{ boxShadow: '0 0 20px var(--primary)' }} />

                            {/* Content Card */}
                            <motion.div
                                whileHover={{ scale: 1.02, y: -5 }}
                                className="glass p-8 md:p-10 cyber-card ml-16 md:ml-0 relative group"
                            >
                                {/* Hover Glow */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Icon */}
                                <div className="flex items-start gap-6 relative z-10">
                                    <div className="w-16 h-16 rounded-none bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 neon-border group-hover:scale-110 transition-transform">
                                        <Briefcase size={28} className="text-white" />
                                    </div>

                                    <div className="flex-1">
                                        {/* Position */}
                                        <h3
                                            className="text-foreground mb-3 group-hover:text-primary transition-colors"
                                            style={{
                                                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                                                fontFamily: 'Orbitron, sans-serif',
                                                fontWeight: 700,
                                                letterSpacing: '2px',
                                                textTransform: 'uppercase'
                                            }}
                                        >
                                            {exp.position}
                                        </h3>

                                        {/* Company */}
                                        <h4
                                            className="text-secondary mb-4"
                                            style={{
                                                fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
                                                fontFamily: 'Rajdhani, sans-serif',
                                                fontWeight: 600,
                                                letterSpacing: '1px'
                                            }}
                                        >
                                            {exp.company}
                                        </h4>

                                        {/* Duration */}
                                        <div className="flex items-center gap-3 text-text-secondary mb-6">
                                            <Calendar size={18} className="text-primary" />
                                            <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1.1rem' }}>
                                                {exp.duration}
                                            </span>
                                        </div>

                                        {/* Description */}
                                        <p
                                            className="text-text-secondary leading-relaxed"
                                            style={{
                                                fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
                                                fontFamily: 'Rajdhani, sans-serif',
                                                lineHeight: '1.8'
                                            }}
                                        >
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Corner Decorations */}
                                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary opacity-50" />
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-secondary opacity-50" />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
