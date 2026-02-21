"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: 'interview-prep-ai',
        description: 'An AI-powered interview preparation platform built with TypeScript.',
        tech: ['TypeScript', 'AI', 'Full Stack'],
        image: 'IP',
        link: 'https://github.com/akhi-creator/interview-prep-ai',
    },
    {
        title: 'E-commerce-web',
        description: 'A full-featured e-commerce platform with product management and secure checkout.',
        tech: ['JavaScript', 'React', 'Node.js', 'Express'],
        image: 'EC',
        link: 'https://github.com/akhi-creator/E-commerce-web',
    },
    {
        title: 'Netflix-clone',
        description: 'A high-fidelity Netflix clone replicating the streaming experience with dynamic data.',
        tech: ['TypeScript', 'React', 'API Integration'],
        image: 'NC',
        link: 'https://github.com/akhi-creator/Netflix-clone',
    },
    {
        title: 'Amazon-web-',
        description: 'A web-based clone of the Amazon storefront highlighting UI/UX design.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        image: 'AW',
        link: 'https://github.com/akhi-creator/Amazon-web-',
    },
    {
        title: 'Calculator',
        description: 'A sleek, functional calculator application built with core web technologies.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        image: 'CL',
        link: 'https://github.com/akhi-creator/Calculator',
    },
];

const Portfolio: React.FC = () => {
    return (
        <section id="projects" className="py-24">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter">
                            Selected <span className="text-accent text-glow">Projects</span>
                        </h2>
                        <p className="text-muted-foreground max-w-xl">
                            Exploring the intersection of design and technology through experimental and production projects.
                        </p>
                    </div>
                    <button className="text-accent hover:underline font-medium">View All Projects →</button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group neon-card flex flex-col rounded-3xl overflow-hidden"
                        >
                            <div className="aspect-video bg-muted relative overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center text-accent/10 text-6xl font-black">
                                    {project.image}
                                </div>
                                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-background rounded-full hover:scale-110 transition-transform">
                                        <Github size={20} />
                                    </a>
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-background rounded-full hover:scale-110 transition-transform">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map(t => (
                                        <span key={t} className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-accent/10 text-accent rounded-md">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-muted-foreground text-sm line-clamp-3">
                                    {project.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
