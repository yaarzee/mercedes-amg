import React, { useState, useLayoutEffect, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Calendar, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import { useBooking } from '../context/BookingContext';
import { SERVICES } from '../data/services';

gsap.registerPlugin(ScrollTrigger);

const FiltersList = ['ALL', 'CONNECTED', 'FINANCIAL', 'MAINTENANCE', 'WARRANTY', 'ROADSIDE', 'PRE-OWNED'];

const ServicesPage = () => {
    const [activeFilter, setActiveFilter] = useState('ALL');
    const [filteredServices, setFilteredServices] = useState(SERVICES);
    const containerRef = useRef(null);
    const gridRef = useRef(null);
    const { openBookingModal } = useBooking();

    // Filter Logic & GSAP Out/In Animation
    useEffect(() => {
        let ctx = gsap.context(() => {
            // Animate out
            gsap.to('.service-card-wrapper', {
                opacity: 0,
                y: 20,
                duration: 0.3,
                stagger: 0.05,
                ease: 'power2.in',
                onComplete: () => {
                    if (activeFilter === 'ALL') {
                        setFilteredServices(SERVICES);
                    } else {
                        setFilteredServices(SERVICES.filter((m) => m.category === activeFilter));
                    }
                },
            });
        }, gridRef);
        return () => ctx.revert();
    }, [activeFilter]);

    // Animate newly mounted cards in
    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo(
                '.service-card-wrapper',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' }
            );
        }, gridRef);
        return () => ctx.revert();
    }, [filteredServices]);

    // Parallax and Reveal Effects
    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Header Text Stagger
            gsap.fromTo(
                '.hero-el',
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
            );

            // Featured Banner Parallax
            gsap.to('.featured-parallax', {
                yPercent: 15,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.featured-container',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });

            // Philosophy Manifesto Reveal
            gsap.fromTo(
                '.reveal-word',
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.manifesto-container',
                        start: 'top 75%',
                    },
                }
            );

            // Bottom CTA fade
            gsap.fromTo('.bottom-cta-el',
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power3.out',
                    scrollTrigger: { trigger: '.bottom-cta-container', start: 'top 80%' }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const manifestoSmall = "Most brands stop caring after the sale.".split(" ");
    const manifestoLarge = "Antigravity begins caring after.*".split(" ");

    const systemTelemetryStatus = [
        "ROADSIDE ASSISTANCE — OPERATIONAL",
        "CONNECT APP — ONLINE",
        "SERVICE CENTRES — OPEN",
        "WARRANTY SYSTEMS — ACTIVE",
        "FINANCIAL PORTAL — LIVE",
        "OTA UPDATES — AVAILABLE"
    ];

    return (
        <div className="bg-obsidian min-h-screen text-ivory font-sans pt-0" ref={containerRef}>
            <Navbar />

            {/* 1. PAGE HERO */}
            <header className="relative w-full h-[50dvh] flex flex-col items-center justify-center overflow-hidden bg-obsidian">
                {/* Animated Radial Pulse Background */}
                <div className="absolute inset-0 opacity-40 mix-blend-screen">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] max-w-[1200px] max-h-[1200px] bg-[radial-gradient(circle,rgba(201,168,76,0.15)_0%,transparent_60%)] animate-[pulse_10s_ease-in-out_infinite]" />
                </div>

                <div className="relative z-10 text-center flex flex-col items-center max-w-4xl px-6 mt-16">
                    <span className="hero-el font-mono text-[10px] sm:text-xs text-champagne tracking-[0.3em] uppercase mb-6">
            // ANTIGRAVITY SERVICE ECOSYSTEM
                    </span>
                    <h1 className="hero-el font-sans font-bold text-5xl md:text-8xl text-ivory mb-4 tracking-tight">
                        Beyond the Drive.
                    </h1>
                    <h2 className="hero-el font-serif italic text-3xl md:text-5xl text-champagne mb-8">
                        Every service. Every mile. Every moment.
                    </h2>
                    <p className="hero-el font-mono text-xs text-ivory/60 max-w-xl leading-relaxed mt-4">
                        From the moment you own an Antigravity machine, we never stop working for you.
                    </p>
                </div>
            </header>

            {/* 2. CATEGORY FILTER BAR (Signal Tabs) */}
            <div className="sticky top-[100px] z-40 w-full flex justify-center px-4 py-4 pointer-events-none">
                <div className="pointer-events-auto bg-obsidian/80 backdrop-blur-xl border border-champagne/40 rounded-[3rem] p-1.5 flex gap-1 overflow-x-auto max-w-full hide-scrollbar shadow-2xl">
                    {FiltersList.map(item => (
                        <button
                            key={item}
                            onClick={() => setActiveFilter(item)}
                            className={`font-mono text-[10px] sm:text-xs px-4 sm:px-6 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 transform
                ${activeFilter === item
                                    ? 'bg-champagne text-obsidian font-bold shadow-md'
                                    : 'bg-transparent text-ivory/40 hover:text-ivory/80 hover:bg-white/5'
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      `}} />

            {/* 3. FEATURED SERVICE BANNER */}
            <section className="featured-container w-full max-w-[1600px] mx-auto px-6 md:px-12 py-12 relative z-10">
                <div className="w-full h-[600px] rounded-[2rem] overflow-hidden relative group shadow-2xl">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1563714571932-841f3e7ed2cc?auto=format&fit=crop&w=2670&q=80"
                            alt="Antigravity Connect Dark Interior Dashboard"
                            className="featured-parallax w-full h-[120%] object-cover block filter-premium"
                            style={{ top: '-10%', position: 'relative' }}
                        />
                        {/* Dark Champagne overlay L -> R */}
                        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-r from-champagne/10 to-transparent mix-blend-overlay" />
                    </div>

                    <div className="absolute inset-y-0 left-0 w-full md:w-2/3 p-8 md:p-16 flex flex-col justify-center z-10">
                        <span className="font-mono text-sm tracking-[0.2em] text-champagne mb-4 shrink-0">
              // FLAGSHIP SERVICE
                        </span>
                        <h2 className="font-sans font-bold text-4xl md:text-6xl text-ivory leading-tight mb-2">
                            Antigravity Connect
                        </h2>
                        <p className="font-serif italic text-2xl md:text-3xl text-champagne mb-6">
                            Your machine. In your hand. Always.
                        </p>
                        <p className="font-sans text-sm md:text-base text-ivory/70 max-w-xl leading-relaxed mb-8">
                            Remote start, lock/unlock, vehicle diagnostics, live telemetry, and emergency SOS — all from one app. Available on iOS and Android.
                        </p>

                        <div className="flex flex-wrap gap-3 mb-12">
                            {['Remote Start', 'Door Lock/Unlock', 'Live Diagnostics', '4G WiFi Hotspot', 'SOS Emergency', 'OTA Updates'].map((pill, i) => (
                                <span key={i} className="font-mono text-[10px] text-ivory border border-champagne/40 px-3 py-1.5 rounded-full bg-obsidian/40 backdrop-blur-sm">
                                    {pill}
                                </span>
                            ))}
                        </div>

                        <button className="w-max bg-champagne text-obsidian px-8 py-4 rounded-[2rem] font-sans font-bold tracking-wide transition-all duration-500 hover:scale-[1.03] hover:bg-ivory ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
                            Activate Now
                        </button>
                    </div>
                </div>
            </section>

            {/* 4. SERVICES GRID */}
            <main className="w-full max-w-[1600px] mx-auto px-6 md:px-12 pb-16 pt-4" ref={gridRef}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {filteredServices.map((item, i) => (
                        <div key={`${item.title}-${i}`} className="service-card-wrapper h-full">
                            <ServiceCard {...item} />
                        </div>
                    ))}
                </div>
            </main>

            {/* 6. LIVE STATUS STRIP */}
            <div className="w-full bg-obsidian border-t border-champagne/30 py-4 overflow-hidden relative z-10 shadow-[0_-5px_20px_rgba(201,168,76,0.05)] flex items-center">
                <div className="flex w-[200%] animate-[marquee_40s_linear_infinite] whitespace-nowrap will-change-transform">
                    {[...systemTelemetryStatus, ...systemTelemetryStatus, ...systemTelemetryStatus, ...systemTelemetryStatus].map((status, i) => (
                        <div key={i} className="flex items-center mx-6">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-3 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                            <span className="font-mono text-xs tracking-widest text-champagne uppercase">{status}</span>
                            <span className="font-mono text-xs text-ivory/20 mx-6">//</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* 7. PHILOSOPHY BREAK */}
            <section className="manifesto-container relative w-full min-h-[50vh] flex items-center justify-center overflow-hidden py-32 bg-obsidian">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1555519124-774f7be4a317?auto=format&fit=crop&w=2670&q=80"
                        alt="Carbon texture"
                        className="w-full h-full object-cover opacity-[0.2] mix-blend-screen filter-premium"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" />
                </div>

                <div className="relative z-10 max-w-5xl px-6 md:px-16 text-center">
                    <p className="font-sans font-medium text-lg md:text-xl text-ivory/60 mb-8 max-w-2xl mx-auto">
                        {manifestoSmall.map((word, i) => (
                            <span key={i} className="reveal-word inline-block mr-1.5 md:mr-2">{word}</span>
                        ))}
                    </p>
                    <h2 className="font-serif italic text-4xl md:text-7xl lg:text-7xl text-ivory leading-tight drop-shadow-2xl">
                        {manifestoLarge.map((word, i) => {
                            const isAfter = word.includes('after');
                            return (
                                <span key={i} className={`reveal-word inline-block mr-3 md:mr-5 ${isAfter ? 'text-champagne font-bold' : ''}`}>
                                    {word}
                                </span>
                            );
                        })}
                    </h2>
                </div>
            </section>

            {/* 8. CONTACT & SPECIALIST STRIP */}
            <section className="w-full max-w-[1400px] mx-auto px-6 md:px-16 py-16 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 flex flex-col justify-between items-start h-[300px] hover:border-champagne/60 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-champagne/10 flex items-center justify-center text-champagne mb-6">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h3 className="font-sans font-bold text-2xl text-ivory mb-2">Speak to a Specialist</h3>
                            <p className="font-mono text-xs text-ivory/60 mb-8 leading-relaxed">Our service team is available 24/7 for all ownership enquiries.</p>
                        </div>
                        <button className="w-full py-3 rounded-xl font-sans font-bold text-xs uppercase text-champagne border border-champagne hover:bg-champagne hover:text-obsidian transition-colors">
                            Call Now
                        </button>
                    </div>

                    <div className="bg-champagne border border-champagne rounded-[2rem] p-8 flex flex-col justify-between items-start h-[300px] transform scale-100 lg:scale-105 shadow-[0_0_40px_rgba(201,168,76,0.15)] z-10">
                        <div className="w-12 h-12 rounded-full bg-obsidian/10 flex items-center justify-center text-obsidian mb-6">
                            <Calendar size={24} />
                        </div>
                        <div>
                            <h3 className="font-sans font-bold text-2xl text-obsidian mb-2">Book a Service</h3>
                            <p className="font-mono text-xs text-obsidian/70 mb-8 leading-relaxed">Schedule your next service appointment online in under 60 seconds.</p>
                        </div>
                        <button 
                            onClick={() => openBookingModal('Service Appointment')}
                            className="w-full py-3 rounded-xl font-sans font-bold text-xs uppercase text-ivory bg-obsidian hover:scale-[1.02] transition-transform"
                        >
                            Book Now
                        </button>
                    </div>

                    <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 flex flex-col justify-between items-start h-[300px] hover:border-champagne/60 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-champagne/10 flex items-center justify-center text-champagne mb-6">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h3 className="font-sans font-bold text-2xl text-ivory mb-2">Find a Centre</h3>
                            <p className="font-mono text-xs text-ivory/60 mb-8 leading-relaxed">Locate your nearest authorised Antigravity service and sales centre.</p>
                        </div>
                        <button className="w-full py-3 rounded-xl font-sans font-bold text-xs uppercase text-champagne border border-champagne hover:bg-champagne hover:text-obsidian transition-colors">
                            Find Centre
                        </button>
                    </div>

                </div>
            </section>

            {/* 9. BOTTOM CTA */}
            <section className="bottom-cta-container w-full bg-obsidian py-32 flex flex-col items-center justify-center text-center px-6 z-10 relative">
                <h2 className="bottom-cta-el font-sans font-bold text-5xl md:text-6xl text-ivory mb-4">Every service. Covered.</h2>
                <p className="bottom-cta-el font-serif italic text-2xl md:text-3xl text-champagne mb-12">Ownership redefined — from the first mile to the last.</p>

                <div className="bottom-cta-el flex flex-col sm:flex-row gap-4 w-full max-w-md">
                    <button 
                        onClick={() => openBookingModal('Service Appointment')}
                        className="flex-1 bg-champagne text-obsidian py-4 rounded-[2rem] font-sans font-bold text-sm hover:scale-[1.03] transition-transform duration-300"
                    >
                        Book a Service
                    </button>
                    <button className="flex-1 bg-transparent border border-champagne text-champagne py-4 rounded-[2rem] font-sans font-bold text-sm hover:bg-champagne/10 transition-colors duration-300">
                        Browse All Models
                    </button>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ServicesPage;
