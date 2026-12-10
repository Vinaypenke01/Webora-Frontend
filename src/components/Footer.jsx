import { Link } from 'react-router-dom';
import {
    FaFacebook,
    FaTwitter,
    FaLinkedin,
    FaInstagram,
    FaGithub,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaArrowRight,
} from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import logo from '../assets/logo.png';

const Footer = () => {
    const { settings } = useApp();

    const quickLinks = [
        { name: 'About Us', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/projects' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ];

    const services = [
        { name: 'Website Development', path: '/services' },
        { name: 'Web Applications', path: '/services' },
        { name: 'UI/UX Design', path: '/services' },
        { name: 'Maintenance & Support', path: '/services' },
        { name: 'SEO & Performance', path: '/services' },
    ];

    const socialLinks = [
        { icon: FaFacebook, url: settings.social?.facebook, name: 'Facebook' },
        { icon: FaTwitter, url: settings.social?.twitter, name: 'Twitter' },
        { icon: FaLinkedin, url: settings.social?.linkedin, name: 'LinkedIn' },
        { icon: FaInstagram, url: settings.social?.instagram, name: 'Instagram' },
        { icon: FaGithub, url: settings.social?.github, name: 'GitHub' },
    ];

    return (
        <footer className="relative bg-obsidian-400 border-t border-white/10 overflow-hidden">
            {/* Top RGB Accent Line */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-cyber-cyan via-50% to-transparent opacity-70" />

            {/* Subtle Footer Ambient Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[640px] h-[260px] rounded-full bg-cyber-indigo/15 blur-[120px]"
            />

            <div className="container-custom py-16 md:py-20 relative z-10">
                {/* Main Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
                    {/* Brand Column */}
                    <div className="space-y-5">
                        <img
                            src={logo}
                            alt="Digital Core"
                            className="h-14 w-auto object-contain brightness-110"
                        />
                        <p className="text-slate-400 text-sm leading-relaxed">
                            {settings.tagline ||
                                'Engineering futuristic web experiences, scalable platforms, and high-impact digital products.'}
                        </p>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 font-mono text-xs text-cyber-mint">
                            <span className="w-2 h-2 rounded-full bg-cyber-mint animate-pulse" />
                            <span>Available for new projects</span>
                        </div>
                        <div className="flex flex-wrap gap-2.5 pt-1">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url || '#'}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/50 hover:shadow-glow-cyan hover:-translate-y-0.5 transition-all"
                                    aria-label={social.name}
                                >
                                    <social.icon className="text-base" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-widest text-cyber-cyan mb-5">
                            Navigation
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.path}
                                        className="group inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                                    >
                                        <FaArrowRight className="text-[10px] text-cyber-cyan/60 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                        <span>{link.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-widest text-cyber-violet mb-5">
                            Capabilities
                        </h3>
                        <ul className="space-y-3">
                            {services.map((service, index) => (
                                <li key={index}>
                                    <Link
                                        to={service.path}
                                        className="group inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                                    >
                                        <FaArrowRight className="text-[10px] text-cyber-violet/70 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                        <span>{service.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-widest text-cyber-magenta mb-5">
                            Connect
                        </h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <span className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/25 flex items-center justify-center text-cyber-cyan shrink-0 mt-0.5">
                                    <FaEnvelope className="text-xs" />
                                </span>
                                <span className="text-slate-300 break-all">
                                    {settings.email || 'info@digitalcore.co.in'}
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-8 h-8 rounded-lg bg-cyber-violet/10 border border-cyber-violet/25 flex items-center justify-center text-cyber-violet shrink-0 mt-0.5">
                                    <FaPhone className="text-xs" />
                                </span>
                                <span className="text-slate-300">
                                    {settings.phone || '+91 00000 00000'}
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="w-8 h-8 rounded-lg bg-cyber-magenta/10 border border-cyber-magenta/25 flex items-center justify-center text-cyber-magenta shrink-0 mt-0.5">
                                    <FaMapMarkerAlt className="text-xs" />
                                </span>
                                <span className="text-slate-300">
                                    {settings.address || 'India'}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-mono text-xs text-slate-500">
                        © {new Date().getFullYear()} {settings.companyName || 'Digital Core'}. All rights reserved.
                    </p>
                    <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
                        <Link
                            to="/admin/login"
                            className="text-slate-400 hover:text-cyber-cyan transition-colors"
                        >
                            Admin Console
                        </Link>
                        <Link
                            to="/privacy-policy"
                            className="text-slate-400 hover:text-cyber-cyan transition-colors"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            to="/terms-and-conditions"
                            className="text-slate-400 hover:text-cyber-cyan transition-colors"
                        >
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
