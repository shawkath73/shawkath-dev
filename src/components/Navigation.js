"use client";

import { useState, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';

export default function Navigation() {
    const { theme, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'HOME', href: '#home' },
        { name: 'ABOUT', href: '#about' },
        { name: 'HISTORY', href: '#experience' },
        { name: 'SERVICES', href: '#services' },
        { name: 'WORK', href: '#blog' },
        { name: 'CONTACT', href: '#contact' },
    ];

    const scrollToSection = (href) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
                }`}
        >
            <div className="container">
                <div className="flex items-center justify-between h-16">
                    {/* Left Nav Items */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.slice(0, 3).map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.href);
                                }}
                                className="text-xs font-medium transition-colors hover:text-primary"
                                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>

                    {/* Center Logo/Icon */}
                    <div className="flex items-center">
                        <div
                            className="w-10 h-10 border-2 border-white flex items-center justify-center"
                            style={{ transform: 'rotate(45deg)' }}
                        >
                            <div
                                className="w-3 h-3 rounded-full bg-white"
                                style={{ transform: 'rotate(-45deg)' }}
                            />
                        </div>
                    </div>

                    {/* Right Nav Items */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.slice(3).map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.href);
                                }}
                                className="text-xs font-medium transition-colors hover:text-primary"
                                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
}
