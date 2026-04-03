import React from 'react';
import { useBooking } from '../context/BookingContext';

const ModelCard = ({ category, model, tagline, price, image }) => {
    const { openBookingModal } = useBooking();
    return (
        <div className="group relative w-full h-[500px] rounded-[2rem] overflow-hidden bg-obsidian border border-slate hover:border-champagne/60 transition-colors duration-500 will-change-transform cursor-pointer shadow-lg hover:shadow-[0_10px_40px_rgba(201,168,76,0.1)]">

            {/* Background Image Container */}
            <div className="absolute inset-0 w-full h-full">
                <img
                    src={image}
                    alt={model}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-[600ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] filter-premium"
                />
                {/* Subtle base gradient for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-90" />

                {/* Sliding Glass Overlay (The Curtain) */}
                <div className="absolute inset-0 bg-obsidian/60 backdrop-blur-md border-t border-champagne/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0" />
            </div>

            {/* Top Left Badge */}
            <div className="absolute top-6 left-6 z-10">
                <span className="font-mono text-[10px] tracking-[0.2em] text-ivory bg-transparent backdrop-blur-xl px-4 py-1.5 rounded-full uppercase border border-champagne/40 shadow-[0_0_15px_rgba(201,168,76,0.2)]">
                    {category}
                </span>
            </div>

            {/* Bottom Content Area */}
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 z-10 flex flex-col justify-end h-full">
                {/* Default Visible Name & Price */}
                <div className="flex flex-col gap-1 transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:-translate-y-32">
                    <h3 className="font-sans font-bold text-2xl md:text-3xl text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                        {model}
                    </h3>
                    <p className="font-mono text-sm text-champagne">
                        {price}
                    </p>
                </div>

                {/* Hidden Content Revealed on Hover */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col gap-6 translate-y-[120%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
                    <p className="font-serif italic text-2xl text-ivory/90 leading-tight">
                        {tagline}
                    </p>

                    <div className="flex gap-3 mt-2">
                        <button className="flex-1 py-3 rounded-xl font-sans font-bold text-xs uppercase tracking-wider text-ivory border border-champagne bg-transparent hover:bg-champagne/10 transition-colors">
                            Configure
                        </button>
                        <button 
                            onClick={() => openBookingModal(model)}
                            className="flex-1 py-3 rounded-xl font-sans font-bold text-xs uppercase tracking-wider text-obsidian bg-champagne hover:bg-ivory transition-colors"
                        >
                            Test Drive
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ModelCard;
