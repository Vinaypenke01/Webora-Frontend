import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCookieBite, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const CookieBanner = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('digital_core_cookie_consent');
        if (!consent) {
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('digital_core_cookie_consent', 'true');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 80, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="fixed bottom-5 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50"
                >
                    <div className="rgb-border bg-obsidian-300/95 backdrop-blur-2xl rounded-2xl shadow-glow-rgb p-5">
                        <div className="flex items-start gap-4">
                            <div className="w-11 h-11 bg-cyber-cyan/15 border border-cyber-cyan/30 rounded-xl flex items-center justify-center text-cyber-cyan shrink-0">
                                <FaCookieBite size={20} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-base font-heading font-bold text-white">
                                        Cookie Preferences
                                    </h3>
                                    <button
                                        onClick={() => setIsVisible(false)}
                                        className="text-slate-400 hover:text-white transition-colors"
                                        aria-label="Dismiss cookie banner"
                                    >
                                        <FaTimes />
                                    </button>
                                </div>
                                <p className="text-slate-400 text-xs sm:text-sm mt-1.5 leading-relaxed">
                                    We use cookies to optimize performance and analyze traffic. See our{' '}
                                    <Link to="/privacy-policy" className="text-cyber-cyan hover:underline">
                                        Privacy Policy
                                    </Link>
                                    .
                                </p>
                                <div className="mt-4 flex gap-2.5">
                                    <button
                                        onClick={handleAccept}
                                        className="flex-1 btn-primary py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold"
                                    >
                                        Accept All
                                    </button>
                                    <button
                                        onClick={() => setIsVisible(false)}
                                        className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-white/[0.06] text-slate-300 border border-white/10 hover:bg-white/[0.12] hover:text-white transition-all"
                                    >
                                        Decline
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CookieBanner;
