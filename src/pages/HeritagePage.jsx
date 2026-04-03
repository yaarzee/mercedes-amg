import React, { useState, useLayoutEffect, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Hand, Flag, Target, Zap, Activity, Cpu, MapPin, Building, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useBooking } from '../context/BookingContext';
import { TIMELINE, MACHINES } from '../data/heritage';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const Chapters = ['THE ORIGIN', 'THE MACHINES', 'THE TRACK', 'THE PHILOSOPHY', 'THE FUTURE'];

const GALLERY_IMAGES = [
    'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1631248055158-edec7a3c072b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1617469767053-d3b65f11b6f0?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=1200&q=80',
];

const HeritagePage = () => {
    const containerRef = useRef(null);
    const timelineRef = useRef(null);
    const [activeChapter, setActiveChapter] = useState('THE ORIGIN');
    const { openBookingModal } = useBooking();

    const sectionRefs = {
        'THE ORIGIN': useRef(null),
        'THE MACHINES': useRef(null),
        'THE TRACK': useRef(null),
        'THE PHILOSOPHY': useRef(null),
        'THE FUTURE': useRef(null),
    };

    const scrollToSection = (chapter) => {
        setActiveChapter(chapter);
        gsap.to(window, {
            duration: 1,
            scrollTo: { y: sectionRefs[chapter].current, offsetY: 120 },
            ease: 'power3.inOut'
        });
    };

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {

            gsap.fromTo('.hero-text-el',
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
            );

            const timelineEl = timelineRef.current;
            const tWidth = timelineEl.scrollWidth - window.innerWidth;

            gsap.to(timelineEl, {
                x: () => -tWidth,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.timeline-container',
                    pin: true,
                    scrub: 1,
                    end: () => `+=${tWidth}`,
                    anticipatePin: 1
                }
            });

            gsap.utils.toArray('.timeline-dash').forEach((dash) => {
                gsap.fromTo(dash,
                    { scaleX: 0, transformOrigin: 'left center' },
                    {
                        scaleX: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: dash,
                            containerAnimation: gsap.getById("timeline-scroll"),
                            start: 'left center',
                            end: 'right center',
                            scrub: true
                        }
                    }
                );
            });

            gsap.utils.toArray('.machine-card').forEach((card) => {
                gsap.fromTo(card,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%' } }
                );
            });

            gsap.fromTo('.philosophy-word',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.philosophy-container', start: 'top 75%' } }
            );

            gsap.fromTo('.masonry-img',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.masonry-grid', start: 'top 80%' } }
            );

            gsap.fromTo('.quote-word',
                { opacity: 0 },
                { opacity: 1, duration: 0.8, stagger: 0.05, ease: 'power2.out', scrollTrigger: { trigger: '.quote-container', start: 'top 75%' } }
            );

        }, containerRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + 200;
            Object.entries(sectionRefs).forEach(([key, ref]) => {
                if (ref.current && ref.current.offsetTop <= scrollPos) {
                    setActiveChapter(key);
                }
            });
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const philosophyQuoteTokens = "Without the 300 SEL 6.8 at Spa, Mercedes-AMG would never have become what it is today.".split(" ");

    return (
        <div className="bg-obsidian min-h-screen text-ivory font-sans" ref={containerRef}>
            <Navbar />

            {/* 1. PAGE HERO */}
            <header className="relative w-full h-[100dvh] flex flex-col justify-end items-start overflow-hidden bg-obsidian z-0">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=2670&q=80"
                        alt="Vintage Mercedes Heritage"
                        loading="eager"
                        className="w-full h-full object-cover grayscale opacity-80 filter-premium"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />

                    <svg className="absolute inset-0 w-full h-full opacity-[0.07] mix-blend-overlay pointer-events-none">
                        <filter id="noiseFilter">
                            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                        </filter>
                        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
                    </svg>
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-24 md:pb-32">
                    <span className="hero-text-el block font-mono text-[10px] sm:text-xs text-champagne tracking-[0.3em] uppercase mb-6">
            // HERITAGE ARCHIVE — EST. 1967
                    </span>
                    <h1 className="hero-text-el font-sans font-bold text-6xl md:text-[8rem] leading-[0.9] text-ivory tracking-tight mb-2">
                        Born in a Garage.
                    </h1>
                    <h2 className="hero-text-el font-serif italic text-5xl md:text-[6rem] text-champagne mb-8">
                        Built for the Track.
                    </h2>
                    <p className="hero-text-el font-mono text-xs md:text-sm text-ivory/60 max-w-xl leading-relaxed mt-4">
                        Two engineers. One obsession. A legacy that redefined performance forever.
                    </p>
                </div>
            </header>

            {/* 2. CHAPTER NAV (Sticky Pill) */}
            <div className="sticky top-[100px] z-50 w-full flex justify-center px-4 py-4 pointer-events-none">
                <div className="pointer-events-auto bg-obsidian/80 backdrop-blur-xl border border-champagne/40 rounded-[3rem] p-1.5 flex gap-1 overflow-x-auto max-w-full hide-scrollbar shadow-2xl">
                    {Chapters.map(chapter => (
                        <button
                            key={chapter}
                            onClick={() => scrollToSection(chapter)}
                            className={`font-mono text-[10px] sm:text-xs px-4 sm:px-6 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 transform
                ${activeChapter === chapter
                                    ? 'bg-champagne text-obsidian font-bold shadow-md'
                                    : 'bg-transparent text-ivory/40 hover:text-ivory/80 hover:bg-white/5'
                                }`}
                        >
                            {chapter}
                        </button>
                    ))}
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

            {/* 3. CHAPTER 01 — THE ORIGIN */}
            <section ref={sectionRefs['THE ORIGIN']} className="w-full max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-40 border-t border-champagne/10 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">

                    <div className="lg:col-span-7">
                        <span className="font-mono text-xs text-champagne tracking-widest block mb-6">// CHAPTER 01 — THE ORIGIN</span>
                        <h2 className="font-serif italic text-4xl md:text-6xl text-ivory leading-tight mb-12">
                            Two engineers. One garage. An obsession that changed everything.
                        </h2>
                        <div className="space-y-8 font-sans text-lg text-ivory/80 leading-relaxed font-light">
                            <p>In the mid-1960s, Hans Werner Aufrecht and Erhard Melcher were engineers at Daimler-Benz — working by day on the 300 SE racing engine, then returning at night to Aufrecht's house in Großaspach to keep pushing it further. When Daimler-Benz discontinued all motorsport activities, they refused to stop.</p>
                            <p>In 1967, in a converted mill in Burgstall, Germany, they founded what would become the most feared name in performance engineering. A stood for Aufrecht. M for Melcher. G for Großaspach — Aufrecht's birthplace. Three letters that would define automotive history.</p>
                            <p className="border-l-2 border-champagne pl-6 py-2 italic text-ivory font-serif">Today, every AMG engine is still hand-built by a single engineer — who then stamps it with their personal signature. One man. One engine. One standard.</p>
                        </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-center gap-4">
                        {[
                            { label: 'Year of founding', val: '1967' },
                            { label: 'Origin location', val: 'Burgstall, Germany' },
                            { label: 'The founding team', val: '2 Engineers' },
                            { label: 'First headquarters', val: '1 Mill' },
                            { label: 'Of performance mastery', val: '57+ Years' }
                        ].map((stat, i) => (
                            <div key={i} className="bg-obsidian border border-champagne/20 rounded-[1.5rem] p-6 flex flex-col md:flex-row justify-between items-start md:items-center">
                                <span className="font-sans font-bold text-xl text-ivory mb-1 md:mb-0">{stat.val}</span>
                                <span className="font-mono text-xs text-champagne">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3B. THE CHRONICLE TIMELINE */}
            <section className="timeline-container w-full h-screen overflow-hidden bg-obsidian flex items-center relative z-10 border-y border-champagne/10">
                <div className="absolute top-12 left-12 md:left-24 z-20 mix-blend-difference">
                    <span className="font-mono text-xs text-champagne tracking-widest block mb-2">// THE CHRONICLE</span>
                    <h2 className="font-sans font-bold text-3xl text-ivory">57 Years of Dominance.</h2>
                </div>

                <div className="flex pl-[10vw] pr-[50vw] items-center h-full w-max" ref={timelineRef} id="timeline-scroll">
                    {TIMELINE.map((node, i) => (
                        <div key={i} className="relative flex flex-col justify-center w-[300px] md:w-[450px] shrink-0 h-full group">
                            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-champagne/20 -translate-y-1/2" />
                            {i > 0 && (
                                <div className="timeline-dash absolute top-1/2 left-0 w-full h-[2px] bg-champagne -translate-y-1/2 origin-left z-0" />
                            )}
                            <div className="relative z-10 flex flex-col pl-8 -translate-y-24">
                                <div className="absolute left-0 top-3 w-4 h-4 rounded-full border-2 border-champagne bg-obsidian group-hover:bg-champagne transition-colors z-20" />
                                <span className="font-mono text-6xl font-bold text-champagne mb-4 opacity-70 group-hover:opacity-100 transition-opacity drop-shadow-lg">{node.year}</span>
                                <div className="inline-flex w-max items-center font-mono text-[10px] text-ivory border border-champagne/40 px-3 py-1 rounded-full bg-obsidian/80 mb-4">
                                    {node.era}
                                </div>
                                <h3 className="font-sans font-bold text-2xl text-ivory mb-2">{node.event}</h3>
                                <p className="font-sans text-sm text-ivory/60 max-w-[280px] leading-relaxed">{node.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. CHAPTER 02 — THE MACHINES */}
            <section ref={sectionRefs['THE MACHINES']} className="w-full max-w-7xl mx-auto px-6 md:px-12 py-32 z-10 relative">
                <div className="mb-20">
                    <span className="font-mono text-xs text-champagne tracking-widest block mb-6">// CHAPTER 02 — THE MACHINES</span>
                    <h2 className="font-serif italic text-5xl md:text-[6rem] text-ivory leading-none mb-6">The Icons.</h2>
                    <p className="font-sans text-xl text-ivory/60">Six machines that defined what performance means.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {MACHINES.map((machine, i) => (
                        <div key={i} className="machine-card group relative w-full h-[500px] rounded-[2rem] overflow-hidden bg-obsidian border border-champagne/20 hover:border-champagne/60 transition-all duration-500 hover:shadow-[0_10px_40px_rgba(201,168,76,0.1)] hover:scale-[1.02] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] cursor-pointer">
                            <div className="absolute inset-0">
                                <img src={machine.image} alt={machine.model} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[800ms] ease-out opacity-80" />
                                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
                            </div>
                            <div className="absolute top-6 inset-x-6 flex justify-between items-center z-10">
                                <span className="font-mono font-bold text-2xl text-champagne block">{machine.year}</span>
                                <span className="font-mono text-[10px] text-ivory border border-champagne/50 px-3 py-1 bg-obsidian/40 backdrop-blur-md rounded-full">{machine.eraBadge}</span>
                            </div>
                            <div className="absolute bottom-6 left-6 right-6 z-10 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:-translate-y-8">
                                <h3 className="font-sans font-bold text-3xl text-ivory mb-1">{machine.model}</h3>
                                <p className="font-serif italic text-xl text-champagne">{machine.nickname}</p>
                            </div>
                            <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-champagne via-obsidian/95 to-obsidian/90 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0 p-6 flex flex-col justify-end">
                                <p className="font-sans text-sm text-ivory/80 leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{machine.significance}</p>
                                <button className="w-full py-3 rounded-xl font-sans font-bold text-xs uppercase tracking-wider text-champagne border border-champagne hover:bg-champagne hover:text-obsidian transition-colors duration-300 opacity-0 group-hover:opacity-100 delay-200">
                                    Explore Heritage
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. CHAPTER 03 — THE TRACK */}
            <section ref={sectionRefs['THE TRACK']} className="relative w-full py-32 bg-obsidian border-t border-champagne/10 mt-20">
                <div className="absolute inset-0">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/16_Mercedes-AMG_S63_Coupe_Base.jpg/960px-16_Mercedes-AMG_S63_Coupe_Base.jpg" alt="Racing background" className="w-full h-full object-cover opacity-[0.15] filter-premium mix-blend-screen" />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/30" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
                    <div className="mb-20">
                        <span className="font-mono text-xs text-champagne tracking-widest block mb-6">// CHAPTER 03 — THE TRACK</span>
                        <h2 className="font-serif italic text-5xl md:text-[6rem] text-ivory leading-tight mb-8 drop-shadow-lg">The Track Built Us.</h2>

                        <div className="flex flex-wrap gap-8 md:gap-16">
                            {[
                                { stat: '8×', label: "F1 Constructors' Championships" },
                                { stat: '50', label: "DTM Race Victories (1988–1993)" },
                                { stat: '1971', label: "First World-Famous Race Win" },
                                { stat: '2.9s', label: "0–100 km/h, AMG ONE" }
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col">
                                    <span className="font-mono text-4xl font-bold text-champagne mb-2">{item.stat}</span>
                                    <span className="font-sans text-xs text-ivory/60 max-w-[120px] uppercase tracking-wider">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
                        <div className="bg-obsidian rounded-[2rem] border-l-[4px] border-l-champagne border-y border-y-champagne/10 border-r border-r-champagne/10 p-8 md:p-12 shadow-[0_5px_30px_rgba(201,168,76,0.05)] relative overflow-hidden group">
                            <span className="font-mono text-3xl text-champagne/20 absolute top-4 right-8 font-bold pointer-events-none">1971</span>
                            <h3 className="font-sans font-bold text-3xl text-ivory mb-2 z-10 relative">24 Hours of Spa-Francorchamps</h3>
                            <p className="font-serif italic text-xl text-champagne mb-6 z-10 relative">Class Victory. 2nd Overall.</p>
                            <p className="font-sans text-sm text-ivory/70 leading-relaxed max-w-xl z-10 relative">A 6.8-litre luxury saloon outrunning purpose-built race cars. No one believed it was possible. AMG made it inevitable.</p>
                        </div>
                        <div className="bg-obsidian rounded-[2rem] border-l-[4px] border-l-champagne border-y border-y-champagne/10 border-r border-r-champagne/10 p-8 md:p-12 shadow-[0_5px_30px_rgba(201,168,76,0.05)] relative overflow-hidden group">
                            <span className="font-mono text-3xl text-champagne/20 absolute top-4 right-8 font-bold pointer-events-none">1988–93</span>
                            <h3 className="font-sans font-bold text-3xl text-ivory mb-2 z-10 relative">Deutsche Tourenwagen Masters</h3>
                            <p className="font-serif italic text-xl text-champagne mb-6 z-10 relative">50 Race Victories</p>
                            <p className="font-sans text-sm text-ivory/70 leading-relaxed max-w-xl z-10 relative">Five seasons of absolute dominance. The 190 E 2.5-16 Evolution II became the definitive AMG weapon.</p>
                        </div>
                        <div className="bg-obsidian rounded-[2rem] border-l-[4px] border-l-champagne border-y border-y-champagne/10 border-r border-r-champagne/10 p-8 md:p-12 shadow-[0_5px_30px_rgba(201,168,76,0.05)] relative overflow-hidden group">
                            <span className="font-mono text-3xl text-champagne/20 absolute top-4 right-8 font-bold pointer-events-none">2014–21</span>
                            <h3 className="font-sans font-bold text-3xl text-ivory mb-2 z-10 relative">FIA Formula 1 World Championship</h3>
                            <p className="font-serif italic text-xl text-champagne mb-6 z-10 relative">8 Constructors' Championships</p>
                            <p className="font-sans text-sm text-ivory/70 leading-relaxed max-w-xl z-10 relative">The most dominant era in modern F1 history. Technology forged on the track, transferred directly to AMG road cars.</p>
                        </div>
                        <div className="bg-obsidian rounded-[2rem] border-l-[4px] border-l-champagne border-y border-y-champagne/10 border-r border-r-champagne/10 p-8 md:p-12 shadow-[0_5px_30px_rgba(201,168,76,0.05)] relative overflow-hidden group">
                            <span className="font-mono text-4xl text-champagne/10 absolute -bottom-4 right-8 font-bold pointer-events-none tracking-tighter mix-blend-screen scale-150 transform translate-x-[20%]">GT3</span>
                            <h3 className="font-sans font-bold text-3xl text-ivory mb-2 z-10 relative">Global Customer Motorsport</h3>
                            <p className="font-serif italic text-xl text-champagne mb-6 z-10 relative">Active in 50+ Championships Worldwide</p>
                            <p className="font-sans text-sm text-ivory/70 leading-relaxed max-w-xl z-10 relative">The AMG GT3 is the most successful customer racing car of its generation. The motorsport gene runs through every AMG machine.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. CHAPTER 04 — THE PHILOSOPHY */}
            <section ref={sectionRefs['THE PHILOSOPHY']} className="philosophy-container relative w-full py-32 bg-obsidian border-t border-champagne/10">
                <div className="absolute inset-0 z-0">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Mercedes-AMG_S63_Coupe_%28C217%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Mercedes-AMG_S63_Coupe_%28C217%29_Washington_DC_Metro_Area%2C_USA.jpg" alt="Carbon Fiber" className="w-full h-full object-cover opacity-[0.15] filter-premium mix-blend-screen" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 text-center mb-32">
                    <span className="font-mono text-xs text-champagne tracking-widest block mb-12">// CHAPTER 04 — THE PHILOSOPHY</span>
                    <h2 className="font-serif italic text-5xl md:text-[8rem] text-ivory leading-none mb-4">
                        {["One", "Man."].map((w, i) => <span key={i} className="philosophy-word inline-block mr-4 md:mr-8 drop-shadow-2xl">{w}</span>)}
                    </h2>
                    <h2 className="font-serif italic text-5xl md:text-[8rem] text-champagne leading-none mb-12">
                        {["One", "Engine."].map((w, i) => <span key={i} className="philosophy-word inline-block mr-4 md:mr-8 drop-shadow-lg">{w}</span>)}
                    </h2>
                    <p className="font-sans text-lg md:text-xl text-ivory/70 mx-auto max-w-3xl leading-relaxed">
                        Every AMG engine is assembled by a single engineer from start to finish — then signed with their personal plaque. There are fewer than 50 AMG engine builders in the world. Your engine was their masterwork.
                    </p>
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 flex flex-col justify-between hover:border-champagne/60 transition-colors cursor-pointer group">
                        <Hand size={32} className="text-champagne mb-8 transform group-hover:-translate-y-2 transition-transform" />
                        <h3 className="font-sans font-bold text-2xl text-ivory mb-4">Handcrafted. Always.</h3>
                        <p className="font-sans text-sm text-ivory/60 leading-relaxed mb-8">No robot assembles an AMG engine. Every component is placed, torqued, and verified by a single human hand.</p>
                        <span className="font-mono text-[10px] sm:text-xs text-champagne tracking-widest block mt-auto">&lt; 50 ENGINE BUILDERS WORLDWIDE</span>
                    </div>
                    <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 flex flex-col justify-between hover:border-champagne/60 transition-colors cursor-pointer group">
                        <Flag size={32} className="text-champagne mb-8 transform group-hover:-translate-y-2 transition-transform" />
                        <h3 className="font-sans font-bold text-2xl text-ivory mb-4">Track-Born. Road-Legal.</h3>
                        <p className="font-sans text-sm text-ivory/60 leading-relaxed mb-8">Every technology in your road car was first proven at Spa, the Nürburgring, or the Monaco Circuit. Performance is never theoretical.</p>
                        <span className="font-mono text-[10px] sm:text-xs text-champagne tracking-widest block mt-auto">900+ HRS NÜRBURGRING TESTING</span>
                    </div>
                    <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 flex flex-col justify-between hover:border-champagne/60 transition-colors cursor-pointer group">
                        <Target size={32} className="text-champagne mb-8 transform group-hover:-translate-y-2 transition-transform" />
                        <h3 className="font-sans font-bold text-2xl text-ivory mb-4">The Relentless Pursuit.</h3>
                        <p className="font-sans text-sm text-ivory/60 leading-relaxed mb-8">Aufrecht and Melcher worked nights and weekends in a garage because they couldn't stop. That obsession is engineered into every machine we build.</p>
                        <span className="font-mono text-[10px] sm:text-xs text-champagne tracking-widest block mt-auto">EST. 1967 — STILL OBSESSED</span>
                    </div>
                </div>
            </section>

            {/* 7. CHAPTER 05 — THE FUTURE */}
            <section ref={sectionRefs['THE FUTURE']} className="w-full py-32 bg-obsidian border-t border-champagne/10 relative overflow-hidden">
                <div className="w-full max-w-7xl mx-auto px-6 md:px-12 mb-20 text-center md:text-left flex flex-col md:flex-row items-end justify-between gap-12">
                    <div>
                        <span className="font-mono text-xs text-champagne tracking-widest block mb-6">// CHAPTER 05 — THE FUTURE</span>
                        <h2 className="font-sans font-bold text-5xl md:text-[5rem] text-ivory leading-none tracking-tight mb-4">The Next Chapter.</h2>
                        <h3 className="font-serif italic text-4xl text-champagne">Performance. Electrified.</h3>
                    </div>
                    <p className="font-sans text-sm md:text-base text-ivory/70 max-w-md leading-relaxed">
                        The AMG ONE proved F1 hybrid technology belongs on road cars. The next era of AMG machines will be faster, cleaner, and more connected than anything that came before — without sacrificing a single heartbeat of performance.
                    </p>
                </div>

                <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-obsidian border border-champagne/30 rounded-[2rem] p-8 relative overflow-hidden group">
                        <div className="absolute -right-20 -top-20 w-64 h-64 bg-champagne/10 blur-[50px] rounded-full group-hover:bg-champagne/20 transition-colors" />
                        <Zap size={32} className="text-champagne mb-6 relative z-10" />
                        <h4 className="font-sans font-bold text-2xl text-ivory mb-4 relative z-10">Electric Performance</h4>
                        <p className="font-sans text-sm text-ivory/70 leading-relaxed relative z-10">AMG's next generation of performance hybrids draws directly from Formula 1 ERS technology. Instant torque. Zero compromise.</p>
                    </div>
                    <div className="bg-obsidian border border-champagne/30 rounded-[2rem] p-8 relative group">
                        <Activity size={32} className="text-champagne mb-6 relative z-10" />
                        <h4 className="font-sans font-bold text-2xl text-ivory mb-4 relative z-10">AMG Track Pace App</h4>
                        <p className="font-sans text-sm text-ivory/70 leading-relaxed mb-6 relative z-10">Real-time telemetry data from your vehicle, displayed in the cockpit or on your phone. Your personal race engineer, always on board.</p>
                        <div className="font-mono text-[10px] text-green-500 bg-obsidian/80 p-3 rounded-lg border border-green-500/20 w-full overflow-hidden">
                            <span className="w-max inline-block pr-[200px] animate-[marquee_4s_steps(40)_infinite] whitespace-nowrap">Telemetry active... Lap time: 7:49.3 NRB...</span>
                        </div>
                    </div>
                    <div className="bg-obsidian border border-champagne/30 rounded-[2rem] p-8 relative group">
                        <Cpu size={32} className="text-champagne mb-6 relative z-10" />
                        <h4 className="font-sans font-bold text-2xl text-ivory mb-4 relative z-10">F1 DNA. Road Legal.</h4>
                        <p className="font-sans text-sm text-ivory/70 leading-relaxed relative z-10 mb-8">The 1.6L turbocharged F1 engine architecture of the AMG ONE informs every performance decision we make for road vehicles from this point forward.</p>
                        <span className="font-mono text-xs font-bold text-champagne pt-4 border-t border-champagne/20 block">1,063 HP — 2.9s 0–100</span>
                    </div>
                </div>
            </section>

            {/* 8. BRAND WORLD GALLERY */}
            <section className="masonry-grid w-full py-24 px-6 md:px-12 bg-obsidian border-t border-champagne/10">
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 max-w-[1600px] mx-auto w-full">
                    {GALLERY_IMAGES.map((url, i) => (
                        <div key={i} className="masonry-img break-inside-avoid relative rounded-[1.5rem] overflow-hidden group border border-transparent hover:border-champagne/40 transition-colors duration-500 cursor-zoom-in">
                            <img src={url} alt={`Gallery ${i}`} loading="lazy" className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" />
                            <div className="absolute inset-0 bg-obsidian/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    ))}
                </div>
            </section>

            {/* 9. QUOTE BREAK */}
            <section className="quote-container relative w-full py-40 flex items-center justify-center text-center px-6 bg-obsidian border-t border-champagne/10">
                <div className="absolute z-0 font-serif italic text-[30rem] leading-none text-champagne opacity-[0.03] select-none -translate-y-20">"</div>
                <div className="relative z-10 max-w-4xl">
                    <h2 className="font-serif italic text-3xl md:text-5xl lg:text-5xl text-ivory leading-relaxed mb-12">
                        {philosophyQuoteTokens.map((w, i) => <span key={i} className="quote-word inline-block mr-3 md:mr-4">{" " + w}</span>)}
                    </h2>
                    <span className="font-mono text-xs text-champagne tracking-[0.2em] font-bold">— HANS WERNER AUFRECHT, CO-FOUNDER</span>
                </div>
            </section>

            {/* 10. MUSEUM CTA STRIP */}
            <section className="w-full max-w-[1400px] mx-auto px-6 md:px-16 py-16 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 flex flex-col justify-between items-start h-[300px] hover:border-champagne/60 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-champagne/10 flex items-center justify-center text-champagne mb-6">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h3 className="font-sans font-bold text-xl text-ivory mb-2">AMG Plant Tour — Affalterbach</h3>
                            <p className="font-mono text-xs text-ivory/60 mb-8 leading-relaxed">Visit the birthplace of every AMG engine. Watch engine builders at work. See the entire AMG heritage collection.</p>
                        </div>
                        <button className="w-full py-3 rounded-xl font-sans font-bold text-xs uppercase text-champagne border border-champagne hover:bg-champagne hover:text-obsidian transition-colors">
                            Plan Your Visit
                        </button>
                    </div>
                    <div className="bg-champagne border border-champagne rounded-[2rem] p-8 flex flex-col justify-between items-start h-[300px] transform scale-100 lg:scale-105 shadow-[0_0_40px_rgba(201,168,76,0.15)] z-10">
                        <div className="w-12 h-12 rounded-full bg-obsidian/10 flex items-center justify-center text-obsidian mb-6">
                            <Building size={24} />
                        </div>
                        <div>
                            <h3 className="font-sans font-bold text-xl text-obsidian mb-2">Mercedes-Benz Museum</h3>
                            <p className="font-mono text-xs text-obsidian/70 mb-8 leading-relaxed">9 floors. 160 vehicles. 135 years of history. The only museum in the world with an unbroken timeline from 1886.</p>
                        </div>
                        <button className="w-full py-3 rounded-xl font-sans font-bold text-xs uppercase text-ivory bg-obsidian hover:scale-[1.02] transition-transform">
                            Book Tickets
                        </button>
                    </div>
                    <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 flex flex-col justify-between items-start h-[300px] hover:border-champagne/60 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-champagne/10 flex items-center justify-center text-champagne mb-6">
                            <Star size={24} />
                        </div>
                        <div>
                            <h3 className="font-sans font-bold text-xl text-ivory mb-2">The AMG Private Lounge</h3>
                            <p className="font-mono text-xs text-ivory/60 mb-8 leading-relaxed">By invitation only. Exclusive events, driving experiences, and factory access reserved for AMG owners.</p>
                        </div>
                        <button className="w-full py-3 rounded-xl font-sans font-bold text-xs uppercase text-champagne border border-champagne hover:bg-champagne hover:text-obsidian transition-colors">
                            Apply for Access
                        </button>
                    </div>
                </div>
            </section>

            {/* 11. BOTTOM CTA */}
            <section className="w-full bg-obsidian py-32 flex flex-col items-center justify-center text-center px-6 z-10 relative">
                <h2 className="font-sans font-bold text-5xl md:text-6xl text-ivory mb-4">The legacy doesn't end here.</h2>
                <p className="font-serif italic text-2xl md:text-3xl text-champagne mb-12">Get behind the wheel of the next chapter.</p>
                <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                    <button 
                        onClick={() => openBookingModal()}
                        className="flex-1 bg-champagne text-obsidian py-4 rounded-[2rem] font-sans font-bold text-sm hover:scale-[1.03] transition-transform duration-300"
                    >
                        Book a Test Drive
                    </button>
                    <button className="flex-1 bg-transparent border border-champagne text-champagne py-4 rounded-[2rem] font-sans font-bold text-sm hover:bg-champagne/10 transition-colors duration-300">
                        Explore All Models
                    </button>
                </div>
            </section>

            {/* 12. LIVE STATUS STRIP */}
            <div className="w-full bg-obsidian border-t border-champagne/30 py-4 overflow-hidden relative z-10 shadow-[0_-5px_20px_rgba(201,168,76,0.05)] flex items-center">
                <div className="flex w-[200%] animate-[marquee_40s_linear_infinite] whitespace-nowrap will-change-transform">
                    {["HERITAGE ARCHIVE — LIVE", "AMG AFFALTERBACH — OPERATIONAL", "MUSEUM — OPEN TUES–SUN", "TEST DRIVES — AVAILABLE NOW", "AMG PRIVATE LOUNGE — BY INVITATION", "HERITAGE ARCHIVE — LIVE", "AMG AFFALTERBACH — OPERATIONAL", "MUSEUM — OPEN TUES–SUN"].map((status, i) => (
                        <div key={i} className="flex items-center mx-6">
                            <div className="w-2 h-2 rounded-full bg-green-500 mr-3 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                            <span className="font-mono text-xs tracking-widest text-champagne uppercase">{status}</span>
                            <span className="font-mono text-xs text-ivory/20 mx-6">//</span>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default HeritagePage;
