import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';

const TierCard = ({ title, bg, text, glow, features, isFeatured, cta, onClick }) => (
    <div
        className={`relative flex flex-col p-8 rounded-[2rem] border transition-transform duration-500 hover:-translate-y-4
      ${bg} ${text} ${isFeatured ? 'scale-105 border-champagne z-10 shadow-[0_0_40px_rgba(201,168,76,0.15)]' : 'border-champagne/20'}`}
    >
        {glow && <div className="absolute inset-0 rounded-[2rem] shadow-[0_0_80px_rgba(201,168,76,0.1)] pointer-events-none" />}

        <div className="font-mono text-xs tracking-[0.2em] mb-4 uppercase">{title}</div>
        <div className="font-serif italic text-4xl mb-8 flex-1">
            {isFeatured ? 'Unleashed.' : 'Engineered.'}
        </div>

        <div className="space-y-4 mb-12">
            {features.map((f, i) => (
                <div key={i} className="flex items-start gap-4">
                    <div className={`mt-1.5 w-1 h-1 rounded-full ${isFeatured ? 'bg-obsidian' : 'bg-champagne'}`} />
                    <span className="font-mono text-xs leading-relaxed opacity-90">{f}</span>
                </div>
            ))}
        </div>

        <button
            onClick={onClick}
            className={`w-full py-4 rounded-xl font-sans font-bold text-sm transition-all duration-300 transform hover:scale-[1.02]
        ${isFeatured ? 'bg-obsidian text-champagne' : 'bg-champagne/10 text-champagne hover:bg-champagne hover:text-obsidian'}`}
        >
            {cta}
        </button>
    </div>
);

const ExperienceTiers = () => {
    const navigate = useNavigate();
    const { openBookingModal } = useBooking();
    const tiers = [
        {
            title: 'AMG Sport',
            bg: 'bg-obsidian',
            text: 'text-ivory',
            features: [
                'Entry into the AMG ecosystem',
                'Enhanced dynamics & styling',
                'Sport-tuned suspension'
            ],
            cta: 'Explore Models',
            onClick: () => navigate('/models')
        },
        {
            title: 'AMG Performance',
            bg: 'bg-champagne',
            text: 'text-obsidian',
            glow: true,
            isFeatured: true,
            features: [
                'One Man, One Engine philosophy',
                'Track-ready performance metrics',
                'Handcrafted luxury materials',
                'Exclusive owner events access'
            ],
            cta: 'Book a Test Drive',
            onClick: () => openBookingModal()
        },
        {
            title: 'AMG Bespoke',
            bg: 'bg-obsidian',
            text: 'text-ivory',
            features: [
                '1-of-1 allocation access',
                'Factory commissioning in Affalterbach',
                'Custom paint and interior selection'
            ],
            cta: 'Commission Yours',
            onClick: () => openBookingModal('AMG Bespoke Commissioning')
        }
    ];

    return (
        <section className="py-32 px-6 md:px-16 max-w-7xl mx-auto min-h-screen flex flex-col justify-center">
            <div className="text-center mb-24">
                <h2 className="font-sans font-bold text-4xl md:text-6xl text-ivory mb-6 tracking-tight">The AMG Lineage</h2>
                <p className="font-mono text-sm text-champagne">Select your echelon of performance.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                {tiers.map((t, i) => <TierCard key={i} {...t} />)}
            </div>
        </section>
    );
};

export default ExperienceTiers;
