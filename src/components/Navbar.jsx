import { Link, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaArrowRight } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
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
                            ? 'bg-obsidian-300/80 backdrop-blur-2xl border border-white/15 shadow-glow-rgb py-2.5 px-4 sm:px-6'
                            : 'bg-obsidian-300/45 backdrop-blur-xl border border-white/10 py-3 px-4 sm:px-6'
                    }`}
                >
                    <div className="flex items-center justify-between gap-4">
                        {/* Logo */}
                        <Link
                            to="/"
                            className="flex items-center gap-3 h-11 sm:h-12 relative z-50 group"
                            onClick={closeMenu}
                        >
                            <img
                                src={logo}
                                alt="DigitalCore"
                                className="max-h-full w-auto object-contain brightness-110 transition-transform duration-300 group-hover:scale-105"
                            />
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-xl p-1">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    end={link.path === '/'}
                                    className={({ isActive }) =>
                                        `relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                                            isActive
                                                ? 'text-white'
                                                : 'text-slate-300 hover:text-white'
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
                                                        stiffness: 380,
                                                        damping: 32,
                                                    }}
                                                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyber-cyan/20 via-cyber-indigo/25 to-cyber-violet/20 border border-cyber-cyan/40 shadow-glow-cyan"
                                                />
                                            )}
                                            <span className="relative z-10">{link.name}</span>
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </div>

                        {/* Desktop CTA */}
                        <div className="hidden lg:flex items-center gap-3">
                            <Link
                                to="/contact"
                                className="btn btn-rgb py-2.5 px-5 text-sm rounded-xl group"
                            >
                                <span>Start Project</span>
                                <FaArrowRight className="text-xs text-cyber-cyan transition-transform duration-200 group-hover:translate-x-1" />
                            </Link>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden relative z-50 w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-white hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-all"
                            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={isOpen}
                        >
                            {isOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Full-Screen Glass Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-40 lg:hidden bg-obsidian/95 backdrop-blur-2xl flex flex-col justify-between pt-28 pb-10 px-6 overflow-y-auto"
                    >
                        <div className="space-y-2">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.04 }}
                                >
                                    <NavLink
                                        to={link.path}
                                        end={link.path === '/'}
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            `flex items-center justify-between px-5 py-3.5 rounded-xl font-heading text-lg font-semibold transition-all ${
                                                isActive
                                                    ? 'bg-gradient-to-r from-cyber-cyan/20 to-cyber-violet/20 text-white border border-cyber-cyan/40 shadow-glow-cyan'
                                                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white border border-transparent'
                                            }`
                                        }
                                    >
                                        <span>{link.name}</span>
                                        <span className="font-mono text-xs text-cyber-cyan/70">
                                            0{index + 1}
                                        </span>
                                    </NavLink>
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-8 border-t border-white/10 space-y-4">
                            <Link
                                to="/contact"
                                onClick={closeMenu}
                                className="btn btn-primary w-full justify-center py-3.5"
                            >
                                <span>Start a Project</span>
                                <FaArrowRight className="text-sm" />
                            </Link>
                            <p className="text-center font-mono text-xs text-slate-500">
                                DIGITALCORE // NEXT-GEN AGENCY
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
