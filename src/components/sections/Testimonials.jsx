import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Ibu Trias",
        role: "Pemilik Rumah",
        content: "Sangat puas dengan hasil kerja Hade Kontraktor. Timnya profesional, tepat waktu, dan komunikatif. Rumah impian saya terwujud dengan sempurna.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2576&auto=format&fit=crop"
    },
    {
        name: "Bapak Agus",
        role: "Pengelola Gedung",
        content: "Renovasi kantor kami berjalan lancar tanpa mengganggu operasional. Kualitas finishingnya luar biasa rapi. Sangat direkomendasikan!",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop"
    },
    {
        name: "Ibu Sarah",
        role: "Klien Interior",
        content: "Desain interior yang ditawarkan sangat modern dan fungsional. Pengerjaannya cepat dan bersih. Terima kasih Hade Kontraktor!",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop"
    }
];

const Testimonials = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-accent font-bold uppercase tracking-wider text-sm">Kata Klien</span>
                        <h2 className="text-4xl font-bold text-primary mt-2">Kepuasan Klien Prioritas Kami</h2>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col relative"
                        >
                            <Quote className="absolute top-8 right-8 text-gray-100 w-12 h-12 fill-current" />

                            <div className="flex text-accent mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-current" />
                                ))}
                            </div>

                            <p className="text-gray-600 mb-8 italic relative z-10 leading-relaxed">
                                "{item.content}"
                            </p>

                            <div className="mt-auto flex items-center gap-4">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-12 h-12 rounded-full object-cover ring-2 ring-accent/20"
                                />
                                <div>
                                    <h4 className="font-bold text-primary">{item.name}</h4>
                                    <p className="text-sm text-gray-500">{item.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
