import { Link, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaArrowRight } from 'react-icons/fa';
import BrandLogo from './ui/BrandLogo';
import ThemeToggle from './ui/ThemeToggle';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024 && isOpen) {
                setIsOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isOpen]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'unset';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/projects' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ];

    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <header
                className={`fixed w-full top-0 z-50 transition-all duration-300 ${
                    scrolled ? 'pt-3 px-3 sm:px-6' : 'pt-4 px-3 sm:px-6'
                }`}
            >
                <nav
                    className={`container-custom rounded-2xl transition-all duration-300 ${
                        scrolled
                            ? 'bg-white/90 dark:bg-zinc-950/85 backdrop-blur-2xl border border-zinc-200/90 dark:border-white/10 shadow-elevated py-2.5 px-4 sm:px-6'
                            : 'bg-white/75 dark:bg-zinc-950/65 backdrop-blur-xl border border-zinc-200/70 dark:border-white/10 shadow-soft py-3 px-4 sm:px-6'
                    }`}
                >
                    <div className="flex items-center justify-between gap-4">
                        {/* Unmistakable Brand Logo */}
                        <Link
                            to="/"
                            className="relative z-50 transition-opacity hover:opacity-90"
                            onClick={closeMenu}
                        >
                            <BrandLogo size="md" />
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    end={link.path === '/'}
                                    className={({ isActive }) =>
                                        `relative px-3.5 py-2 text-sm font-medium rounded-xl transition-colors duration-200 ${
                                            isActive
                                                ? 'text-zinc-950 dark:text-white font-semibold'
                                                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            {isActive && (
                                                <motion.span
                                                    layoutId="navActivePill"
                                                    transition={{
                                                        type: 'spring',
                                                        stiffness: 420,
                                                        damping: 34,
                                                    }}
                                                    className="absolute inset-0 rounded-xl bg-zinc-100 dark:bg-white/[0.08] border border-zinc-200/80 dark:border-white/10"
                                                />
                                            )}
                                            <span className="relative z-10">{link.name}</span>
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </div>

                        {/* Desktop Right Controls: Theme Toggle + CTA */}
                        <div className="hidden lg:flex items-center gap-3">
                            <ThemeToggle />
                            <Link
                                to="/contact"
                                className="btn btn-primary py-2.5 px-5 text-sm rounded-xl group"
                            >
                                <span>Start Project</span>
                                <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-0.5" />
                            </Link>
                        </div>

                        {/* Mobile Right Controls */}
                        <div className="flex lg:hidden items-center gap-2 relative z-50">
                            <ThemeToggle />
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-900 dark:text-white"
                                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                                aria-expanded={isOpen}
                            >
                                {isOpen ? <FaTimes className="text-base" /> : <FaBars className="text-base" />}
                            </button>
                        </div>
                    </div>
                </nav>
            </header>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="fixed inset-0 z-40 lg:hidden bg-white/98 dark:bg-zinc-950/98 backdrop-blur-2xl flex flex-col justify-between pt-28 pb-10 px-6 overflow-y-auto"
                    >
                        <div className="space-y-1.5">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.03 }}
                                >
                                    <NavLink
                                        to={link.path}
                                        end={link.path === '/'}
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            `flex items-center justify-between px-5 py-3.5 rounded-xl font-heading text-lg font-semibold transition-all ${
                                                isActive
                                                    ? 'bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-400/30'
                                                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.05]'
                                            }`
                                        }
                                    >
                                        <span>{link.name}</span>
                                    </NavLink>
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-8 border-t border-zinc-200 dark:border-white/10 space-y-4">
                            <Link
                                to="/contact"
                                onClick={closeMenu}
                                className="btn btn-primary w-full justify-center py-3.5"
                            >
                                <span>Start a Project</span>
                                <FaArrowRight className="text-sm" />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
