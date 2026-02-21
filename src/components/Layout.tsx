import React from 'react';
import Head from 'next/head';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-white">
            <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-border/50">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="text-2xl font-bold text-glow tracking-tighter">
                        PORT<span className="text-accent">FOLIO</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <a href="#about" className="hover:text-accent transition-colors">About</a>
                        <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
                        <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
                        <a href="#contact" className="px-5 py-2 glass border border-accent/20 rounded-full hover:border-accent/50 transition-all text-accent">
                            Contact
                        </a>
                    </div>
                </div>
            </nav>

            <main>{children}</main>

            <footer className="py-20 border-t border-border/50 glass">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-xl font-bold text-glow">
                        PORT<span className="text-accent">FOLIO</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                        © {new Date().getFullYear()} Akash Reddy. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="https://github.com/akhi-creator" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors">GitHub</a>
                        <a href="https://linkedin.com/in/akashreddy6360" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors">LinkedIn</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
