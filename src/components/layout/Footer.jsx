import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-primary text-white pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-accent p-2 rounded-lg">
                                <span className="text-white font-bold text-xl">HK</span>
                            </div>
                            <span className="text-2xl font-bold tracking-tight">Hade Kontraktor</span>
                        </div>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Mitra konstruksi terpercaya Anda untuk mewujudkan bangunan impian dengan kualitas terbaik dan standar profesional tinggi.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Tautan Cepat</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#home" className="hover:text-accent transition-colors">Beranda</a></li>
                            <li><a href="#about" className="hover:text-accent transition-colors">Tentang Kami</a></li>
                            <li><a href="#services" className="hover:text-accent transition-colors">Layanan</a></li>
                            <li><a href="#projects" className="hover:text-accent transition-colors">Proyek</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Layanan</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="hover:text-accent transition-colors cursor-pointer">Konstruksi Rumah</li>
                            <li className="hover:text-accent transition-colors cursor-pointer">Bangunan Komersial</li>
                            <li className="hover:text-accent transition-colors cursor-pointer">Renovasi</li>
                            <li className="hover:text-accent transition-colors cursor-pointer">Desain Interior</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Kontak Kami</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                                <span>Cicalengka, Kab. Bandung,<br />Jawa Barat 40395</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                                <span>+62 851 7996 1899</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                                <span>hadekontraktor1@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>© 2025 Hade Kontraktor. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
