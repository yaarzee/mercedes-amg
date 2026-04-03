import React, { useState, useEffect, useRef } from 'react';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { addTestDriveBooking } from '../services/firestoreService';
import gsap from 'gsap';
import { X, Calendar, User, Mail, Phone, ChevronRight, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const BookingModal = () => {
    const { isBookingModalOpen, closeBookingModal, selectedModel } = useBooking();
    const { user } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    
    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
    });

    const modalRef = useRef(null);
    const overlayRef = useRef(null);

    // Sync user data if logged in
    useEffect(() => {
        if (user && isBookingModalOpen) {
            setFormData(prev => ({
                ...prev,
                name: user.displayName || '',
                email: user.email || '',
            }));
        }
    }, [user, isBookingModalOpen]);

    // GSAP Animations
    useEffect(() => {
        if (isBookingModalOpen) {
            document.body.style.overflow = 'hidden';
            let ctx = gsap.context(() => {
                gsap.fromTo(overlayRef.current, 
                    { opacity: 0 }, 
                    { opacity: 1, duration: 0.4, ease: 'power2.out' }
                );
                gsap.fromTo(modalRef.current, 
                    { y: 50, opacity: 0, scale: 0.95 }, 
                    { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
                );
            });
            return () => ctx.revert();
        } else {
            document.body.style.overflow = 'unset';
            setIsSuccess(false);
            setFormData({ name: '', email: '', phone: '', date: '' });
        }
    }, [isBookingModalOpen]);

    const handleClose = () => {
        gsap.to(modalRef.current, { 
            y: 30, opacity: 0, scale: 0.95, duration: 0.3, ease: 'power2.in',
            onComplete: closeBookingModal 
        });
        gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);
        try {
            const bookingData = {
                model: selectedModel || 'General Inquiry',
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                preferredDate: formData.date,
            };

            // Promise with timeout
            const bookingPromise = addTestDriveBooking(user?.uid || null, bookingData);
            
            const timeoutPromise = new Promise((_, reject) => 
                setTimeout(() => reject(new Error('TIMEOUT')), 20000)
            );

            const result = await Promise.race([bookingPromise, timeoutPromise]);
            
            if (result) {
                setIsSuccess(true);
                toast.success('Test drive requested successfully!', { icon: '🏎️' });
            } else {
                toast.error('Failed to book test drive. Please check your network or try again later.');
            }
        } catch (error) {
            console.error('Booking error:', error);
            if (error.message === 'TIMEOUT') {
                toast.error('Request timed out. Please ensure your internet is stable or try again later.', { duration: 5000 });
            } else if (error.code === 'permission-denied') {
                toast.error('Security error: Firestore rules are blocking this request. Please contact support.', { duration: 6000 });
            } else {
                toast.error('Something went wrong. Please try again.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isBookingModalOpen) return null;

    return (
        <div 
            ref={overlayRef}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8 bg-obsidian/80 backdrop-blur-md"
        >
            <div 
                ref={modalRef}
                className="relative w-full max-w-2xl bg-slate/90 backdrop-blur-2xl border border-champagne/30 rounded-[2.5rem] shadow-[0_20px_80px_rgba(0,0,0,0.6)] overflow-hidden"
            >
                {/* Close Button */}
                <button 
                    onClick={handleClose}
                    className="absolute top-6 right-6 z-20 p-2 rounded-full bg-ivory/5 text-ivory/60 hover:bg-champagne hover:text-obsidian transition-all duration-300"
                >
                    <X size={20} />
                </button>

                <div className="flex flex-col md:flex-row h-full min-h-[500px]">
                    
                    {/* Left Panel — Visual Decor */}
                    <div className="hidden md:flex md:w-1/3 bg-obsidian relative overflow-hidden flex-col p-8 justify-end">
                        <div className="absolute inset-0">
                            <img 
                                src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80" 
                                alt="AMG Performance" 
                                className="w-full h-full object-cover opacity-60 filter-premium mix-blend-screen"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
                        </div>
                        <div className="relative z-10">
                            <span className="font-mono text-[10px] text-champagne tracking-[0.3em] uppercase block mb-4">// SELECT PERFORMANCE</span>
                            <h2 className="font-sans font-bold text-3xl text-ivory leading-tight">Driven by <br/><span className="text-champagne">Precision.</span></h2>
                        </div>
                    </div>

                    {/* Right Panel — Form */}
                    <div className="flex-1 p-8 sm:p-12 flex flex-col justify-center">
                        
                        {!isSuccess ? (
                            <>
                                <div className="mb-8">
                                    <h3 className="font-sans font-bold text-3xl text-ivory mb-2 tracking-tight">Book Your Experience.</h3>
                                    <p className="font-serif italic text-lg text-champagne">
                                        Test drive the <span className="font-sans not-italic font-bold text-ivory underline decoration-champagne/50 underline-offset-4">{selectedModel || 'Mercedes-AMG'}</span>.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="relative group">
                                        <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne/60 group-focus-within:text-champagne transition-colors" />
                                        <input 
                                            type="text" 
                                            placeholder="Full Name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            required
                                            className="w-full bg-obsidian/40 border border-champagne/20 rounded-xl py-3.5 pl-12 pr-4 font-sans text-sm text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-champagne/60 transition-all"
                                        />
                                    </div>

                                    <div className="relative group">
                                        <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne/60 group-focus-within:text-champagne transition-colors" />
                                        <input 
                                            type="email" 
                                            placeholder="Email Address"
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            required
                                            className="w-full bg-obsidian/40 border border-champagne/20 rounded-xl py-3.5 pl-12 pr-4 font-sans text-sm text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-champagne/60 transition-all"
                                        />
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <div className="flex-1 relative group">
                                            <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne/60 group-focus-within:text-champagne transition-colors" />
                                            <input 
                                                type="tel" 
                                                placeholder="Phone"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                                required
                                                className="w-full bg-obsidian/40 border border-champagne/20 rounded-xl py-3.5 pl-12 pr-4 font-sans text-sm text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-champagne/60 transition-all"
                                            />
                                        </div>
                                        <div className="flex-1 relative group text-ivory">
                                            <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne/60 group-focus-within:text-champagne transition-colors" />
                                            <input 
                                                type="date" 
                                                value={formData.date}
                                                onChange={(e) => setFormData({...formData, date: e.target.value})}
                                                required
                                                className="w-full bg-obsidian/40 border border-champagne/20 rounded-xl py-3.5 pl-12 pr-4 font-sans text-sm text-ivory [color-scheme:dark] focus:outline-none focus:border-champagne/60 transition-all"
                                            />
                                        </div>
                                    </div>

                                    <button 
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-champagne text-obsidian py-4 rounded-xl font-sans font-bold text-sm tracking-widest uppercase mt-6 hover:bg-ivory hover:scale-[1.02] transition-all transform duration-300 disabled:opacity-50 flex items-center justify-center gap-3 group"
                                    >
                                        <span>{isSubmitting ? 'Processing Request...' : 'Confirm Test Drive'}</span>
                                        {!isSubmitting && <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                                    </button>
                                </form>

                                <p className="mt-6 font-mono text-[9px] text-ivory/20 text-center leading-relaxed">
                                    By booking, you agree to our performance protocol and dealership terms.
                                </p>
                            </>
                        ) : (
                            <div className="flex flex-col items-center text-center animate-[fadeIn_0.5s_ease-out]">
                                <div className="w-20 h-20 rounded-full bg-champagne/20 flex items-center justify-center mb-8 border border-champagne/40">
                                    <CheckCircle2 size={40} className="text-champagne" />
                                </div>
                                <h3 className="font-sans font-bold text-4xl text-ivory mb-2 tracking-tight">Request Received.</h3>
                                <p className="font-serif italic text-xl text-champagne mb-8">
                                    Our AMG specialist will contact you shortly to finalize your drive.
                                </p>
                                <button 
                                    onClick={handleClose}
                                    className="px-10 py-4 bg-transparent border border-champagne text-champagne rounded-xl font-sans font-bold text-xs uppercase tracking-widest hover:bg-champagne/10 transition-all"
                                >
                                    Dismiss
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingModal;
