
import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ onOpenContact }) => {
    const handleScrollToProjects = (e) => {
        e.preventDefault();
        const element = document.querySelector('#projects');
        if (element) {
            const offsetTop = element.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="home" className="relative h-screen flex items-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2089&auto=format&fit=crop"
                    alt="Modern Architecture"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/30" />
            </div>

            <div className="container mx-auto px-6 relative z-10 pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl text-white"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-1 w-20 bg-accent rounded-full" />
                        <span className="text-accent font-bold tracking-widest uppercase text-sm">Solusi Konstruksi Terbaik</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8 font-sans">
                        Melebihi <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">Imajinasi</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed font-light max-w-2xl">
                        Solusi konstruksi terpercaya sejak 2020. Kami membangun hunian impian dan bangunan komersial dengan standar kualitas tertinggi.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={onOpenContact}
                            className="bg-accent hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:-translate-y-1 shadow-xl shadow-orange-600/30 text-center cursor-pointer"
                        >
                            Hubungi Kami
                        </button>
                        <a
                            href="#projects"
                            onClick={handleScrollToProjects}
                            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg transition-all text-center hover:bg-white hover:text-primary cursor-pointer"
                        >
                            Lihat Proyek
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />
        </section>
    );
};

export default Hero;
