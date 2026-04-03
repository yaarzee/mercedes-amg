import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ModelCard from '../components/ModelCard';
import { useBooking } from '../context/BookingContext';
import { MODELS } from '../data/models';

gsap.registerPlugin(ScrollTrigger);

const FiltersList = ['ALL', 'SEDANS', 'SUVs', 'COUPES & CABRIOLETS', 'AMG PERFORMANCE', 'ELECTRIC (EQ)'];

const ModelsPage = () => {
    const [activeFilter, setActiveFilter] = useState('ALL');
    const filteredModels = MODELS.filter((m) => activeFilter === 'ALL' || m.category === activeFilter);
    const containerRef = useRef(null);
    const gridRef = useRef(null);
    const { openBookingModal } = useBooking();

    // Filter Logic & GSAP Out/In Animation
    useEffect(() => {
        let ctx = gsap.context(() => {
            // Animate out existing cards
            gsap.to('.model-card-wrapper', {
                opacity: 0,
                y: 20,
                duration: 0.3,
                stagger: 0.05,
                ease: 'power2.in',
                onComplete: () => {
                    // Update State
                    if (activeFilter === 'ALL') {
                        setFilteredModels(MODELS);
                    } else {
                        setFilteredModels(MODELS.filter((m) => m.category === activeFilter));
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
                '.model-card-wrapper',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' }
            );
        }, gridRef);
        return () => ctx.revert();
    }, [filteredModels]);

    // Header & Parallax Effects
    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Header Text Stagger
            gsap.fromTo(
                '.header-el',
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1.2, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
            );

            // Spotlight Parallax
            gsap.to('.spotlight-bg', {
                yPercent: 20,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.spotlight-section',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });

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

    // Compute where to inject the Spotlight (after 6 cards, or at the end if fewer)
    const renderGrid = () => {
        const cards = filteredModels.map((item, i) => (
            <div key={`${item.model}-${i}`} className="model-card-wrapper">
                <ModelCard {...item} />
            </div>
        ));

        const insertIndex = 6;

        // Spotlight Component
        const Spotlight = (
            <div key="spotlight" className="col-span-1 md:col-span-2 lg:col-span-3 spotlight-section model-card-wrapper w-full h-[600px] rounded-[2rem] overflow-hidden relative group my-8">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1706283339048-b2c694289a82?auto=format&fit=crop&w=2670&q=80"
                        alt="AMG GT 63"
                        className="spotlight-bg w-full h-[120%] object-cover block filter-premium mix-blend-screen"
                        style={{ top: '-10%', position: 'relative' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent" />
                </div>

                <div className="absolute inset-y-0 left-0 w-full md:w-2/3 p-8 md:p-16 flex flex-col justify-center z-10">
                    <span className="font-mono text-sm tracking-[0.2em] text-champagne mb-4 shrink-0">
            // FEATURED — LIMITED EDITION
                    </span>
                    <h2 className="font-sans font-bold text-4xl md:text-6xl text-ivory leading-tight mb-4">
                        AMG GT 63 APXGP Edition
                    </h2>
                    <p className="font-serif italic text-3xl md:text-4xl text-champagne mb-8">
                        Born for the F1 Era.
                    </p>
                    <div className="font-mono text-sm text-ivory/80 flex items-center gap-4 mb-10">
                        <span>630 BHP</span> <span className="text-champagne">•</span>
                        <span>0–100 in 3.2s</span> <span className="text-champagne">•</span>
                        <span>F1-Inspired Aero</span>
                    </div>
                    <button 
                        onClick={() => openBookingModal('AMG GT 63 APXGP Edition')}
                        className="w-max bg-champagne text-obsidian px-8 py-4 rounded-[2rem] font-sans font-bold tracking-wide transition-all duration-500 hover:scale-[1.03] hover:bg-ivory ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                    >
                        Reserve Yours
                    </button>
                </div>
            </div>
        );

        if (cards.length > insertIndex) {
            cards.splice(insertIndex, 0, Spotlight);
        } else {
            cards.push(Spotlight);
        }

        return cards;
    };

    return (
        <div className="bg-obsidian min-h-screen text-ivory font-sans pt-0" ref={containerRef}>
            <Navbar />

            {/* 1. PAGE HERO */}
            <header className="relative w-full h-[50dvh] flex flex-col items-center justify-center overflow-hidden">
                {/* Animated Radial Drift Background */}
                <div className="absolute inset-0 opacity-50">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-[radial-gradient(circle,rgba(201,168,76,0.1)_0%,transparent_70%)] animate-[spin_30s_linear_infinite]" />
                </div>

                <div className="relative z-10 text-center flex flex-col items-center max-w-4xl px-6 mt-16">
                    <span className="header-el font-mono text-[10px] sm:text-xs text-champagne tracking-[0.3em] uppercase mb-6">
            // MODEL OVERVIEW — 2025
                    </span>
                    <h1 className="header-el font-sans font-bold text-5xl md:text-8xl text-ivory mb-4 tracking-tight">
                        Every Machine.
                    </h1>
                    <h2 className="header-el font-serif italic text-4xl md:text-7xl text-champagne drop-shadow-xl">
                        One Standard.
                    </h2>
                </div>
            </header>

            {/* 2. CATEGORY FILTER BAR */}
            <div className="sticky top-[100px] z-40 w-full flex justify-center px-4 py-4 pointer-events-none">
                <div className="pointer-events-auto bg-obsidian/80 backdrop-blur-xl border border-champagne/40 rounded-full p-1.5 flex gap-1 overflow-x-auto max-w-full hide-scrollbar shadow-2xl">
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
      `}} />

            {/* 3. MODEL GRID */}
            <main className="w-full max-w-[1600px] mx-auto px-6 md:px-12 py-16" ref={gridRef}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {renderGrid()}
                </div>
            </main>

            {/* 6. COMPARE CTA STRIP */}
            <div className="w-full bg-champagne text-obsidian relative overflow-hidden py-10 px-6 sm:px-16 flex flex-col md:flex-row items-center justify-between gap-8 z-10">
                <div className="absolute inset-0 bg-[radial-gradient(#FAF8F5_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.15] animate-[scan_5s_linear_infinite]" />

                <div className="flex flex-col md:flex-row items-center gap-4 relative z-10 text-center md:text-left">
                    <span className="font-sans font-bold text-3xl md:text-4xl">Can't decide?</span>
                    <span className="font-serif italic text-2xl md:text-3xl opacity-80 mt-1 md:mt-1">Compare any two models side by side.</span>
                </div>

                <button className="relative z-10 bg-obsidian text-ivory px-8 py-4 rounded-xl font-sans font-bold text-sm hover:scale-105 transition-transform duration-300 whitespace-nowrap shadow-xl">
                    Compare Models →
                </button>
            </div>

            {/* 7. BOTTOM CTA */}
            <section className="bottom-cta-container w-full bg-obsidian py-32 flex flex-col items-center justify-center text-center px-6 z-10 relative">
                <h2 className="bottom-cta-el font-sans font-bold text-5xl md:text-6xl text-ivory mb-4">Find your machine.</h2>
                <p className="bottom-cta-el font-serif italic text-2xl md:text-3xl text-champagne mb-12">Book a test drive for any model, today.</p>

                <div className="bottom-cta-el flex flex-col sm:flex-row gap-4 w-full max-w-md">
                    <button 
                        onClick={() => openBookingModal()}
                        className="flex-1 bg-champagne text-obsidian py-4 rounded-[2rem] font-sans font-bold text-sm hover:scale-[1.03] transition-transform duration-300"
                    >
                        Book a Test Drive
                    </button>
                    <button className="flex-1 bg-transparent border border-champagne text-champagne py-4 rounded-[2rem] font-sans font-bold text-sm hover:bg-champagne/10 transition-colors duration-300">
                        Speak to a Specialist
                    </button>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ModelsPage;
