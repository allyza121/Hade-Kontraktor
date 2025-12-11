import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, HardHat, FileCheck } from 'lucide-react';

const Features = () => {
    return (
        <section className="py-20 bg-primary text-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-64 h-64 bg-accent blur-[100px] rounded-full" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 blur-[100px] rounded-full" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                    {[
                        {
                            icon: <ShieldCheck className="w-12 h-12" />,
                            title: "Quality Assurance",
                            desc: "Kontrol kualitas ketat di setiap tahap untuk hasil sempurna."
                        },
                        {
                            icon: <HardHat className="w-12 h-12" />,
                            title: "Safety Standards",
                            desc: "Prioritas keamanan kerja dan kepatuhan regulasi penuh."
                        },
                        {
                            icon: <FileCheck className="w-12 h-12" />,
                            title: "Standar SNI",
                            desc: "Konstruksi yang memenuhi dan melampaui Standar Nasional Indonesia."
                        }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center p-6"
                        >
                            <div className="bg-white/10 p-4 rounded-full mb-6 backdrop-blur-sm text-accent">
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                            <p className="text-gray-300 max-w-xs">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
