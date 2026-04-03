import React, { useState, useLayoutEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { Star, Mail, Lock, User, Eye, EyeOff, ArrowRight, Chrome } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const containerRef = useRef(null);
    const formRef = useRef(null);
    const navigate = useNavigate();
    const { login, signup, loginWithGoogle, user } = useAuth();

    // Redirect if already logged in
    if (user) {
        navigate('/');
        return null;
    }

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo(
                '.auth-el',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.1 }
            );
            gsap.fromTo(
                '.auth-image-overlay',
                { opacity: 0 },
                { opacity: 1, duration: 1.5, ease: 'power2.out' }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const animateFormSwitch = () => {
        if (!formRef.current) return;
        gsap.fromTo(
            formRef.current,
            { opacity: 0, x: isLogin ? 30 : -30 },
            { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }
        );
    };

    const handleToggle = () => {
        setIsLogin(!isLogin);
        setEmail('');
        setPassword('');
        setDisplayName('');
        setTimeout(animateFormSwitch, 10);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;
        setIsSubmitting(true);

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await signup(email, password, displayName);
            }
            navigate('/');
        } catch (err) {
            console.error('Auth error:', err);
            // Specific 400 check for developer feedback
            if (err.message.includes('400')) {
                toast.error('Authentication configuration error. Please ensure Email/Password is enabled in Firebase Console.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleGoogleSignIn = async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        try {
            await loginWithGoogle();
            navigate('/');
        } catch (err) {
            // Error toast is handled in AuthContext
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div ref={containerRef} className="min-h-screen bg-obsidian flex">

            {/* Left Panel — Cinematic Image */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1800&q=80"
                    alt="Mercedes-AMG"
                    className="absolute inset-0 w-full h-full object-cover filter-premium"
                />
                <div className="auth-image-overlay absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/40 to-transparent" />
                <div className="auth-image-overlay absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/30" />

                {/* Floating Text on Image */}
                <div className="absolute bottom-16 left-12 z-10 max-w-md">
                    <div className="auth-el flex items-center gap-3 mb-8">
                        <Star className="w-6 h-6 text-champagne fill-champagne" />
                        <span className="font-sans font-bold text-xl tracking-widest text-ivory">Mercedes-AMG</span>
                    </div>
                    <h2 className="auth-el font-serif italic text-5xl text-ivory leading-tight mb-4">
                        Join the Pursuit of <span className="text-champagne">Performance.</span>
                    </h2>
                    <p className="auth-el font-mono text-xs text-ivory/50 leading-relaxed max-w-sm">
                        Access exclusive models, book test drives, and become part of the AMG legacy. One account. Unlimited performance.
                    </p>
                </div>

                {/* SVG Film Grain */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.05] mix-blend-overlay pointer-events-none">
                    <filter id="authNoise">
                        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="4" stitchTiles="stitch" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#authNoise)" />
                </svg>
            </div>

            {/* Right Panel — Auth Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">

                {/* Mobile Logo */}
                <div className="absolute top-8 left-8 lg:hidden auth-el">
                    <div className="flex items-center gap-2" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                        <Star className="w-5 h-5 text-champagne fill-champagne" />
                        <span className="font-sans font-bold text-lg tracking-widest text-ivory">AMG</span>
                    </div>
                </div>

                {/* Back to Home */}
                <button
                    onClick={() => navigate('/')}
                    className="auth-el absolute top-8 right-8 font-mono text-xs text-ivory/40 hover:text-champagne transition-colors tracking-widest uppercase"
                >
                    ← Back
                </button>

                <div className="w-full max-w-md" ref={formRef}>

                    {/* Header */}
                    <div className="mb-10">
                        <span className="auth-el block font-mono text-[10px] text-champagne tracking-[0.3em] uppercase mb-4">
                            // {isLogin ? 'DRIVER AUTHENTICATION' : 'CREATE YOUR ACCOUNT'}
                        </span>
                        <h1 className="auth-el font-sans font-bold text-4xl md:text-5xl text-ivory mb-3 tracking-tight">
                            {isLogin ? 'Welcome Back.' : 'Join AMG.'}
                        </h1>
                        <p className="auth-el font-serif italic text-xl text-champagne">
                            {isLogin ? 'Sign in to your account.' : 'Create your AMG account.'}
                        </p>
                    </div>

                    {/* Google Sign In */}
                    <button
                        onClick={handleGoogleSignIn}
                        disabled={isSubmitting}
                        className="auth-el w-full flex items-center justify-center gap-3 py-4 rounded-2xl border border-champagne/30 bg-obsidian hover:bg-slate/30 hover:border-champagne/60 transition-all duration-300 mb-6 group disabled:opacity-50"
                    >
                        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        <span className="font-sans font-bold text-sm text-ivory group-hover:text-champagne transition-colors">
                            Continue with Google
                        </span>
                    </button>

                    {/* Divider */}
                    <div className="auth-el flex items-center gap-4 mb-6">
                        <div className="flex-1 h-[1px] bg-champagne/20" />
                        <span className="font-mono text-[10px] text-ivory/30 tracking-widest uppercase">or use email</span>
                        <div className="flex-1 h-[1px] bg-champagne/20" />
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Name field (signup only) */}
                        {!isLogin && (
                            <div className="auth-el relative">
                                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne/60" />
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={displayName}
                                    onChange={(e) => setDisplayName(e.target.value)}
                                    required={!isLogin}
                                    className="w-full bg-slate/30 border border-champagne/20 rounded-xl py-4 pl-12 pr-4 font-sans text-sm text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-champagne/60 focus:bg-slate/50 transition-all duration-300"
                                />
                            </div>
                        )}

                        {/* Email */}
                        <div className="auth-el relative">
                            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne/60" />
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full bg-slate/30 border border-champagne/20 rounded-xl py-4 pl-12 pr-4 font-sans text-sm text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-champagne/60 focus:bg-slate/50 transition-all duration-300"
                            />
                        </div>

                        {/* Password */}
                        <div className="auth-el relative">
                            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-champagne/60" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                                className="w-full bg-slate/30 border border-champagne/20 rounded-xl py-4 pl-12 pr-12 font-sans text-sm text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-champagne/60 focus:bg-slate/50 transition-all duration-300"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-ivory/30 hover:text-champagne transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="auth-el w-full relative overflow-hidden group bg-champagne text-obsidian py-4 rounded-xl font-sans font-bold text-sm tracking-wide transition-all duration-500 hover:scale-[1.02] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-3"
                        >
                            <span className="relative z-10 group-hover:text-ivory transition-colors duration-500">
                                {isSubmitting
                                    ? 'Processing...'
                                    : isLogin
                                        ? 'Sign In'
                                        : 'Create Account'
                                }
                            </span>
                            {!isSubmitting && (
                                <ArrowRight size={18} className="relative z-10 group-hover:text-ivory group-hover:translate-x-1 transition-all duration-500" />
                            )}
                            <div className="absolute inset-0 bg-slate translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] z-0" />
                        </button>
                    </form>

                    {/* Toggle */}
                    <div className="auth-el mt-8 text-center">
                        <span className="font-sans text-sm text-ivory/40">
                            {isLogin ? "Don't have an account?" : 'Already have an account?'}
                        </span>
                        <button
                            onClick={handleToggle}
                            className="ml-2 font-sans font-bold text-sm text-champagne hover:text-ivory transition-colors underline underline-offset-4 decoration-champagne/30"
                        >
                            {isLogin ? 'Sign Up' : 'Sign In'}
                        </button>
                    </div>

                    {/* Footer Text */}
                    <p className="auth-el mt-10 font-mono text-[10px] text-ivory/20 text-center leading-relaxed">
                        By continuing, you agree to Mercedes-AMG's Terms of Service and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
