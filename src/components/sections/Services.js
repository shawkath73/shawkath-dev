"use client";

import { motion } from 'framer-motion';
import { Code, Palette, Box, Smartphone, Database, Zap } from 'lucide-react';
import { useData } from '@/context/DataContext';

const iconMap = {
    Code: Code,
    Palette: Palette,
    Box: Box,
    Smartphone: Smartphone,
    Database: Database,
    Zap: Zap,
};

export default function Services() {
    const { data } = useData();
    const { services } = data;

    return (
        <section id="services">
            <div className="container">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mb-16"
                >
                    <h2 className="mb-4">Services</h2>
                    <p className="text-lg md:text-xl" style={{ color: 'var(--text-secondary)' }}>
                        Specialized services to bring your ideas to life with modern technology and creative solutions.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-3">
                    {services.map((service, index) => {
                        const Icon = iconMap[service.icon] || Code;
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="card"
                            >
                                {/* Icon */}
                                <div
                                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
                                    style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
                                >
                                    <Icon size={24} style={{ color: 'var(--primary)' }} />
                                </div>

                                {/* Title */}
                                <h3 className="mb-3">{service.title}</h3>

                                {/* Description */}
                                <p style={{ color: 'var(--text-secondary)' }}>
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
