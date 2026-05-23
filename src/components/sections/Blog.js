"use client";

import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowRight, BookOpen } from 'lucide-react';
import { useData } from '@/context/DataContext';

export default function Blog() {
    const { data } = useData();
    const { blog } = data;

    return (
        <section id="blog" className="py-32 relative">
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
                        className="h-1 bg-primary mx-auto mb-8"
                        style={{ boxShadow: '0 0 20px var(--primary)' }}
                    />

                    <h2 className="gradient-text mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
                        Latest Posts
                    </h2>

                    <p className="text-text-secondary max-w-2xl mx-auto" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.3rem)' }}>
                        Insights, tutorials, and thoughts on technology
                    </p>
                </motion.div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blog.map((post, index) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            whileHover={{ y: -15, scale: 1.02 }}
                            className="glass rounded-none overflow-hidden cyber-card group cursor-pointer relative"
                        >
                            {/* Image/Header Section */}
                            <div className="h-56 bg-gradient-to-br from-primary via-secondary to-secondary relative overflow-hidden">
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                                {/* Animated Grid Overlay */}
                                <div className="absolute inset-0 opacity-20">
                                    <div className="w-full h-full" style={{
                                        backgroundImage: 'linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)',
                                        backgroundSize: '20px 20px'
                                    }} />
                                </div>

                                {/* Icon */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <motion.div
                                        whileHover={{ scale: 1.2, rotate: 360 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <BookOpen size={80} className="text-white opacity-80" />
                                    </motion.div>
                                </div>

                                {/* Category Badge */}
                                <div className="absolute top-4 right-4 px-4 py-2 bg-black/60 backdrop-blur-sm border border-primary">
                                    <div className="flex items-center gap-2">
                                        <Tag size={14} className="text-primary" />
                                        <span className="text-white text-sm font-semibold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 relative">
                                {/* Date */}
                                <div className="flex items-center gap-2 text-text-secondary mb-4">
                                    <Calendar size={16} className="text-primary" />
                                    <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '1rem' }}>
                                        {new Date(post.date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3
                                    className="text-foreground mb-4 group-hover:text-primary transition-colors"
                                    style={{
                                        fontSize: 'clamp(1.3rem, 2vw, 1.6rem)',
                                        fontFamily: 'Orbitron, sans-serif',
                                        fontWeight: 700,
                                        letterSpacing: '1px',
                                        lineHeight: '1.3'
                                    }}
                                >
                                    {post.title}
                                </h3>

                                {/* Excerpt */}
                                <p
                                    className="text-text-secondary mb-6 line-clamp-3"
                                    style={{
                                        fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                                        fontFamily: 'Rajdhani, sans-serif',
                                        lineHeight: '1.7'
                                    }}
                                >
                                    {post.excerpt}
                                </p>

                                {/* Read More Link */}
                                <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-4 transition-all">
                                    <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.9rem', letterSpacing: '1px' }}>
                                        READ MORE
                                    </span>
                                    <ArrowRight size={18} />
                                </div>

                                {/* Bottom Glow Line */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" style={{ boxShadow: '0 0 20px var(--primary)' }} />
                            </div>

                            {/* Corner Accents */}
                            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary opacity-50" />
                            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-secondary opacity-50" />
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
