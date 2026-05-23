"use client";

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send } from 'lucide-react';
import { useData } from '@/context/DataContext';
import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

export default function Contact() {
    const { data } = useData();
    const { contact } = data;
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success('Message sent successfully! (Demo mode)');
        setFormData({ name: '', email: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-32 relative">
            <Toaster position="top-right" />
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
                        className="h-1 bg-primary mx-auto mb-8 glow"
                    />

                    <h2 className="gradient-text mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
                        Get In Touch
                    </h2>

                    <p className="text-text-secondary max-w-2xl mx-auto" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.3rem)' }}>
                        Let's work together on your next project
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="glass p-10 rounded-2xl h-full">
                            <h3 className="text-2xl font-bold mb-10 text-foreground">
                                Contact Information
                            </h3>

                            <div className="space-y-8">
                                <motion.div
                                    whileHover={{ x: 10 }}
                                    className="flex items-center gap-5"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                                        <Mail size={24} className="text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-text-secondary mb-1">Email</p>
                                        <p className="text-foreground font-semibold text-lg">{contact.email}</p>
                                    </div>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 10 }}
                                    className="flex items-center gap-5"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                                        <Phone size={24} className="text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-text-secondary mb-1">Phone</p>
                                        <p className="text-foreground font-semibold text-lg">{contact.phone}</p>
                                    </div>
                                </motion.div>

                                <motion.div
                                    whileHover={{ x: 10 }}
                                    className="flex items-center gap-5"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                                        <MapPin size={24} className="text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-text-secondary mb-1">Location</p>
                                        <p className="text-foreground font-semibold text-lg">{contact.location}</p>
                                    </div>
                                </motion.div>
                            </div>

                            <div className="mt-12 pt-10 border-t border-white/10">
                                <h4 className="text-lg font-semibold mb-6 text-foreground">Follow Me</h4>
                                <div className="flex gap-4">
                                    {[
                                        { icon: Github, url: contact.social.github },
                                        { icon: Linkedin, url: contact.social.linkedin },
                                        { icon: Twitter, url: contact.social.twitter }
                                    ].map((social, index) => (
                                        <motion.a
                                            key={index}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.1, y: -5 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                                        >
                                            <social.icon size={20} />
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <form onSubmit={handleSubmit} className="glass p-10 rounded-2xl">
                            <div className="mb-6">
                                <label className="block text-sm font-semibold mb-3 text-foreground">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-primary text-foreground transition-all"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-semibold mb-3 text-foreground">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-primary text-foreground transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="mb-8">
                                <label className="block text-sm font-semibold mb-3 text-foreground">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-primary text-foreground resize-none transition-all"
                                    placeholder="Your message here..."
                                />
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold flex items-center justify-center gap-3 hover:shadow-2xl transition-shadow"
                            >
                                Send Message
                                <Send size={20} />
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
