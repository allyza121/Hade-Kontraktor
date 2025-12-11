import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onOpenContact }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Tentang Kami', href: '#about' },
        { name: 'Layanan', href: '#services' },
        { name: 'Proyek', href: '#projects' },
        { name: 'Kontak', href: '#contact' },
    ];

    const handleScrollToSection = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);

        if (element) {
            const offsetTop = element.offsetTop - 80;

            if (isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
                // Delay scroll untuk mobile
                setTimeout(() => {
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }, 150); // 150ms biasanya sudah cukup responsif
            } else {
                // Desktop langsung eksekusi
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            window.history.pushState(null, '', href);
        } else {
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans',
                isScrolled
                    ? 'bg-white/90 backdrop-blur-md shadow-md py-4'
                    : 'bg-transparent py-6'
            )}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2">
                    <div className="bg-accent p-2 rounded-lg">
                        <span className="text-white font-bold text-xl">HK</span>
                    </div>
                    <span className={cn("text-2xl font-bold tracking-tight", isScrolled ? "text-primary" : "text-white")}>
                        Hade Kontraktor
                    </span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleScrollToSection(e, link.href)}
                            className={cn(
                                "font-medium transition-colors hover:text-accent cursor-pointer",
                                isScrolled ? "text-primary" : "text-white/90"
                            )}
                        >
                            {link.name}
                        </a>
                    ))}
                    <button
                        onClick={onOpenContact}
                        className="bg-accent text-white px-6 py-2.5 rounded-full font-semibold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30 cursor-pointer"
                    >
                        Hubungi Kami
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-current"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? (
                        <X className={isScrolled ? "text-primary" : "text-white"} />
                    ) : (
                        <Menu className={isScrolled ? "text-primary" : "text-white"} />
                    )}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-primary font-medium text-lg border-b border-gray-50 pb-2 active:text-accent cursor-pointer"
                                    onClick={(e) => handleScrollToSection(e, link.href)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <button
                                onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    onOpenContact();
                                }}
                                className="bg-accent text-white text-center py-3 rounded-xl font-bold mt-2"
                            >
                                Hubungi Kami
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
