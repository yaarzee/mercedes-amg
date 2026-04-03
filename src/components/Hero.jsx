import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { useBooking } from '../context/BookingContext';

const Hero = () => {
    const container = useRef(null);
    const { openBookingModal } = useBooking();

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // Text entrance animation
            gsap.fromTo(
                '.hero-el',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.15,
                    ease: 'power3.out',
                    delay: 0.2,
                }
            );

            // Infinite slow cinematic zoom
            gsap.to('.hero-bg', {
                scale: 1.15,
                duration: 25,
                ease: 'none',
                repeat: -1,
                yoyo: true
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={container}
            className="relative w-full h-[100dvh] flex items-end pb-24 px-6 md:px-16"
        >
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1629019878464-5a7ef877716f?auto=format&fit=crop&w=2670&q=80"
                    alt="Black Mercedes-Benz S-Class"
                    className="hero-bg w-full h-full object-cover filter-premium scale-100 origin-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />
            </div>

            <div className="relative z-10 max-w-4xl pt-safe-bottom">
                <h2 className="hero-el font-sans font-bold text-3xl md:text-5xl text-ivory mb-2 tracking-tight">
                    Dominance meets
                </h2>
                <h1 className="hero-el font-serif italic text-7xl md:text-[9rem] leading-none text-ivory mb-6 drop-shadow-2xl">
                    Precision.
                </h1>
                <p className="hero-el font-mono text-sm md:text-base text-champagne mb-10 max-w-xl leading-relaxed">
                    Mercedes-AMG — High-performance driving, engineered to dominate.
                </p>

                <button 
                    onClick={() => openBookingModal()}
                    className="hero-el relative overflow-hidden group bg-champagne text-obsidian px-8 py-4 rounded-[2rem] font-sans font-bold tracking-wide transition-all duration-500 hover:scale-[1.03] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                >
                    <span className="relative z-10 group-hover:text-ivory transition-colors duration-500">
                        Book a Test Drive
                    </span>
                    <div className="absolute inset-0 bg-slate translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0" />
                </button>
            </div>
        </section>
    );
};

export default Hero;
