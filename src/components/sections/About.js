"use client";

import { motion } from 'framer-motion';
import { User, Award, Cpu, Zap } from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function About() {
    const { data } = useData();
    const { about } = data;

    return (
        <section id="about" className="py-32 relative">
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
                        About Me
                    </h2>

                    <p className="text-text-secondary max-w-2xl mx-auto" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.3rem)' }}>
                        Innovator. Creator. Problem Solver.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="glass p-10 cyber-card relative group">
                            {/* Animated Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Header */}
                            <div className="flex items-center gap-5 mb-8 relative z-10">
                                <div className="w-20 h-20 rounded-none bg-gradient-to-br from-primary to-secondary flex items-center justify-center neon-border">
                                    <User size={36} className="text-white" />
                                </div>
                                <h3
                                    className="text-foreground"
                                    style={{
                                        fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                                        fontFamily: 'Orbitron, sans-serif',
                                        fontWeight: 700,
                                        letterSpacing: '2px',
                                        textTransform: 'uppercase'
                                    }}
                                >
                                    {about.title}
                                </h3>
                            </div>

                            {/* Description */}
                            <p
                                className="text-text-secondary mb-10 leading-relaxed relative z-10"
                                style={{
                                    fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)',
                                    fontFamily: 'Rajdhani, sans-serif',
                                    lineHeight: '1.9'
                                }}
                            >
                                {about.description}
                            </p>

                            {/* Skills Header */}
                            <div className="flex items-center gap-3 mb-6 relative z-10">
                                <Award size={28} className="text-secondary" />
                                <h4
                                    className="text-foreground"
                                    style={{
                                        fontSize: 'clamp(1.3rem, 2vw, 1.6rem)',
                                        fontFamily: 'Orbitron, sans-serif',
                                        fontWeight: 600,
                                        letterSpacing: '2px',
                                        textTransform: 'uppercase'
                                    }}
                                >
                                    Skills & Expertise
                                </h4>
                            </div>

                            {/* Skills Grid */}
                            <div className="flex flex-wrap gap-4 relative z-10">
                                {about.skills.map((skill, index) => (
                                    <motion.span
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ scale: 1.1, y: -5 }}
                                        className="px-6 py-3 rounded-none neon-border bg-gradient-to-r from-primary/10 to-secondary/10 text-foreground font-semibold relative overflow-hidden group/skill cursor-pointer"
                                        style={{
                                            fontFamily: 'Rajdhani, sans-serif',
                                            fontSize: '1.1rem',
                                            letterSpacing: '1px'
                                        }}
                                    >
                                        <span className="relative z-10">{skill}</span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover/skill:opacity-20 transition-opacity" />
                                    </motion.span>
                                ))}
                            </div>

                            {/* Corner Decorations */}
                            <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary opacity-30" />
                            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-secondary opacity-30" />
                        </div>
                    </motion.div>

                    {/* Right Side - Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="glass p-12 h-full flex flex-col items-center justify-center cyber-card relative overflow-hidden group">
                            {/* Animated Background Circles */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    rotate: [0, 180, 360]
                                }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 opacity-10"
                            >
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-4 border-primary rounded-full" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 border-4 border-secondary rounded-full" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-4 border-secondary rounded-full" />
                            </motion.div>

                            {/* Central Icon */}
                            <motion.div
                                animate={{
                                    rotate: [0, 360],
                                    scale: [1, 1.1, 1]
                                }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                className="relative z-10 mb-10"
                            >
                                <div className="w-48 h-48 rounded-none bg-gradient-to-br from-primary via-secondary to-secondary flex items-center justify-center neon-border relative">
                                    <Cpu size={100} className="text-white" />

                                    {/* Corner Accents */}
                                    <div className="absolute -top-3 -left-3 w-8 h-8 border-t-4 border-l-4 border-primary" />
                                    <div className="absolute -top-3 -right-3 w-8 h-8 border-t-4 border-r-4 border-secondary" />
                                    <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-4 border-l-4 border-secondary" />
                                    <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-4 border-r-4 border-primary" />
                                </div>
                            </motion.div>

                            {/* Text */}
                            <div className="text-center relative z-10">
                                <p
                                    className="gradient-text mb-4"
                                    style={{
                                        fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                                        fontFamily: 'Orbitron, sans-serif',
                                        fontWeight: 800
                                    }}
                                >
                                    Passionate About
                                </p>
                                <p
                                    className="text-text-secondary"
                                    style={{
                                        fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
                                        fontFamily: 'Rajdhani, sans-serif',
                                        fontWeight: 500
                                    }}
                                >
                                    Creating Amazing Digital Experiences
                                </p>
                            </div>

                            {/* Floating Icons */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute top-10 right-10"
                            >
                                <Zap size={32} className="text-primary opacity-30" />
                            </motion.div>
                            <motion.div
                                animate={{ y: [0, 20, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute bottom-10 left-10"
                            >
                                <Zap size={32} className="text-secondary opacity-30" />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
