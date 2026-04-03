import React, { useLayoutEffect, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GeometricMotif = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationId;
        let rotation = 0;

        const draw = () => {
            ctx.clearRect(0, 0, 400, 400);
            ctx.save();
            ctx.translate(200, 200);

            ctx.rotate(rotation * Math.PI / 180);
            ctx.strokeStyle = '#C9A84C';
            ctx.lineWidth = 1;

            for (let i = 0; i < 36; i++) {
                ctx.beginPath();
                ctx.moveTo(150, 0);
                ctx.lineTo(160, 0);
                ctx.stroke();
                ctx.rotate(10 * Math.PI / 180);
            }

            ctx.restore();
            ctx.save();
            ctx.translate(200, 200);

            ctx.rotate(-rotation * 1.5 * Math.PI / 180);
            ctx.strokeStyle = '#FAF8F5';
            ctx.lineWidth = 1.5;

            for (let i = 0; i < 12; i++) {
                ctx.beginPath();
                ctx.moveTo(100, 0);
                ctx.lineTo(120, 0);
                ctx.stroke();
                ctx.rotate(30 * Math.PI / 180);
            }

            ctx.restore();

            rotation += 0.2;
            animationId = requestAnimationFrame(draw);
        };

        draw();

        return () => cancelAnimationFrame(animationId);
    }, []);

    return <canvas ref={canvasRef} width="400" height="400" className="opacity-60 scale-75 md:scale-100" />;
};

const LaserLine = () => {
    return (
        <div className="relative w-64 h-64 border border-champagne/20 rounded-full flex justify-center items-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#FAF8F5_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>
            <div className="absolute top-0 w-full h-[1px] bg-champagne shadow-[0_0_10px_2px_#C9A84C] animate-[scan_3s_linear_infinite]"></div>
            <style>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
        </div>
    );
};

const EkgWaveform = () => {
    return (
        <svg width="400" height="200" viewBox="0 0 400 200" className="opacity-80 scale-75 md:scale-100">
            <path
                d="M 0,100 L 120,100 L 140,40 L 160,160 L 180,80 L 190,100 L 400,100"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-[dash_2s_linear_infinite]"
                strokeDasharray="400"
                strokeDashoffset="400"
            />
            <style>{`
        @keyframes dash {
          0% { stroke-dashoffset: 400; }
          50% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -400; }
        }
      `}</style>
        </svg>
    );
};

const ProtocolContent = ({ step, title, desc, visual }) => (
    <div className="w-full h-[100dvh] flex flex-col md:flex-row items-center justify-between px-6 md:px-24">
        <div className="flex-1 flex justify-center items-center mb-12 md:mb-0">
            {visual}
        </div>
        <div className="flex-1 max-w-xl">
            <div className="font-mono text-xs text-champagne tracking-widest mb-4">Step: {step}</div>
            <h2 className="font-sans font-bold text-5xl md:text-7xl text-ivory mb-6 tracking-tight">{title}</h2>
            <p className="font-mono text-sm leading-relaxed text-ivory/60">{desc}</p>
        </div>
    </div>
);

const Protocol = () => {
    const containerRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.protocol-card');

            cards.forEach((card, i) => {
                if (i === cards.length - 1) return;

                ScrollTrigger.create({
                    trigger: card,
                    start: 'top top',
                    pin: true,
                    pinSpacing: false,
                });

                gsap.to(card, {
                    scale: 0.9,
                    filter: 'blur(20px)',
                    opacity: 0.5,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true,
                    }
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const protocols = [
        {
            step: '01',
            title: 'Engineer the Machine',
            desc: 'Every AMG engine hand-assembled by a single engineer. One signature. One standard.',
            visual: <GeometricMotif />,
            bg: 'bg-obsidian border-b border-ivory/5'
        },
        {
            step: '02',
            title: 'Tune the Beast',
            desc: '900+ hours of Nürburgring testing per model. Zero compromises. Zero exceptions.',
            visual: <LaserLine />,
            bg: 'bg-[#0a0a0f] border-b border-ivory/5'
        },
        {
            step: '03',
            title: 'Feel the Drive',
            desc: 'Slip into the AMG cockpit. Every instrument responds to you alone. This machine was made for this moment.',
            visual: <EkgWaveform />,
            bg: 'bg-slate/30'
        }
    ];

    return (
        <section ref={containerRef} className="relative w-full text-ivory">
            {protocols.map((p, i) => (
                <div key={i} className={`protocol-card w-full h-[100dvh] relative top-0 flex items-center justify-center ${p.bg}`}>
                    <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
                        <img src="https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=2670&q=80" className="w-full h-full object-cover filter-premium opacity-50 mix-blend-screen" alt="AMG Engine Craftsmanship" />
                    </div>
                    <ProtocolContent {...p} />
                </div>
            ))}
        </section>
    );
};

export default Protocol;
