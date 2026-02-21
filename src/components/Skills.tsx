"use client";

import React from 'react';
import { motion } from 'framer-motion';

const skills = [
    { name: 'C', level: 85 },
    { name: 'HTML / CSS', level: 98 },
    { name: 'JavaScript', level: 95 },
    { name: 'PHP', level: 80 },
    { name: 'React / Next.js', level: 92 },
    { name: 'Node.js / Express', level: 88 },
    { name: 'MySQL', level: 85 },
    { name: 'WordPress Core', level: 75 },
    { name: 'GitHub', level: 90 },
];

const Skills: React.FC = () => {
    return (
        <section id="skills" className="py-24 glass">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter">
                        Technical <span className="text-accent text-glow">Expertise</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        A comprehensive set of tools and technologies I use to bring futuristic ideas to life.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="neon-card p-8 rounded-2xl"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-bold">{skill.name}</h3>
                                <span className="text-accent font-mono">{skill.level}%</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                                    className="h-full bg-accent shadow-[0_0_10px_rgba(0,255,204,0.5)]"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
