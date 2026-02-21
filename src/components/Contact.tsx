"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

const Contact: React.FC = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter">
                        Get In <span className="text-accent text-glow">Touch</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Have a project in mind or just want to say hi? I'd love to hear from you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="neon-card p-8 rounded-3xl flex gap-6 items-start">
                            <div className="p-4 bg-accent/10 rounded-2xl text-accent">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-1">Email</h4>
                                <p className="text-muted-foreground">Akashreddyp6360@gmail.com</p>
                            </div>
                        </div>

                        <div className="neon-card p-8 rounded-3xl flex gap-6 items-start">
                            <div className="p-4 bg-accent/10 rounded-2xl text-accent">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-1">Phone</h4>
                                <p className="text-muted-foreground">+91 7899023774</p>
                            </div>
                        </div>

                        <div className="neon-card p-8 rounded-3xl flex gap-6 items-start">
                            <div className="p-4 bg-accent/10 rounded-2xl text-accent">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-1">Location</h4>
                                <p className="text-muted-foreground">Hyderabad, India</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-8 md:p-12 rounded-3xl border border-border/50"
                    >
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground ml-1">Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all"
                                    placeholder="John Doe"
                                    value={formState.name}
                                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground ml-1">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all"
                                    placeholder="john@example.com"
                                    value={formState.email}
                                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground ml-1">Message</label>
                                <textarea
                                    rows={4}
                                    className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:border-accent outline-none transition-all resize-none"
                                    placeholder="Your message here..."
                                    value={formState.message}
                                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full py-4 bg-accent text-background font-bold rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(0,255,204,0.3)] transition-all"
                            >
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
