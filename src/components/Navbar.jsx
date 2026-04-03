import React, { useEffect, useState, useRef } from 'react';
import { Star, LogOut, User, ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const handleLogout = async () => {
        setDropdownOpen(false);
        await logout();
        navigate('/');
    };

    const getInitial = () => {
        if (user?.displayName) return user.displayName[0].toUpperCase();
        if (user?.email) return user.email[0].toUpperCase();
        return 'D';
    };

    return (
        <nav
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 rounded-full px-6 py-3 flex items-center justify-between gap-8 ${scrolled
                ? 'bg-obsidian/60 backdrop-blur-xl border border-champagne/50 shadow-[0_0_20px_rgba(201,168,76,0.1)] w-[90%] md:w-[80%] max-w-5xl'
                : 'bg-transparent border border-transparent w-[95%] max-w-6xl'
                }`}
        >
            <Link to="/" className="flex items-center gap-3">
                <Star className="w-5 h-5 text-champagne fill-champagne" />
                <span className="font-sans font-bold text-lg tracking-widest text-ivory hidden sm:block">
                    Mercedes-AMG
                </span>
            </Link>

            <div className="hidden md:flex items-center gap-8 font-sans text-sm tracking-widest text-ivory/80 uppercase">
                <Link to="/models" className={`hover:text-champagne transition-all duration-300 transform ${location.pathname === '/models' ? 'text-champagne' : ''}`}>
                    Archive
                </Link>
                <Link to="/services" className={`hover:text-champagne transition-all duration-300 transform ${location.pathname === '/services' ? 'text-champagne' : ''}`}>
                    Services
                </Link>
                <Link to="/heritage" className={`hover:text-champagne transition-all duration-300 transform ${location.pathname === '/heritage' ? 'text-champagne' : ''}`}>
                    Heritage
                </Link>
                {location.pathname === '/' && (
                    <>
                        <a href="#performance" className="hover:text-champagne transition-colors">Performance</a>
                        <a href="#heritage" className="hover:text-champagne transition-colors">Heritage</a>
                    </>
                )}
            </div>

            {/* Auth Button / User Menu */}
            {user ? (
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="flex items-center gap-2 group"
                    >
                        {user.photoURL ? (
                            <img
                                src={user.photoURL}
                                alt="Avatar"
                                className="w-9 h-9 rounded-full border-2 border-champagne/50 object-cover group-hover:border-champagne transition-colors"
                            />
                        ) : (
                            <div className="w-9 h-9 rounded-full bg-champagne/20 border-2 border-champagne/50 flex items-center justify-center text-champagne font-sans font-bold text-sm group-hover:bg-champagne/30 group-hover:border-champagne transition-all">
                                {getInitial()}
                            </div>
                        )}
                        <ChevronDown size={14} className={`text-ivory/40 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown */}
                    {dropdownOpen && (
                        <div className="absolute right-0 top-14 w-64 bg-slate/95 backdrop-blur-xl border border-champagne/30 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden animate-[fadeIn_0.2s_ease-out]">
                            {/* User Info */}
                            <div className="px-5 py-4 border-b border-champagne/10">
                                <p className="font-sans font-bold text-sm text-ivory truncate">
                                    {user.displayName || 'AMG Driver'}
                                </p>
                                <p className="font-mono text-[10px] text-ivory/40 truncate mt-1">
                                    {user.email}
                                </p>
                            </div>

                            {/* Menu Items */}
                            <div className="py-2">
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-5 py-3 font-sans text-sm text-ivory/70 hover:text-champagne hover:bg-champagne/5 transition-colors"
                                >
                                    <LogOut size={16} />
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                <Link
                    to="/auth"
                    className="relative overflow-hidden group bg-transparent border border-champagne text-champagne px-4 sm:px-6 py-2 rounded-full font-sans text-xs sm:text-sm tracking-wide transition-all duration-500 hover:scale-105 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                >
                    <span className="relative z-10 group-hover:text-obsidian transition-colors duration-500">
                        Sign In
                    </span>
                    <div className="absolute inset-0 bg-champagne translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0" />
                </Link>
            )}
        </nav>
    );
};

export default Navbar;
