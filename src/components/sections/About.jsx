import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 md:py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="md:w-1/2"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <span className="h-px w-8 bg-accent"></span>
                            <span className="text-accent font-bold uppercase tracking-wider text-sm">Tentang Kami</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
                            Membangun Warisan Lewat <span className="text-accent">Konstruksi Modern</span>
                        </h2>

                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            Didirikan pada tahun 2020, Hade Kontraktor hadir untuk menjawab kebutuhan renovasi dan konstruksi. Bermula dari proyek renovasi bangunan bersejarah, kami kini melayani pembangunan modern dengan tetap menghormati nilai warisan.
                        </p>

                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            Komitmen kami adalah memberikan hasil yang presisi, tahan lama, dan estetis, memastikan setiap sudut bangunan Anda memiliki makna dan fungsi yang optimal.
                        </p>

                        <div className="flex flex-col gap-3">
                            {[
                                "Berpengalaman sejak 2020",
                                "Tim Ahli Bersertifikasi",
                                "Jaminan Kualitas Material"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle className="text-accent w-5 h-5 flex-shrink-0" />
                                    <span className="text-primary font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="md:w-1/2 relative"
                    >
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
                                alt="Construction Site"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative box */}
                        <div className="absolute -bottom-10 -left-10 w-full h-full border-2 border-accent/20 rounded-2xl z-0 hidden md:block" />

                        {/* Experience Badge */}
                        <div className="absolute -bottom-6 -right-6 bg-accent text-white p-8 rounded-tr-2xl rounded-bl-2xl shadow-xl z-20 hidden md:block">
                            <p className="text-5xl font-bold mb-1">5+</p>
                            <p className="text-sm font-medium uppercase tracking-wide">Tahun<br />Pengalaman</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
