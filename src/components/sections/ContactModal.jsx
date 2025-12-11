import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Phone, User, Mail, MessageSquare, CheckCircle } from 'lucide-react';

import { supabase } from '../../lib/supabase';

const ContactModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: 'Konstruksi Rumah',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from('hdk_contacts')
                .insert([{
                    name: formData.name,
                    phone: formData.phone,
                    service: formData.service,
                    message: formData.message,
                    created_at: new Date()
                }]);

            if (error) throw error;

            setIsSubmitted(true);
            setFormData({
                name: '',
                phone: '',
                service: 'Konstruksi Rumah',
                message: ''
            });
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Maaf, terjadi kesalahan. Silakan coba lagi nanti.');
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setIsSubmitted(false);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed z-50 bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                        {/* Header */}
                        {!isSubmitted && (
                            <div className="bg-primary px-6 py-4 flex justify-between items-center shrink-0">
                                <div>
                                    <h3 className="text-xl font-bold text-white">Hubungi Kami</h3>
                                    <p className="text-blue-200 text-xs mt-1">Konsultasikan proyek impian Anda gratis</p>
                                </div>
                                <button
                                    onClick={handleClose}
                                    className="text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        )}

                        {/* Content */}
                        <div className="p-6 overflow-y-auto">
                            <AnimatePresence mode="wait">
                                {isSubmitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="flex flex-col items-center text-center py-8"
                                    >
                                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                            <CheckCircle className="w-10 h-10 text-green-600" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-primary mb-2">Pesan Terkirim!</h3>
                                        <p className="text-gray-500 mb-8 max-w-xs mx-auto">
                                            Terima kasih telah menghubungi kami. Tim Hade Kontraktor akan segera membalas pesan Anda.
                                        </p>
                                        <button
                                            onClick={handleClose}
                                            className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors w-full"
                                        >
                                            Tutup
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit}
                                        className="space-y-4"
                                    >
                                        <div className="space-y-1">
                                            <label className="text-sm font-semibold text-gray-700">Nama Lengkap</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="Masukkan nama Anda"
                                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-sm"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-sm font-semibold text-gray-700">Nomor WhatsApp</label>
                                            <div className="relative">
                                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                                <input
                                                    type="tel"
                                                    required
                                                    placeholder="08xxxxxxxxxx"
                                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-sm"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-sm font-semibold text-gray-700">Jenis Layanan</label>
                                            <select
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all text-sm bg-white"
                                                value={formData.service}
                                                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                            >
                                                <option>Konstruksi Rumah</option>
                                                <option>Bangunan Komersial</option>
                                                <option>Renovasi</option>
                                                <option>Interior Design</option>
                                                <option>Consulting</option>
                                            </select>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-sm font-semibold text-gray-700">Pesan / Detail Proyek</label>
                                            <div className="relative">
                                                <MessageSquare className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                                                <textarea
                                                    required
                                                    rows={4}
                                                    placeholder="Ceritakan sedikit tentang rencana proyek Anda..."
                                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all placeholder:text-gray-400 text-sm resize-none"
                                                    value={formData.message}
                                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full bg-accent hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {loading ? 'Mengirim...' : (
                                                <>
                                                    <Send className="w-4 h-4" />
                                                    Kirim Pesan
                                                </>
                                            )}
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ContactModal;
