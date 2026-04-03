import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { MousePointer2 } from 'lucide-react';

const DiagnosticShuffler = () => {
    const [activeIdx, setActiveIdx] = useState(0);
    const data = [
        { value: '0-100', metric: 'in 3.4s' },
        { value: '630', metric: 'BHP AMG V8' },
        { value: 'Track', metric: 'Tuned Dynamics' },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIdx((prev) => (prev + 1) % data.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(201,168,76,0.05)] h-full flex flex-col relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-champagne/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <h3 className="font-sans font-bold text-2xl text-ivory mb-2">Raw Performance.</h3>
            <p className="font-mono text-xs text-ivory/60 mb-8">Numbers that silence the competition.</p>

            <div className="relative flex-1 mt-4">
                {data.map((item, i) => {
                    const isActive = i === activeIdx;
                    const isNext = i === (activeIdx + 1) % data.length;
                    const isPrev = i === (activeIdx - 1 + data.length) % data.length;

                    let y = '100%';
                    let scale = 0.8;
                    let opacity = 0;
                    let zIndex = 0;

                    if (isActive) { y = '0%'; scale = 1; opacity = 1; zIndex = 10; }
                    else if (isNext) { y = '15%'; scale = 0.9; opacity = 0.4; zIndex = 5; }
                    else if (isPrev) { y = '-15%'; scale = 0.9; opacity = 0; zIndex = 0; }

                    return (
                        <div
                            key={i}
                            className="absolute w-full bg-slate rounded-2xl p-6 border border-ivory/10 transition-all duration-1000 shadow-xl"
                            style={{
                                top: 0,
                                transform: `translateY(${y}) scale(${scale})`,
                                opacity,
                                zIndex,
                                transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                            }}
                        >
                            <div className="font-serif italic text-4xl text-champagne mb-1">{item.value}</div>
                            <div className="font-mono text-xs text-ivory/80 uppercase tracking-widest">{item.metric}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const TelemetryTypewriter = () => {
    const [text, setText] = useState('');
    const [msgIdx, setMsgIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);

    const messages = [
        'Nappa leather interior initialized...',
        'Burmester® 3D sound system calibrated...',
        'AMG Performance seats: active.',
        '64-colour ambient lighting: loaded.'
    ];

    useEffect(() => {
        if (charIdx < messages[msgIdx].length) {
            const timeout = setTimeout(() => {
                setText((prev) => prev + messages[msgIdx][charIdx]);
                setCharIdx((prev) => prev + 1);
            }, 50);
            return () => clearTimeout(timeout);
        } else {
            const timeout = setTimeout(() => {
                setText('');
                setCharIdx(0);
                setMsgIdx((prev) => (prev + 1) % messages.length);
            }, 2000);
            return () => clearTimeout(timeout);
        }
    }, [charIdx, msgIdx]);

    return (
        <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(201,168,76,0.05)] h-full flex flex-col relative overflow-hidden group">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
                <span className="font-mono text-[10px] text-champagne tracking-[0.2em] uppercase">AMG Telemetry</span>
            </div>
            <h3 className="font-sans font-bold text-2xl text-ivory mb-2">Obsessive Refinement.</h3>
            <p className="font-mono text-xs text-ivory/60 mb-8">Every surface. Every material. Intentional.</p>

            <div className="mt-auto bg-[#0a0a0f] rounded-xl p-4 border border-ivory/5 h-24 flex items-center">
                <p className="font-mono text-sm text-champagne">
                    {'>'} {text}<span className="inline-block w-2 bg-champagne animate-pulse ml-1">&nbsp;</span>
                </p>
            </div>
        </div>
    );
};

const CursorProtocol = () => {
    const cursorRef = useRef(null);
    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

            // Initial pos
            tl.set(cursorRef.current, { x: 150, y: 150, opacity: 0 });

            // Enter
            tl.to(cursorRef.current, { opacity: 1, duration: 0.3 })
                .to(cursorRef.current, { x: 40, y: 30, duration: 1, ease: 'power2.inOut' }) // move to Wednesday
                .to('.day-w', { backgroundColor: '#C9A84C', color: '#0D0D12', duration: 0.2 }) // click day
                .to(cursorRef.current, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 }) // click animation
                .to(cursorRef.current, { x: 100, y: 120, duration: 1, ease: 'power2.inOut' }) // move to button
                .to('.confirm-btn', { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 }) // click button
                .to('.confirm-btn', { backgroundColor: '#C9A84C', color: '#0D0D12', duration: 0.3 }, "<")
                .to(cursorRef.current, { opacity: 0, duration: 0.3, delay: 0.5 })
                .set('.day-w', { backgroundColor: 'transparent', color: '#FAF8F5' })
                .set('.confirm-btn', { backgroundColor: 'transparent', color: '#C9A84C' });
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="bg-obsidian border border-champagne/20 rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(201,168,76,0.05)] h-full flex flex-col relative overflow-hidden group">
            <h3 className="font-sans font-bold text-2xl text-ivory mb-2">Book. Drive. Dominate.</h3>
            <p className="font-mono text-xs text-ivory/60 mb-8">Reserve your Mercedes-AMG test drive in seconds.</p>

            <div className="relative mt-auto border border-ivory/10 rounded-xl p-6 bg-[#0a0a0f]">
                <div className="grid grid-cols-7 gap-2 mb-6 text-center font-mono text-xs text-ivory relative z-10">
                    {days.map((d, i) => (
                        <div key={i} className={`py-1 rounded-md transition-colors ${i === 3 ? 'day-w' : ''}`}>
                            {d}
                        </div>
                    ))}
                </div>
                <button className="confirm-btn w-full border border-champagne text-champagne py-2 rounded-lg font-mono text-xs transition-colors relative z-10">
                    CONFIRM DRIVE
                </button>

                <div ref={cursorRef} className="absolute top-0 left-0 z-20 pointer-events-none drop-shadow-xl">
                    <MousePointer2 className="w-6 h-6 text-ivory fill-ivory stroke-obsidian stroke-[1.5]" />
                </div>
            </div>
        </div>
    );
};

const Features = () => {
    return (
        <section id="features" className="py-32 px-6 md:px-16 max-w-[1400px] mx-auto min-h-screen flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
                <DiagnosticShuffler />
                <TelemetryTypewriter />
                <CursorProtocol />
            </div>
        </section>
    );
};

export default Features;
