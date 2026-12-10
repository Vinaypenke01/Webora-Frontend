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
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 60, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="fixed bottom-5 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50"
                >
                    <div className="bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-zinc-200 dark:border-white/15 rounded-2xl shadow-elevated p-5">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-brand-50 dark:bg-brand-500/15 border border-brand-200 dark:border-brand-400/30 rounded-xl flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                                <FaCookieBite size={18} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-sm font-heading font-bold text-zinc-950 dark:text-white">
                                        Cookie Preferences
                                    </h3>
                                    <button
                                        onClick={() => setIsVisible(false)}
                                        className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                                        aria-label="Dismiss cookie banner"
                                    >
                                        <FaTimes />
                                    </button>
                                </div>
                                <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mt-1 leading-relaxed">
                                    We use cookies to improve performance and analytics. View our{' '}
                                    <Link
                                        to="/privacy-policy"
                                        className="text-brand-600 dark:text-brand-400 font-medium hover:underline"
                                    >
                                        Privacy Policy
                                    </Link>
                                    .
                                </p>
                                <div className="mt-4 flex gap-2.5">
                                    <button
                                        onClick={handleAccept}
                                        className="flex-1 btn-primary py-2 px-4 rounded-xl text-xs font-semibold"
                                    >
                                        Accept
                                    </button>
                                    <button
                                        onClick={() => setIsVisible(false)}
                                        className="px-4 py-2 rounded-xl text-xs font-medium bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/[0.12] transition-colors"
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
