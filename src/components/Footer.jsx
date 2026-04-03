import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Footer = () => {
    const { user } = useAuth();

    return (
        <footer className="w-full bg-obsidian pt-24 pb-8 rounded-t-[4rem] relative z-20 overflow-hidden">
            {/* Horizontal Rule */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-champagne/30 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                <div className="md:col-span-2">
                    <div className="flex items-center gap-3 mb-6">
                        <Star className="w-6 h-6 text-champagne fill-champagne" />
                        <span className="font-sans font-bold text-2xl tracking-widest text-ivory">
                            Mercedes-AMG
                        </span>
                    </div>
                    <p className="font-serif italic text-3xl text-ivory/60 mb-8">
                        Engineered to Dominate.
                    </p>
                    {/* Social Links */}
                    <div className="flex gap-4">
                        {['Instagram', 'YouTube', 'X', 'LinkedIn'].map(platform => (
                            <a key={platform} href="#" className="font-mono text-[10px] text-ivory/30 hover:text-champagne transition-colors uppercase tracking-wider border border-ivory/10 hover:border-champagne/40 px-3 py-1.5 rounded-full">
                                {platform}
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="font-mono text-xs text-champagne tracking-widest uppercase mb-6">Models</h4>
                    <ul className="space-y-4 font-sans text-sm tracking-wide text-ivory/60">
                        {['GT Coupé', 'SL Roadster', 'G 63', 'C 63 S E PERFORMANCE'].map(model => (
                            <li key={model}><a href="#" className="hover:text-champagne transition-colors">{model}</a></li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-mono text-xs text-champagne tracking-widest uppercase mb-6">Account</h4>
                    <ul className="space-y-4 font-sans text-sm tracking-wide text-ivory/60">
                        {user ? (
                            <>
                                <li><span className="text-champagne/80">{user.displayName || user.email}</span></li>
                                <li><Link to="/models" className="hover:text-champagne transition-colors">Browse Models</Link></li>
                                <li><Link to="/services" className="hover:text-champagne transition-colors">Services</Link></li>
                                <li><Link to="/heritage" className="hover:text-champagne transition-colors">Heritage</Link></li>
                            </>
                        ) : (
                            <>
                                <li><Link to="/auth" className="hover:text-champagne transition-colors">Sign In</Link></li>
                                <li><Link to="/auth" className="hover:text-champagne transition-colors">Create Account</Link></li>
                                <li><Link to="/models" className="hover:text-champagne transition-colors">Browse Models</Link></li>
                                <li><Link to="/heritage" className="hover:text-champagne transition-colors">Heritage</Link></li>
                            </>
                        )}
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_2px_rgba(34,197,94,0.4)]" />
                    <span className="font-mono text-xs text-ivory/40 tracking-[0.2em]">SYSTEM OPERATIONAL</span>
                </div>

                <div className="flex gap-6 font-mono text-xs text-ivory/40">
                    <a href="#" className="hover:text-ivory transition-colors">Legal</a>
                    <a href="#" className="hover:text-ivory transition-colors">Privacy</a>
                    <a href="#" className="hover:text-ivory transition-colors">Cookies</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
