"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AISidekick() {
    const [currentStatus, setCurrentStatus] = useState(0);

    const statusMessages = [
        "SYSTEM READY.",
        "ANALYZING DATA.",
        "PROCESSING REQUEST.",
        "EXECUTION COMPLETE.",
        "OPTIMIZING PERFORMANCE.",
        "READY TO ACCELERATE."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStatus((prev) => (prev + 1) % statusMessages.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [statusMessages.length]);

    return (
        <>
            {/* Status Box - Top Right */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="fixed top-24 right-6 z-40"
            >
                <div
                    className="px-6 py-3 border border-white/30 bg-white/5 backdrop-blur-sm"
                    style={{
                        fontFamily: 'monospace',
                        fontSize: '0.875rem',
                        letterSpacing: '0.05em'
                    }}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStatus}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="text-white"
                        >
                            {statusMessages[currentStatus]}
                        </motion.div>
                    </AnimatePresence>
                    <div className="text-xs text-white/60 mt-1">
                        Double-click to Accelerate
                    </div>
                </div>
            </motion.div>

            {/* Rotating Geometric Shape - Bottom Right */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed bottom-8 right-8 z-40"
            >
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="relative"
                >
                    {/* Outer Diamond */}
                    <div
                        className="w-20 h-20 border-2 border-white/40"
                        style={{
                            transform: 'rotate(45deg)',
                            position: 'relative'
                        }}
                    >
                        {/* Inner Diamond */}
                        <div
                            className="absolute inset-3 border border-white/60 bg-white/5"
                            style={{
                                backdropFilter: 'blur(10px)'
                            }}
                        />
                    </div>
                </motion.div>
            </motion.div>
        </>
    );
}
