import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
    const container = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.to('.parallax-bg', {
                yPercent: 30,
                ease: 'none',
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });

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
                        trigger: '.text-container',
                        start: 'top 70%',
                    },
                }
            );
        }, container);
        return () => ctx.revert();
    }, []);

    const contrastSmall = "Most performance brands focus on: raw speed alone.".split(" ");
    const contrastLarge = "Mercedes-AMG focuses on: the art of Control.*".split(" ");

    return (
        <section
            ref={container}
            className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden py-32 bg-obsidian"
        >
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=2670&q=80"
                    alt="Cinematic AMG Side Profile"
                    className="parallax-bg w-full h-[130%] object-cover opacity-[0.3] filter-premium mix-blend-screen"
                    style={{ top: '-15%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" />
            </div>

            <div className="text-container relative z-10 max-w-5xl px-6 md:px-16 text-center">
                <p className="font-sans font-medium text-lg md:text-xl text-ivory/60 mb-8 max-w-2xl mx-auto">
                    {contrastSmall.map((word, i) => (
                        <span key={i} className="reveal-word inline-block mr-1.5 md:mr-2">
                            {word}
                        </span>
                    ))}
                </p>
                <h2 className="font-serif italic text-4xl md:text-7xl lg:text-8xl text-ivory leading-tight drop-shadow-2xl">
                    {contrastLarge.map((word, i) => {
                        const isControl = word.includes('Control');
                        return (
                            <span
                                key={i}
                                className={`reveal-word inline-block mr-3 md:mr-5 ${isControl ? 'text-champagne font-bold' : ''}`}
                            >
                                {word}
                            </span>
                        );
                    })}
                </h2>
            </div>
        </section>
    );
};

export default Philosophy;
