"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[128px] animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[128px] animate-pulse-slow delay-1000" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-accent font-mono tracking-widest text-sm mb-4 uppercase">
                        Full Stack Developer
                    </h2>
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
                        Akash Reddy
                    </h1>
                    <p className="max-w-2xl mx-auto text-muted-foreground text-lg md:text-xl mb-12">
                        I'm an Entry-Level Full Stack Developer passionate about building
                        scalable web applications and solving complex technical challenges.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="#projects" className="px-10 py-4 bg-accent text-background font-bold rounded-full hover:shadow-[0_0_30px_rgba(0,255,204,0.4)] transition-all">
                            View Work
                        </a>
                        <a
                            href="/Akash_Reddy_Resume.pdf"
                            download
                            className="px-10 py-4 glass border border-border/50 rounded-full hover:border-accent/50 transition-all cursor-pointer"
                        >
                            Resume
                        </a>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-1 h-12 rounded-full border border-border/50 flex justify-center p-1">
                    <motion.div
                        className="w-full h-3 bg-accent rounded-full"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
