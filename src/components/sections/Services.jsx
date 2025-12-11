import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Hammer, ClipboardList, Leaf } from 'lucide-react';

const services = [
    {
        icon: <Home className="w-8 h-8" />,
        title: "Residential Construction",
        subtitle: "Pembangunan Rumah Tinggal",
        description: "Mewujudkan hunian impian Anda dengan desain personal dan konstruksi kokoh yang tahan generasi."
    },
    {
        icon: <Building2 className="w-8 h-8" />,
        title: "Commercial Construction",
        subtitle: "Kantor, Retail & Industri",
        description: "Bangunan komersial yang efisien dan estetis untuk mendukung produktivitas bisnis Anda."
    },
    {
        icon: <Hammer className="w-8 h-8" />,
        title: "Renovation & Remodeling",
        subtitle: "Renovasi Modern & Fungsional",
        description: "Transformasi ruang lama menjadi baru dengan sentuhan modern tanpa menghilangkan karakter aslinya."
    },
    {
        icon: <ClipboardList className="w-8 h-8" />,
        title: "Project Management",
        subtitle: "Pengawasan Tepat Waktu",
        description: "Pengelolaan proyek yang transparan, disiplin anggaran, dan tepat waktu dari awal hingga akhir."
    },
    {
        icon: <Leaf className="w-8 h-8 null" />,
        title: "Sustainable Building",
        subtitle: "Solusi Ramah Lingkungan",
        description: "Penerapan teknologi hijau dan material ramah lingkungan untuk masa depan yang lebih baik."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-accent font-bold uppercase tracking-wider text-sm">Layanan Kami</span>
                        <h2 className="text-4xl font-bold text-primary mt-2 mb-4">Solusi Lengkap Kebutuhan Konstruksi</h2>
                        <p className="text-gray-600">Kami menawarkan berbagai layanan konstruksi profesional untuk memenuhi setiap detail visi Anda.</p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group"
                        >
                            <div className="bg-orange-50 w-16 h-16 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-1">{service.title}</h3>
                            <p className="text-sm font-medium text-accent mb-4">{service.subtitle}</p>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
