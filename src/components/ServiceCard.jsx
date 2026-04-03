import React from 'react';
import * as Icons from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const ServiceCard = ({ category, icon, title, description, features, cta, highlight, primaryCta, liveIndicator }) => {
    const { openBookingModal } = useBooking();
    const IconComponent = Icons[icon] || Icons.Circle;

    return (
        <div className="group relative w-full h-[400px] rounded-[2rem] overflow-hidden bg-obsidian border border-champagne/20 hover:border-champagne/60 transition-all duration-500 will-change-transform cursor-pointer shadow-lg hover:shadow-[0_10px_40px_rgba(201,168,76,0.1)] hover:scale-[1.02] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] flex flex-col p-8">

            {/* Default Visible Top Section */}
            <div className="flex justify-between items-start mb-6 w-full relative z-10">
                <div className="w-12 h-12 rounded-full bg-champagne/10 flex items-center justify-center text-champagne">
                    <IconComponent size={24} strokeWidth={1.5} />
                </div>
                {liveIndicator && (
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_2px_rgba(34,197,94,0.4)]" />
                        <span className="font-mono text-[10px] text-green-500 tracking-widest uppercase">{liveIndicator}</span>
                    </div>
                )}
            </div>

            <div className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:-translate-y-8">
                <h3 className="font-sans font-bold text-2xl text-ivory mb-3">{title}</h3>
                <p className="font-serif italic text-sm text-ivory/60 leading-relaxed line-clamp-3 group-hover:line-clamp-none">
                    {description}
                </p>
            </div>

            {/* Hidden Content Revealed on Hover (The Curtain) */}
            <div className="absolute inset-x-0 bottom-0 top-1/3 bg-gradient-to-t from-champagne via-obsidian/95 to-obsidian/90 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0 p-8 flex flex-col justify-end">

                <ul className="mb-6 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                            <div className="mt-1.5 w-1 h-1 rounded-full bg-champagne shrink-0" />
                            <span className="font-mono text-xs text-ivory/80">{feature}</span>
                        </li>
                    ))}
                </ul>

                {highlight && (
                    <div className="font-mono text-sm tracking-widest text-champagne font-bold mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
                        {highlight}
                    </div>
                )}

                <button
                    onClick={() => openBookingModal(title)}
                    className={`w-full py-3 rounded-xl font-sans font-bold text-xs uppercase tracking-wider transition-colors duration-300 opacity-0 group-hover:opacity-100 delay-200
          ${primaryCta
                            ? 'bg-champagne text-obsidian hover:bg-ivory'
                            : 'bg-transparent border border-champagne text-champagne hover:bg-champagne hover:text-obsidian'}`}
                >
                    {cta}
                </button>

            </div>

        </div>
    );
};

export default ServiceCard;
